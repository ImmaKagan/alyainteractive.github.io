#!/usr/bin/env node
/**
 * Alya Interactive — Automated App Store & Google Play Portfolio + Privacy Sync
 * Zero-dependency Node.js (18+/22+) script.
 *
 * Fetches EN & TR localized app data, icons, and screenshots from:
 *  - Apple App Store (iTunes Lookup API via artistId, us + tr)
 *  - Google Play Store (Developer page + EN & TR detail pages)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const OVERRIDES_PATH = path.join(ROOT, 'data', 'app-overrides.json');
const OUTPUT_JSON_PATH = path.join(ROOT, 'data', 'apps.json');
const OUTPUT_JS_PATH = path.join(ROOT, 'data', 'apps-data.js');

const FORCE_IMAGES = process.argv.includes('--force-images');
const MAX_SCREENSHOTS = 6;

const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

function slugify(input) {
  return (
    String(input || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'app'
  );
}

function normalizeNameKey(name) {
  return String(name || '')
    .toLowerCase()
    .split(/[:\-–—|]/)[0]
    .replace(/[^a-z0-9]/g, '');
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function cleanText(text) {
  return decodeHtmlEntities(String(text || ''))
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function truncateSentence(text, maxLen = 190) {
  const cleaned = cleanText(text).replace(/\n+/g, ' ');
  if (cleaned.length <= maxLen) return cleaned;
  const cut = cleaned.slice(0, maxLen);
  const lastDot = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (lastDot > maxLen * 0.5) return cut.slice(0, lastDot + 1).trim();
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

function extractTagline(name, description) {
  if (name.includes(':')) {
    const afterColon = name.split(':').slice(1).join(':').trim();
    if (afterColon.length >= 4 && afterColon.length <= 75) return afterColon;
  }
  if (name.includes(' - ')) {
    const afterDash = name.split(' - ').slice(1).join(' - ').trim();
    if (afterDash.length >= 4 && afterDash.length <= 75) return afterDash;
  }
  const firstLine = cleanText(description).split('\n').find((l) => l.trim().length > 12) || '';
  return truncateSentence(firstLine, 85);
}

function extractFeaturesFromDescription(description) {
  const lines = cleanText(description)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const bulletLines = lines
    .filter((l) => /^([•\-*▪▸✓✔✅✨🎯🔥⚡🎨🧠📱🎧🔒]|\d+[.)])/.test(l))
    .map((l) => l.replace(/^([•\-*▪▸✓✔✅✨🎯🔥⚡🎨🧠📱🎧🔒]|\d+[.)])\s*/, '').trim())
    .filter((l) => l.length >= 16 && l.length <= 185);

  if (bulletLines.length >= 2) {
    return bulletLines.slice(0, 4).map((text) => ({ text }));
  }

  const sentences = cleanText(description)
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 24 && s.length <= 185);

  return sentences.slice(0, 4).map((text) => ({ text }));
}

function inferCategory(genre, name, description) {
  const blob = `${genre} ${name} ${description}`.toLowerCase();
  if (/sleep|baby|noise|lullaby|white noise|uyku|bebek/.test(blob)) {
    return { key: 'sleep', label: 'Sleep & Smart Tech', labelTr: 'Uyku & Akıllı Teknoloji', badgeClass: '' };
  }
  if (/game|puzzle|arcade|cut-a-boo|adventure|casual|oyun|bulmaca/.test(blob)) {
    return { key: 'game', label: 'Mobile Game', labelTr: 'Mobil Oyun', badgeClass: '' };
  }
  if (/try-on|fashion|outfit|wardrobe|style|lifestyle|\bai\b|kombin|gardırop/.test(blob)) {
    return { key: 'lifestyle', label: 'AI & Lifestyle', labelTr: 'Yapay Zeka & Yaşam', badgeClass: '' };
  }
  if (/productivity|task|focus|pomodoro|habit|todo|odak|verimlilik/.test(blob)) {
    return { key: 'productivity', label: 'Productivity', labelTr: 'Üretkenlik', badgeClass: 'accent-green' };
  }
  if (genre) {
    return { key: slugify(genre), label: genre, labelTr: genre, badgeClass: '' };
  }
  return { key: 'utilities', label: 'Mobile App', labelTr: 'Mobil Uygulama', badgeClass: '' };
}

