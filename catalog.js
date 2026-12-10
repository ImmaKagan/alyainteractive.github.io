/* ==========================================================================
   Alya Interactive — Dynamic Store Catalog, Studio Mockup Stage & i18n Engine
   ========================================================================== */

(function () {
    const dynamicI18n = {
        en: {
            cat_lifestyle: 'AI & Lifestyle',
            cat_game: 'Mobile Game',
            cat_utilities: 'Mobile App',
            chip_ai: 'AI Powered',
            chip_tryon: 'Visual Try-On',
            chip_game: 'Interactive Play',
            chip_privacy: 'Privacy-First',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOS App',
            chip_android: 'Android App',
            chip_minimal: 'Minimalist UX',
            modal_preview: 'Preview',
            policy_effective: 'Effective Date',
            policy_updated: 'Last Updated',
            policy_covered: 'Covered active catalog:'
        },
        tr: {
            cat_lifestyle: 'Yapay Zeka & Yaşam',
            cat_game: 'Mobil Oyun',
            cat_utilities: 'Mobil Uygulama',
            chip_ai: 'Yapay Zeka',
            chip_tryon: 'Sanal Deneme',
            chip_game: 'Etkileşimli Oyun',
            chip_privacy: 'Gizlilik Odaklı',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOS Uygulaması',
            chip_android: 'Android Uygulaması',
            chip_minimal: 'Minimalist Deneyim',
            modal_preview: 'Önizleme',
            policy_effective: 'Yürürlük Tarihi',
            policy_updated: 'Son Güncelleme',
            policy_covered: 'Kapsanan aktif uygulamalar:'
        },
        de: {
            cat_lifestyle: 'KI & Lifestyle',
            cat_game: 'Mobiles Spiel',
            cat_utilities: 'Mobile App',
            chip_ai: 'KI-gestützt',
            chip_tryon: 'Virtuelle Anprobe',
            chip_game: 'Interaktives Spiel',
            chip_privacy: 'Datenschutz zuerst',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOS-App',
            chip_android: 'Android-App',
            chip_minimal: 'Minimalistische UX',
            modal_preview: 'Vorschau',
            policy_effective: 'Gültig ab',
            policy_updated: 'Zuletzt aktualisiert',
            policy_covered: 'Abgedeckte aktive Apps:'
        },
        es: {
            cat_lifestyle: 'IA y Estilo de Vida',
            cat_game: 'Juego Móvil',
            cat_utilities: 'App Móvil',
            chip_ai: 'Con IA',
            chip_tryon: 'Prueba Virtual',
            chip_game: 'Juego Interactivo',
            chip_privacy: 'Privacidad Primero',
            chip_cross: 'iOS y Android',
            chip_ios: 'App iOS',
            chip_android: 'App Android',
            chip_minimal: 'UX Minimalista',
            modal_preview: 'Vista previa',
            policy_effective: 'Fecha de vigencia',
            policy_updated: 'Última actualización',
            policy_covered: 'Catálogo activo cubierto:'
        },
        fr: {
            cat_lifestyle: 'IA & Style de vie',
            cat_game: 'Jeu Mobile',
            cat_utilities: 'App Mobile',
            chip_ai: 'Propulsé par IA',
            chip_tryon: 'Essayage Virtuel',
            chip_game: 'Jeu Interactif',
            chip_privacy: 'Confidentialité',
            chip_cross: 'iOS & Android',
            chip_ios: 'App iOS',
            chip_android: 'App Android',
            chip_minimal: 'UX Minimaliste',
            modal_preview: 'Aperçu',
            policy_effective: 'Date d’effet',
            policy_updated: 'Dernière mise à jour',
            policy_covered: 'Catalogue actif couvert :'
        },
        it: {
            cat_lifestyle: 'IA e Lifestyle',
            cat_game: 'Gioco Mobile',
            cat_utilities: 'App Mobile',
            chip_ai: 'Con IA',
            chip_tryon: 'Prova Virtuale',
            chip_game: 'Gioco Interattivo',
            chip_privacy: 'Privacy al Primo Posto',
            chip_cross: 'iOS & Android',
            chip_ios: 'App iOS',
            chip_android: 'App Android',
            chip_minimal: 'UX Minimalista',
            modal_preview: 'Anteprima',
            policy_effective: 'Data di efficacia',
            policy_updated: 'Ultimo aggiornamento',
            policy_covered: 'Catalogo attivo coperto:'
        },
        pt: {
            cat_lifestyle: 'IA e Estilo de Vida',
            cat_game: 'Jogo Mobile',
            cat_utilities: 'App Mobile',
            chip_ai: 'Com IA',
            chip_tryon: 'Provador Virtual',
            chip_game: 'Jogo Interativo',
            chip_privacy: 'Privacidade em 1º Lugar',
            chip_cross: 'iOS e Android',
            chip_ios: 'App iOS',
            chip_android: 'App Android',
            chip_minimal: 'UX Minimalista',
            modal_preview: 'Pré-visualização',
            policy_effective: 'Data de vigência',
            policy_updated: 'Última atualização',
            policy_covered: 'Catálogo ativo coberto:'
        },
        ja: {
            cat_lifestyle: 'AI・ライフスタイル',
            cat_game: 'モバイルゲーム',
            cat_utilities: 'モバイルアプリ',
            chip_ai: 'AI搭載',
            chip_tryon: 'バーチャル試着',
            chip_game: 'インタラクティブ',
            chip_privacy: 'プライバシー重視',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOSアプリ',
            chip_android: 'Androidアプリ',
            chip_minimal: 'ミニマルUX',
            modal_preview: 'プレビュー',
            policy_effective: '発効日',
            policy_updated: '最終更新',
            policy_covered: '対象アプリ:'
        },
        ko: {
            cat_lifestyle: 'AI 및 라이프스타일',
            cat_game: '모바일 게임',
            cat_utilities: '모바일 앱',
            chip_ai: 'AI 기반',
            chip_tryon: '가상 피팅',
            chip_game: '인터랙티브 플레이',
            chip_privacy: '프라이버시 우선',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOS 앱',
            chip_android: 'Android 앱',
            chip_minimal: '미니멀 UX',
            modal_preview: '미리보기',
            policy_effective: '시행일',
            policy_updated: '최종 업데이트',
            policy_covered: '적용 중인 앱:'
        },
        zh: {
            cat_lifestyle: 'AI 与生活方式',
            cat_game: '手机游戏',
            cat_utilities: '移动应用',
            chip_ai: 'AI 驱动',
            chip_tryon: '虚拟试穿',
            chip_game: '互动玩法',
            chip_privacy: '隐私优先',
            chip_cross: 'iOS & Android',
            chip_ios: 'iOS 应用',
            chip_android: 'Android 应用',
            chip_minimal: '极简体验',
            modal_preview: '预览',
            policy_effective: '生效日期',
            policy_updated: '最后更新',
            policy_covered: '涵盖的活跃应用：'
        }
    };

    const GITHUB_RAW_CONFIG_URL =
        'https://raw.githubusercontent.com/ImmaKagan/alyainteractive.github.io/main/data/site-config.json';
    const GITHUB_RAW_CATALOG_URL =
        'https://raw.githubusercontent.com/ImmaKagan/alyainteractive.github.io/main/data/apps.json';

    let activeModalSlug = null;
    let siteConfig = {
        featuredSlugs: ['hushguard', 'snacktask'],
        hiddenSlugs: [],
        social: {
            instagram: 'https://www.instagram.com/alyainteractive/',
            email: 'alyainteractive@gmail.com'
        }
    };

    function loadLocalPreviewConfig() {
        try {
            const raw = localStorage.getItem('alya_site_config_preview');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.featuredSlugs)) {
                    siteConfig = { ...siteConfig, ...parsed };
                }
            }
        } catch {
            // ignore corrupt preview storage
        }
    }

    async function fetchLiveCatalog() {
        const isGithubPages = /github\.io$/i.test(window.location.hostname);
        const isHttp = window.location.protocol.startsWith('http');
        const urls = [];
        if (isGithubPages) {
            urls.push(`${GITHUB_RAW_CATALOG_URL}?t=${Date.now()}`);
        }
        if (isHttp) {
            urls.push(`data/apps.json?t=${Date.now()}`);
        }

        for (const url of urls) {
            try {
                const res = await fetch(url, { cache: 'no-store' });
                if (!res.ok) continue;
                const data = await res.json();
                if (data && Array.isArray(data.apps) && data.apps.length > 0) {
                    const currentSynced = window.ALYA_CATALOG?.lastSyncedAt || '';
                    if (!currentSynced || data.lastSyncedAt !== currentSynced || data.apps.length !== (window.ALYA_CATALOG?.apps?.length || 0)) {
                        window.ALYA_CATALOG = data;
                        renderAll();
                    }
                    return;
                }
            } catch {
                // try next URL
            }
        }
    }

    async function fetchLiveSiteConfig() {
        const isGithubPages = /github\.io$/i.test(window.location.hostname);
        const isHttp = window.location.protocol.startsWith('http');
        const urls = [];
        if (isGithubPages) {
            urls.push(`${GITHUB_RAW_CONFIG_URL}?t=${Date.now()}`);
        }
        if (isHttp) {
            urls.push(`data/site-config.json?t=${Date.now()}`);
        }

        for (const url of urls) {
            try {
                const res = await fetch(url, { cache: 'no-store' });
                if (!res.ok) continue;
                const data = await res.json();
                if (data && Array.isArray(data.featuredSlugs)) {
                    // On non-preview or when remote is newer than local preview, adopt remote config
                    const previewRaw = localStorage.getItem('alya_site_config_preview');
                    let useRemote = true;
                    if (previewRaw) {
                        try {
                            const prev = JSON.parse(previewRaw);
                            if (prev.updatedAt && data.updatedAt && prev.updatedAt > data.updatedAt) {
                                useRemote = false;
                            }
                        } catch {
                            // ignore
                        }
                    }
                    if (useRemote) {
                        siteConfig = { ...siteConfig, ...data };
                        renderAll();
                    }
                    return;
                }
            } catch {
                // try next URL
            }
        }
    }

    function getVisibleApps(catalog) {
        const hidden = new Set(siteConfig.hiddenSlugs || []);
        return (catalog.apps || []).filter((a) => !hidden.has(a.slug));
    }

    function getFeaturedTwoApps(catalog) {
        const visible = getVisibleApps(catalog);
        const chosen = [];
        for (const slug of siteConfig.featuredSlugs || []) {
            const found = visible.find((a) => a.slug === slug);
            if (found && !chosen.includes(found)) chosen.push(found);
            if (chosen.length === 2) break;
        }
        // Fill up to 2 if fewer than 2 matched
        for (const app of visible) {
            if (chosen.length >= 2) break;
            if (!chosen.includes(app)) chosen.push(app);
        }
        return chosen.slice(0, 2);
    }

    function applySocialConfig() {
        const insta = siteConfig.social?.instagram;
        const email = siteConfig.social?.email;
        if (insta) {
            document.querySelectorAll('a[href*="instagram.com"]').forEach((a) => {
                a.href = insta;
            });
        }
        if (email) {
            document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
                a.href = `mailto:${email}`;
            });
        }
    }

    function getCurrentLang() {
        return localStorage.getItem('alya_lang') || document.documentElement.lang || 'en';
    }

    function tDyn(key, fallback) {
        const lang = getCurrentLang();
        return (dynamicI18n[lang] && dynamicI18n[lang][key]) || dynamicI18n.en[key] || fallback || key;
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getCatalog() {
        return window.ALYA_CATALOG || { apps: [] };
    }

    function getLocalizedApp(app) {
        const lang = getCurrentLang();
        const loc = (app.locales && (app.locales[lang] || app.locales.en)) || {};
        return {
            name: loc.name || app.name,
            tagline: loc.tagline || app.tagline,
            summary: loc.summary || app.summary,
            features: loc.features || app.features || [],
            privacy: loc.privacy || app.privacy || { title: app.name, bullets: [] }
        };
    }

    function getCategoryLabel(app) {
        const keyMap = {
            lifestyle: 'cat_lifestyle',
            game: 'cat_game',
            utilities: 'cat_utilities'
        };
        if (keyMap[app.categoryKey]) {
            return tDyn(keyMap[app.categoryKey], app.categoryLabel);
        }
        return app.categoryLabel;
    }

    function renderCardMedia(app, displayName) {
        if (app.hasCustomCover) {
            return `
                <picture>
                    <img src="${escapeHtml(app.cover)}" alt="${escapeHtml(displayName)}" loading="lazy" decoding="async">
                </picture>
            `;
        }

        const primaryShot = (app.screenshots && app.screenshots[0]) || app.cover || app.icon;
        const secondaryShot = app.screenshots && app.screenshots[1];
        const themeClass = app.categoryKey === 'game' ? ' theme-game' : '';

        return `
            <div class="auto-mockup-stage${themeClass}">
                <div class="auto-mockup-phones">
                    <div class="mockup-phone-frame primary">
                        <img src="${escapeHtml(primaryShot)}" alt="${escapeHtml(displayName)} Preview 1" loading="lazy" decoding="async">
                    </div>
                    ${
                        secondaryShot
                            ? `<div class="mockup-phone-frame secondary">
                                   <img src="${escapeHtml(secondaryShot)}" alt="${escapeHtml(displayName)} Preview 2" loading="lazy" decoding="async">
                               </div>`
                            : ''
                    }
                </div>
            </div>
        `;
    }

    function renderAppCard(app) {
        const loc = getLocalizedApp(app);
        const badgeClass = app.categoryBadgeClass ? ` ${escapeHtml(app.categoryBadgeClass)}` : '';
        const badgeI18n =
            app.slug === 'hushguard'
                ? ' data-i18n="badge_sleep"'
                : app.slug === 'snacktask'
                ? ' data-i18n="badge_prod"'
                : '';

        const taglineI18n = app.i18nPrefix ? ` data-i18n="${escapeHtml(app.i18nPrefix)}_tagline"` : '';
        const summaryI18n = app.i18nPrefix ? ` data-i18n="${escapeHtml(app.i18nPrefix)}_summary"` : '';

        const chipsHtml = (app.chips || [])
            .map((chip) => {
                if (chip.i18n) {
                    return `<span><i class="${escapeHtml(chip.icon)}"></i> <span data-i18n="${escapeHtml(chip.i18n)}">${escapeHtml(chip.label)}</span></span>`;
                }
                const label = chip.key ? tDyn(chip.key, chip.label) : chip.label;
                return `<span><i class="${escapeHtml(chip.icon)}"></i> <span>${escapeHtml(label)}</span></span>`;
            })
            .join('');

        const searchTokens = [
            app.name,
            loc.name,
            app.slug,
            app.categoryKey,
            app.categoryLabel,
            loc.tagline,
            ...(app.platforms || [])
        ]
            .join(' ')
            .toLowerCase();

        return `
            <article class="app-card" id="app-card-${escapeHtml(app.slug)}" data-category="${escapeHtml(app.categoryKey)}" data-name="${escapeHtml(searchTokens)}">
                <div class="app-card-image">
                    ${renderCardMedia(app, loc.name)}
                    <div class="app-badge${badgeClass}"${badgeI18n}>${escapeHtml(getCategoryLabel(app))}</div>
                </div>
                <div class="app-card-body">
                    <div class="app-title-row">
                        <div class="app-title-flex">
                            <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(loc.name)} Icon" class="app-mini-icon" decoding="async" onerror="this.style.display='none';">
                            <h3 class="app-title">${escapeHtml(loc.name)}</h3>
                        </div>
                        <span class="app-version">${escapeHtml(app.version)}</span>
                    </div>
                    <p class="app-tagline"${taglineI18n}>${escapeHtml(loc.tagline)}</p>
                    <p class="app-summary"${summaryI18n}>${escapeHtml(loc.summary)}</p>
                    <div class="app-features-chips">${chipsHtml}</div>
                    <div class="app-card-actions">
                        <button class="btn-card-details" onclick="openModal('${escapeHtml(app.slug)}')" id="btn-details-${escapeHtml(app.slug)}">
                            <span data-i18n="btn_details">Learn More</span>
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function renderShowcase(catalog) {
        const visibleApps = getVisibleApps(catalog);
        const connectorList = document.getElementById('showcase-connector-list');
        if (connectorList && visibleApps.length > 0) {
            connectorList.innerHTML = visibleApps
                .map((app) => {
                    const loc = getLocalizedApp(app);
                    return `
                    <button type="button" class="ink-connector-btn" onclick="openModal('${escapeHtml(app.slug)}')">
                        <span class="ink-connector-left">
                            <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(loc.name)}" class="ink-connector-icon" width="26" height="26" decoding="async">
                            <span class="ink-connector-name">${escapeHtml(loc.name)}</span>
                        </span>
                        <span class="ink-connector-ver">${escapeHtml(app.version)}</span>
                    </button>
                `;
                })
                .join('');
        }

        const countEl = document.getElementById('showcase-app-count');
        if (countEl && visibleApps.length > 0) {
            countEl.textContent = `${visibleApps.length}`;
        }
    }

    function renderHomeApps(catalog) {
        const grid = document.getElementById('featured-apps-grid');
        if (!grid || !catalog.apps.length) return;
        const featuredTwo = getFeaturedTwoApps(catalog);
        grid.innerHTML = featuredTwo.map(renderAppCard).join('');
    }

    function renderDirectory(catalog) {
        const grid = document.getElementById('full-apps-grid');
        if (!grid || !catalog.apps.length) return;
        const visibleApps = getVisibleApps(catalog);

        grid.innerHTML = visibleApps.map(renderAppCard).join('');

        const filterPills = document.getElementById('filter-pills');
        if (filterPills) {
            const seen = new Map();
            for (const app of visibleApps) {
                if (!seen.has(app.categoryKey)) {
                    seen.set(app.categoryKey, app);
                }
            }

            const i18nMap = {
                sleep: 'cat_sleep',
                productivity: 'cat_prod'
            };

            const buttons = [
                `<button class="filter-pill active" onclick="filterCategory('all', this)" data-i18n="cat_all">All</button>`
            ];

            for (const [key, sampleApp] of seen.entries()) {
                const i18nAttr = i18nMap[key] ? ` data-i18n="${i18nMap[key]}"` : '';
                buttons.push(
                    `<button class="filter-pill" onclick="filterCategory('${escapeHtml(key)}', this)"${i18nAttr}>${escapeHtml(getCategoryLabel(sampleApp))}</button>`
                );
            }

            filterPills.innerHTML = buttons.join('');
        }
    }

    function renderPrivacyPolicy(catalog) {
        const productsContainer = document.getElementById('dynamic-policy-products');
        if (!productsContainer || !catalog.apps.length) return;

        const lang = getCurrentLang();
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        productsContainer.innerHTML = catalog.apps
            .map((app, idx) => {
                const letter = letters[idx] || String(idx + 1);
                const loc = getLocalizedApp(app);
                const privacy = loc.privacy || app.privacy || { title: loc.name, bullets: [] };
                const titleI18n = privacy.i18nTitle ? ` data-i18n="${escapeHtml(privacy.i18nTitle)}"` : '';

                const bulletsHtml = (privacy.bullets || [])
                    .map((b) => {
                        const i18nAttr = b.i18n ? ` data-i18n="${escapeHtml(b.i18n)}"` : '';
                        return `<li${i18nAttr}>${escapeHtml(b.text)}</li>`;
                    })
                    .join('');

                return `
                    <h3${titleI18n}>${escapeHtml(`${letter}. ${privacy.title}`)}</h3>
                    <ul>${bulletsHtml}</ul>
                `;
            })
            .join('');

        const metaEl = document.getElementById('policy-meta-dates');
        if (metaEl && catalog.policyLastUpdated) {
            const updatedDate = lang === 'tr' && catalog.policyLastUpdatedTr ? catalog.policyLastUpdatedTr : catalog.policyLastUpdated;
            const effDate = lang === 'tr' ? '21 Temmuz 2026' : 'July 21, 2026';
            metaEl.textContent = `${tDyn('policy_effective')}: ${effDate} | ${tDyn('policy_updated')}: ${updatedDate}`;
        }

        const coveredLabel = document.getElementById('policy-covered-label');
        if (coveredLabel) {
            coveredLabel.textContent = tDyn('policy_covered');
        }

        const appNamesEl = document.getElementById('policy-app-names');
        if (appNamesEl && catalog.apps.length > 0) {
            const names = catalog.apps.map((a) => getLocalizedApp(a).name);
            const sep = lang === 'tr' ? ' ve ' : ', and ';
            const listStr =
                names.length > 1
                    ? `${names.slice(0, -1).join(', ')}${sep}${names[names.length - 1]}`
                    : names[0];
            appNamesEl.textContent = listStr;
        }
    }

    function ensureLightbox() {
        let lb = document.getElementById('shot-lightbox');
        if (!lb) {
            lb = document.createElement('div');
            lb.id = 'shot-lightbox';
            lb.className = 'shot-lightbox';
            lb.innerHTML = '<img id="shot-lightbox-img" src="" alt="Screenshot Preview">';
            lb.addEventListener('click', () => lb.classList.remove('active'));
            document.body.appendChild(lb);
        }
        return lb;
    }

    window.openShotLightbox = function (src) {
        const lb = ensureLightbox();
        const img = document.getElementById('shot-lightbox-img');
        if (img) img.src = src;
        lb.classList.add('active');
    };

    window.scrollModalShots = function (direction) {
        const track = document.getElementById('modal-screenshots-track');
        if (track) {
            track.scrollBy({ left: direction * 260, behavior: 'smooth' });
        }
    };

    function buildModalBody(app) {
        const loc = getLocalizedApp(app);
        const badgeI18n =
            app.slug === 'hushguard'
                ? ' data-i18n="badge_sleep"'
                : app.slug === 'snacktask'
                ? ' data-i18n="badge_prod"'
                : '';
        const taglineI18n = app.i18nPrefix ? ` data-i18n="${escapeHtml(app.i18nPrefix)}_tagline"` : '';

        const featuresHtml = (loc.features || [])
            .map((f) => {
                const i18nAttr = f.i18n ? ` data-i18n="${escapeHtml(f.i18n)}"` : '';
                return `<li><i class="fa-solid fa-check"></i> <span${i18nAttr}>${escapeHtml(f.text)}</span></li>`;
            })
            .join('');

        const screenshotsHtml =
            app.screenshots && app.screenshots.length > 0
                ? `
                <div class="modal-preview-section">
                    <div class="modal-preview-header">
                        <span class="modal-preview-title">${escapeHtml(tDyn('modal_preview', 'Preview'))}</span>
                        <div class="modal-preview-arrows">
                            <button type="button" class="preview-arrow-btn" onclick="scrollModalShots(-1)" aria-label="Previous screenshot">
                                <i class="fa-solid fa-chevron-left"></i>
                            </button>
                            <button type="button" class="preview-arrow-btn" onclick="scrollModalShots(1)" aria-label="Next screenshot">
                                <i class="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div class="modal-screenshots" id="modal-screenshots-track">
                        ${app.screenshots
                            .map(
                                (src, idx) =>
                                    `<div class="modal-shot-card" onclick="openShotLightbox('${escapeHtml(src)}')">
                                        <img src="${escapeHtml(src)}" alt="${escapeHtml(loc.name)} Screenshot ${idx + 1}" class="modal-shot-img" loading="lazy" decoding="async">
                                    </div>`
                            )
                            .join('')}
                    </div>
                </div>
            `
                : '';

        const storeButtons = [];
        if (app.stores?.googlePlay) {
            storeButtons.push(`
                <a href="${escapeHtml(app.stores.googlePlay)}" target="_blank" rel="noopener" class="btn-store active-store">
                    <i class="fa-brands fa-google-play"></i> Google Play Store
                </a>
            `);
        }
        if (app.stores?.appStore) {
            storeButtons.push(`
                <a href="${escapeHtml(app.stores.appStore)}" target="_blank" rel="noopener" class="btn-store active-store">
                    <i class="fa-brands fa-apple"></i> Apple App Store
                </a>
            `);
        }

        return `
            <div class="modal-app-details">
                <div class="modal-header">
                    <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(loc.name)}" class="modal-img" decoding="async">
                    <div>
                        <span class="modal-tag"${badgeI18n}>${escapeHtml(getCategoryLabel(app))}</span>
                        <h2>${escapeHtml(loc.name)}</h2>
                        <p class="modal-sub"${taglineI18n}>${escapeHtml(loc.tagline)}</p>
                    </div>
                </div>
                ${screenshotsHtml}
                <div class="modal-body-text">
                    <h4 data-i18n="modal_key_features">Key Features</h4>
                    <ul>${featuresHtml}</ul>
                    <div class="modal-store-buttons">${storeButtons.join('')}</div>
                </div>
            </div>
        `;
    }

    function applyStaticI18nOnly() {
        const lang = getCurrentLang();
        if (typeof translations === 'undefined' || !translations[lang]) return;
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    function renderAll() {
        const catalog = getCatalog();
        if (!catalog.apps || catalog.apps.length === 0) return;

        renderShowcase(catalog);
        renderHomeApps(catalog);
        renderDirectory(catalog);
        renderPrivacyPolicy(catalog);
        applySocialConfig();

        if (activeModalSlug) {
            const modal = document.getElementById('app-modal');
            const dynamicContainer = document.getElementById('dynamic-modal-body');
            if (modal && modal.classList.contains('active') && dynamicContainer) {
                const app = catalog.apps.find((a) => a.slug === activeModalSlug);
                if (app) dynamicContainer.innerHTML = buildModalBody(app);
            }
        }

        applyStaticI18nOnly();
    }

    window.openModal = function (appSlug) {
        const modal = document.getElementById('app-modal');
        const dynamicContainer = document.getElementById('dynamic-modal-body');
        if (!modal || !dynamicContainer) return;

        const catalog = getCatalog();
        const app = catalog.apps.find((a) => a.slug === appSlug);
        if (!app) return;

        activeModalSlug = appSlug;
        if (typeof window.alyaTrack === 'function') {
            window.alyaTrack(`clk_app_${appSlug}`);
        }
        dynamicContainer.innerHTML = buildModalBody(app);
        applyStaticI18nOnly();

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    // Hook into window.setLanguage so switching languages updates dynamic cards, modal, and privacy policy immediately
    function hookLanguageSwitcher() {
        if (typeof window.setLanguage === 'function' && !window.setLanguage.__alyaWrapped) {
            const origSetLanguage = window.setLanguage;
            const wrapped = function (langKey) {
                origSetLanguage(langKey);
                renderAll();
            };
            wrapped.__alyaWrapped = true;
            window.setLanguage = wrapped;
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadLocalPreviewConfig();
        hookLanguageSwitcher();
        renderAll();
        fetchLiveSiteConfig();
        fetchLiveCatalog();
    });
})();