function inferChips(categoryKey, name, description, platforms) {
  const blob = `${name} ${description}`.toLowerCase();
  const chips = [];

  if (/\bai\b|virtual|try-on|smart|intelligent/.test(blob)) {
    chips.push({ icon: 'fa-solid fa-wand-magic-sparkles', label: 'AI Powered', key: 'chip_ai' });
  }
  if (/camera|photo|try-on|outfit|image/.test(blob)) {
    chips.push({ icon: 'fa-solid fa-camera', label: 'Visual Try-On', key: 'chip_tryon' });
  }
  if (/game|level|puzzle|arcade/.test(blob)) {
    chips.push({ icon: 'fa-solid fa-gamepad', label: 'Interactive Play', key: 'chip_game' });
  }
  if (/privacy|local|offline|secure/.test(blob)) {
    chips.push({ icon: 'fa-solid fa-shield-halved', label: 'Privacy-First', key: 'chip_privacy' });
  }
  if (platforms.includes('iOS') && platforms.includes('Android')) {
    chips.push({ icon: 'fa-solid fa-mobile-screen', label: 'iOS & Android', key: 'chip_cross' });
  } else if (platforms.includes('iOS')) {
    chips.push({ icon: 'fa-brands fa-apple', label: 'iOS App', key: 'chip_ios' });
  } else if (platforms.includes('Android')) {
    chips.push({ icon: 'fa-brands fa-android', label: 'Android App', key: 'chip_android' });
  }

  if (chips.length < 3) {
    chips.push({ icon: 'fa-solid fa-bolt', label: 'Minimalist UX', key: 'chip_minimal' });
  }
  return chips.slice(0, 3);
}

function generatePrivacyForApp(app, lang = 'en') {
  const blob = `${app.name} ${app.tagline} ${app.summary} ${app.rawDescription || ''} ${app.categoryLabel}`.toLowerCase();
  const bullets = [];
  const isTr = lang === 'tr';

  if (/camera|photo|try-on|selfie|image|wardrobe|outfit|gallery|kamera|fotoğraf|kombin/.test(blob)) {
    bullets.push({
      text: isTr
        ? `Fotoğraf ve Kamera İşleme: ${app.name}, yalnızca talep edilen görsel özellikleri (sanal deneme veya görsel önizleme gibi) gerçekleştirmek için kamera veya fotoğraf kütüphanesi erişimi isteyebilir. Kullanıcı görselleri yalnızca istenen çıktıyı üretmek için işlenir ve üçüncü taraf veri aracılarına satılmaz.`
        : `Photos & Camera Processing: ${app.name} may request camera or photo library access solely to perform requested visual features (such as virtual try-on or image preview). User images are processed only to deliver the requested output and are not sold or shared with third-party data brokers.`
    });
  }

  if (/\bai\b|artificial intelligence|machine learning|virtual try-on|generate|yapay zeka/.test(blob)) {
    bullets.push({
      text: isTr
        ? `Yapay Zeka İşleme: ${app.name} içindeki yapay zeka destekli özelliklere gönderilen girdiler, yalnızca uygulama içi sonucu üretmek amacıyla şifrelenmiş HTTPS/TLS bağlantıları üzerinden iletilir ve kişisel profil oluşturmak için satılmaz.`
        : `AI Feature Processing: Inputs submitted to AI-powered features in ${app.name} are transmitted over encrypted HTTPS/TLS connections strictly to generate the requested in-app result and are never used to sell personal profiles.`
    });
  }

  if (/microphone|audio|sound|noise|decibel|voice|mikrofon|ses/.test(blob)) {
    bullets.push({
      text: isTr
        ? `Ses ve Mikrofon Erişimi: ${app.name} içindeki ses verileri temel özellikleri çalıştırmak için cihazınızda yerel olarak analiz edilir; sürekli mikrofon kaydı dış sunuculara gönderilmez.`
        : `Audio & Microphone Access: Audio input in ${app.name} is analyzed locally on your device to power core sound features. Continuous raw microphone recordings are never uploaded to external servers.`
    });
  }

  if (/game|unity|level|score|arcade|puzzle|oyun|seviye/.test(blob)) {
    bullets.push({
      text: isTr
        ? `Oyun İlerlemesi ve Telemetri: ${app.name} içindeki seviye ilerlemesi, açılan içerikler ve anonimleştirilmiş oyun etkileşimleri, zorluk dengesini iyileştirmek ve hataları gidermek için yerel olarak veya standart oyun motoru teşhis araçlarıyla işlenebilir.`
        : `Gameplay Progress & Telemetry: Level progression, unlocks, and anonymized gameplay events in ${app.name} may be processed locally or via standard game engine diagnostics to balance difficulty and fix crashes.`
    });
  }

  if (bullets.length === 0) {
    bullets.push({
      text: isTr
        ? `Temel İşlevsellik ve Yerel Depolama: ${app.name}, kullanıcı ayarlarını ve uygulama durumunu mümkün olduğunca cihazınızda yerel olarak saklar ve yalnızca temel işlevler için gerekli izinleri talep eder.`
        : `Core Functionality & Local Storage: ${app.name} stores user settings and app state locally on your device whenever feasible and only requests permissions strictly needed for its core features.`
    });
  }

  bullets.push({
    text: isTr
      ? `Hata Teşhisi ve Abonelikler: Uygulama kararlılığını korumak ve satın alınan özellikleri sunmak için anonimleştirilmiş çökme kayıtları, temel cihaz metrikleri veya uygulama içi satın alma durumu güvenilir platform SDK'ları (Apple App Store, Google Play Services, Firebase veya RevenueCat) aracılığıyla işlenebilir.`
      : `Diagnostics & Subscriptions: Anonymized crash logs, basic device metrics, or in-app purchase status may be processed via trusted platform SDKs (such as Apple App Store, Google Play Services, Firebase, or RevenueCat) to maintain app stability and deliver purchased features.`
  });

  return {
    title: isTr ? `${app.name} (${app.categoryLabelTr || app.categoryLabel})` : `${app.name} (${app.categoryLabel})`,
    bullets
  };
}

async function fetchAppleByCountry(artistId, country) {
  const url = `https://itunes.apple.com/lookup?id=${encodeURIComponent(artistId)}&entity=software&country=${encodeURIComponent(country)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || [])
      .filter((item) => item.wrapperType === 'software')
      .map((item) => ({
        source: 'apple',
        trackId: String(item.trackId),
        bundleId: item.bundleId || '',
        name: item.trackName || '',
        version: item.version ? `v${item.version}` : 'v1.0',
        genre: item.primaryGenreName || '',
        description: item.description || '',
        iconUrl: item.artworkUrl512 || item.artworkUrl100 || '',
        screenshotUrls: (item.screenshotUrls || []).slice(0, MAX_SCREENSHOTS),
        storeUrl: item.trackViewUrl || `https://apps.apple.com/app/id${item.trackId}`,
        releaseDate: item.currentVersionReleaseDate || item.releaseDate || '',
        rating: item.averageUserRating || null
      }));
  } catch (err) {
    console.warn(`[Apple] Fetch failed for country=${country}:`, err.message);
    return [];
  }
}

async function fetchAppleAppsLocalized(artistId) {
  const [enList, trList] = await Promise.all([
    fetchAppleByCountry(artistId, 'us'),
    fetchAppleByCountry(artistId, 'tr')
  ]);

  const byTrackId = new Map();
  for (const item of enList) {
    byTrackId.set(item.trackId, { en: item, tr: null });
  }
  for (const item of trList) {
    if (byTrackId.has(item.trackId)) {
      byTrackId.get(item.trackId).tr = item;
    } else {
      byTrackId.set(item.trackId, { en: item, tr: item });
    }
  }
  return Array.from(byTrackId.values());
}

async function fetchGooglePlayAppDetail(packageId, hl = 'en', gl = 'us') {
  const url = `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageId)}&hl=${hl}&gl=${gl}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) return null;
    const html = await res.text();

    let jsonLd = null;
    const ldMatches = html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
    for (const match of ldMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        if (parsed && parsed['@type'] === 'SoftwareApplication') {
          jsonLd = parsed;
          break;
        }
      } catch {
        // ignore invalid json-ld
      }
    }

    const ogTitle = html.match(/<meta property="og:title" content="([^"]+)"/i)?.[1] || '';
    const ogDesc = html.match(/<meta property="og:description" content="([^"]+)"/i)?.[1] || '';
    const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/i)?.[1] || '';

    const rawName = (jsonLd?.name || ogTitle || packageId)
      .replace(/\s*-\s*(Apps on Google Play|Google Play'de Uygulamalar)$/i, '')
      .trim();

    const imgUrls = new Set();
    const imgMatches = html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[a-zA-Z0-9_\-]+(?:=w\d+-h\d+(?:-rw)?)?/g);
    for (const m of imgMatches) {
      const candidate = m[0];
      if (candidate.includes('=w526-h296') || candidate.includes('=w2560-h1440') || candidate.includes('=w1052-h592')) {
        imgUrls.add(candidate.replace(/=w\d+-h\d+(?:-rw)?/, '=w1080-h1920'));
      }
    }

    const fullDescMatch = html.match(/data-g-id="description"[^>]*>([\s\S]*?)<\/div>/i);
    const description = fullDescMatch ? cleanText(fullDescMatch[1]) : cleanText(jsonLd?.description || ogDesc);
    const iconUrl = (jsonLd?.image || ogImage || '').replace(/=w\d+-h\d+/, '=w512-h512');

    return {
      source: 'google',
      packageId,
      name: decodeHtmlEntities(rawName),
      version: '',
      genre: jsonLd?.applicationCategory || '',
      description,
      iconUrl,
      screenshotUrls: Array.from(imgUrls).slice(0, MAX_SCREENSHOTS),
      storeUrl: `https://play.google.com/store/apps/details?id=${packageId}`,
      releaseDate: '',
      rating: jsonLd?.aggregateRating?.ratingValue ? Number(jsonLd.aggregateRating.ratingValue) : null
    };
  } catch (err) {
    console.warn(`[Play] Failed fetching ${packageId} (${hl}):`, err.message);
    return null;
  }
}

async function fetchGooglePlayAppsLocalized(developerId) {
  const devUrl = `https://play.google.com/store/apps/developer?id=${encodeURIComponent(developerId)}&hl=en&gl=us`;
  const packageIds = new Set();

  try {
    const res = await fetch(devUrl, { headers: { 'User-Agent': USER_AGENT } });
    if (res.ok) {
      const html = await res.text();
      for (const m of html.matchAll(/\/store\/apps\/details\?id=([a-zA-Z0-9._]+)/g)) {
        packageIds.add(m[1]);
      }
    }
  } catch (err) {
    console.warn('[Play] Developer page fetch failed:', err.message);
  }

  const results = [];
  for (const pkg of packageIds) {
    const [en, tr] = await Promise.all([
      fetchGooglePlayAppDetail(pkg, 'en', 'us'),
      fetchGooglePlayAppDetail(pkg, 'tr', 'tr')
    ]);
    if (en || tr) {
      results.push({ en: en || tr, tr: tr || en });
    }
  }
  return results;
}

async function downloadImage(url, destRelPath) {
  if (!url) return null;
  const absPath = path.join(ROOT, destRelPath);
  if (!FORCE_IMAGES && fs.existsSync(absPath) && fs.statSync(absPath).size > 500) {
    return destRelPath;
  }

  try {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) return null;
    const arrayBuf = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuf);
    if (buf.length < 500) return null;

    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, buf);
    return destRelPath;
  } catch (err) {
    console.warn(`[Image] Download failed for ${url}:`, err.message);
    return null;
  }
}

function findOverride(overrides, candidates) {
  for (const [slug, ov] of Object.entries(overrides || {})) {
    const matchIds = (ov.matchIds || []).map((id) => String(id).toLowerCase());
    if (candidates.some((c) => c && matchIds.includes(String(c).toLowerCase()))) {
      return { slug, override: ov };
    }
    if (candidates.some((c) => c && slugify(c) === slug)) {
      return { slug, override: ov };
    }
  }
  return null;
}

async function main() {
  const config = JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'));
  const { developer, overrides } = config;

  console.log('🔍 Fetching Apple App Store & Google Play Store catalogs (EN + TR)...');
  const [appleApps, playApps] = await Promise.all([
    fetchAppleAppsLocalized(developer.appleArtistId),
    fetchGooglePlayAppsLocalized(developer.googlePlayDeveloperId)
  ]);

  console.log(`   Apple App Store: ${appleApps.length} apps found`);
  console.log(`   Google Play Store: ${playApps.length} apps found`);

  const mergedMap = new Map();

  for (const pair of appleApps) {
    const a = pair.en;
    const ovHit = findOverride(overrides, [a.trackId, a.bundleId, a.name]);
    const key = ovHit ? ovHit.slug : normalizeNameKey(a.name) || slugify(a.name);
    mergedMap.set(key, {
      slug: ovHit ? ovHit.slug : slugify(a.name.split(':')[0]),
      override: ovHit?.override || null,
      apple: pair,
      google: null
    });
  }

  for (const pair of playApps) {
    const g = pair.en;
    const ovHit = findOverride(overrides, [g.packageId, g.name]);
    const normKey = ovHit ? ovHit.slug : normalizeNameKey(g.name) || slugify(g.name);

    let existingEntry = mergedMap.get(normKey);
    if (!existingEntry) {
      for (const entry of mergedMap.values()) {
        if (
          entry.apple?.en?.bundleId &&
          entry.apple.en.bundleId.toLowerCase() === g.packageId.toLowerCase()
        ) {
          existingEntry = entry;
          break;
        }
      }
    }

    if (existingEntry) {
      existingEntry.google = pair;
      if (!existingEntry.override && ovHit?.override) {
        existingEntry.override = ovHit.override;
      }
    } else {
      mergedMap.set(normKey, {
        slug: ovHit ? ovHit.slug : slugify(g.name),
        override: ovHit?.override || null,
        apple: null,
        google: pair
      });
    }
  }

  const finalApps = [];

  for (const entry of mergedMap.values()) {
    const { slug, override, apple, google } = entry;
    const primaryEn = apple?.en || google?.en;
    const primaryTr = apple?.tr || google?.tr || primaryEn;

    const rawNameEn = primaryEn.name;
    const rawNameTr = primaryTr.name || rawNameEn;
    const rawDescEn = (apple?.en?.description || '') || (google?.en?.description || '');
    const rawDescTr = (apple?.tr?.description || '') || (google?.tr?.description || '') || rawDescEn;

    const platforms = [];
    if (apple) platforms.push('iOS');
    if (google) platforms.push('Android');

    const inferredCat = inferCategory(primaryEn.genre || '', rawNameEn, rawDescEn);
    const categoryKey = override?.categoryKey || inferredCat.key;
    const categoryLabel = override?.categoryLabel || inferredCat.label;
    const categoryLabelTr = inferredCat.labelTr;
    const categoryBadgeClass = override?.categoryBadgeClass ?? inferredCat.badgeClass;

    const storeIconUrl = apple?.en?.iconUrl || google?.en?.iconUrl || '';
    const downloadedIcon = await downloadImage(storeIconUrl, `assets/store/${slug}/icon.jpg`);
    const iconPath = override?.icon || downloadedIcon || 'assets/images/logo.png';

    const remoteShots = [
      ...(apple?.en?.screenshotUrls || []),
      ...(google?.en?.screenshotUrls || [])
    ].slice(0, MAX_SCREENSHOTS);

    const localScreenshots = [];
    for (let i = 0; i < remoteShots.length; i++) {
      const saved = await downloadImage(
        remoteShots[i],
        `assets/store/${slug}/screenshot-${i + 1}.jpg`
      );
      if (saved) localScreenshots.push(saved);
    }

    const hasCustomCover = Boolean(override?.cover);
    const coverPath = override?.cover || localScreenshots[0] || iconPath;

    const taglineEn = override?.tagline || extractTagline(rawNameEn, rawDescEn);
    const taglineTr = override?.taglineTr || extractTagline(rawNameTr, rawDescTr);
    const summaryEn = override?.summary || truncateSentence(rawDescEn, 195);
    const summaryTr = override?.summaryTr || truncateSentence(rawDescTr, 195);
    const featuresEn = override?.features || extractFeaturesFromDescription(rawDescEn);
    const featuresTr = override?.featuresTr || extractFeaturesFromDescription(rawDescTr);
    const chips = override?.chips || inferChips(categoryKey, rawNameEn, rawDescEn, platforms);

    const appObj = {
      slug,
      name: rawNameEn,
      version: apple?.en?.version || google?.en?.version || 'v1.0',
      categoryKey,
      categoryLabel,
      categoryLabelTr,
      categoryBadgeClass,
      i18nPrefix: override?.i18nPrefix || null,
      hasCustomCover,
      tagline: taglineEn,
      summary: summaryEn,
      chips,
      features: featuresEn,
      icon: iconPath,
      cover: coverPath,
      screenshots: localScreenshots,
      platforms,
      stores: {
        googlePlay: google?.en?.storeUrl || null,
        appStore: apple?.en?.storeUrl || null
      },
      ids: {
        appleTrackId: apple?.en?.trackId || null,
        appleBundleId: apple?.en?.bundleId || null,
        googlePackageId: google?.en?.packageId || null
      },
      releaseDate: apple?.en?.releaseDate || google?.en?.releaseDate || null,
      rating: apple?.en?.rating || google?.en?.rating || null
    };

    const privacyEn = override?.privacy || generatePrivacyForApp({ ...appObj, rawDescription: rawDescEn }, 'en');
    const privacyTr = override?.privacy || generatePrivacyForApp({ ...appObj, name: rawNameTr, rawDescription: rawDescTr }, 'tr');

    appObj.privacy = privacyEn;
    appObj.locales = {
      en: {
        name: rawNameEn,
        tagline: taglineEn,
        summary: summaryEn,
        features: featuresEn,
        privacy: privacyEn
      },
      tr: {
        name: rawNameTr,
        tagline: taglineTr,
        summary: summaryTr,
        features: featuresTr,
        privacy: privacyTr
      }
    };

    finalApps.push(appObj);
  }

  const priorityOrder = ['hushguard', 'snacktask'];
  finalApps.sort((a, b) => {
    const ia = priorityOrder.indexOf(a.slug);
    const ib = priorityOrder.indexOf(b.slug);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return String(b.releaseDate || '').localeCompare(String(a.releaseDate || ''));
  });

  let previousCatalog = null;
  if (fs.existsSync(OUTPUT_JSON_PATH)) {
    try {
      previousCatalog = JSON.parse(fs.readFileSync(OUTPUT_JSON_PATH, 'utf8'));
    } catch {
      previousCatalog = null;
    }
  }

  const appsFingerprint = JSON.stringify(finalApps);
  const prevFingerprint = previousCatalog ? JSON.stringify(previousCatalog.apps) : '';
  const hasChanges = appsFingerprint !== prevFingerprint;

  const now = new Date();
  const formattedDateEn = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const formattedDateTr = now.toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' });

  const catalog = {
    studioName: developer.studioName,
    lastSyncedAt: hasChanges ? now.toISOString() : (previousCatalog?.lastSyncedAt || now.toISOString()),
    policyLastUpdated: hasChanges ? formattedDateEn : (previousCatalog?.policyLastUpdated || formattedDateEn),
    policyLastUpdatedTr: hasChanges ? formattedDateTr : (previousCatalog?.policyLastUpdatedTr || formattedDateTr),
    developer: {
      appleArtistId: developer.appleArtistId,
      googlePlayDeveloperId: developer.googlePlayDeveloperId
    },
    apps: finalApps
  };

  fs.mkdirSync(path.dirname(OUTPUT_JSON_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  fs.writeFileSync(
    OUTPUT_JS_PATH,
    `/* Auto-generated by scripts/sync-stores.mjs — do not edit manually */\nwindow.ALYA_CATALOG = ${JSON.stringify(catalog, null, 2)};\n`,
    'utf8'
  );

  console.log(`\n✅ Synced ${finalApps.length} apps (EN + TR):`);
  for (const app of finalApps) {
    console.log(`   • ${app.name} [${app.slug}] ${app.version} | ${app.platforms.join(' + ')} | ${app.screenshots.length} screenshots`);
  }
}

main().catch((err) => {
  console.error('❌ Store sync failed:', err);
  process.exit(1);
});
