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

    // Full 10-language localized copy for auto-synced apps (ES, DE, FR, IT, PT, JA, KO, ZH; EN/TR come live from stores)
    const appMultiLocales = {
        'weari-ai': {
            es: {
                tagline: 'Probador Virtual con IA',
                summary: 'Transforma tu forma de vestir con Weari AI: tu estilista personal con IA, armario digital inteligente y probador virtual fotorrealista.',
                features: [
                    { text: 'Probador Virtual IA (VTON): Crea tu gemelo digital y prueba prendas y conjuntos completos en tu propia foto.' },
                    { text: 'Planificador Diario según el Clima: Combinaciones personalizadas según el tiempo local y tu agenda.' },
                    { text: 'Estilista IA 24/7 (Alya): Consejos instantáneos de combinación, armonía de color y armario cápsula.' },
                    { text: 'Analítica de Armario: Controla el valor de tu ropa y aprovecha al máximo cada prenda.' }
                ]
            },
            de: {
                tagline: 'Virtuelle KI-Anprobe',
                summary: 'Entdecke Mode neu mit Weari AI — dein persönlicher KI-Stylist, smarter digitaler Kleiderschrank und fotorealistisches Virtual-Try-On-Studio.',
                features: [
                    { text: 'Realistische KI-Anprobe (VTON): Erstelle deinen digitalen Zwilling und probiere Outfits direkt an deinem Foto an.' },
                    { text: 'Wetterbasierter Outfit-Planer: Tägliche Outfit-Vorschläge passend zu Wetter und Kalender.' },
                    { text: '24/7 KI-Stylistin (Alya): Sofortige Farbharmonie-Tipps und Capsule-Wardrobe-Beratung.' },
                    { text: 'Kleiderschrank-Analyse: Behalte Nutzung und Wert jedes Kleidungsstücks im Blick.' }
                ]
            },
            fr: {
                tagline: 'Essayage Virtuel par IA',
                summary: 'Transformez votre style avec Weari AI — votre styliste IA personnel, garde-robe numérique intelligente et studio d’essayage virtuel photoréaliste.',
                features: [
                    { text: 'Essayage Virtuel IA (VTON) : Créez votre jumeau numérique et essayez des tenues complètes sur votre photo.' },
                    { text: 'Planificateur Météo Quotidien : Des tenues adaptées à la météo locale et à votre agenda.' },
                    { text: 'Styliste IA 24/7 (Alya) : Conseils instantanés d’harmonie des couleurs et garde-robe capsule.' },
                    { text: 'Analyse de Garde-Robe : Suivez l’utilisation et la valeur de chaque vêtement.' }
                ]
            },
            it: {
                tagline: 'Prova Virtuale con IA',
                summary: 'Trasforma il tuo stile con Weari AI: il tuo stylist personale con IA, guardaroba digitale intelligente e studio di prova virtuale fotorealistico.',
                features: [
                    { text: 'Prova Virtuale IA (VTON): Crea il tuo gemello digitale e prova capi e outfit completi sulla tua foto.' },
                    { text: 'Pianificatore Meteo Quotidiano: Abbinamenti personalizzati in base al meteo e ai tuoi impegni.' },
                    { text: 'Stylist IA 24/7 (Alya): Consigli immediati su abbinamenti, colori e guardaroba capsula.' },
                    { text: 'Analisi del Guardaroba: Monitora utilizzi e valore di ogni capo.' }
                ]
            },
            pt: {
                tagline: 'Provador Virtual com IA',
                summary: 'Transforme seu jeito de se vestir com o Weari AI — seu estilista pessoal com IA, guarda-roupa digital inteligente e provador virtual fotorrealista.',
                features: [
                    { text: 'Provador Virtual IA (VTON): Crie seu gêmeo digital e experimente looks completos na sua própria foto.' },
                    { text: 'Planejador Diário com Clima: Sugestões de looks alinhadas ao clima local e à sua rotina.' },
                    { text: 'Estilista IA 24/7 (Alya): Dicas instantâneas de cores, combinações e guarda-roupa cápsula.' },
                    { text: 'Análise do Guarda-Roupas: Acompanhe o uso e valorize cada peça que você tem.' }
                ]
            },
            ja: {
                tagline: 'AIバーチャル試着スタジオ',
                summary: 'Weari AIは、パーソナルAIスタイリスト、スマートデジタルクローゼット、フォトリアルなバーチャル試着を備えたファッションアプリです。',
                features: [
                    { text: 'リアルなAIバーチャル試着：自分の写真でトップスやドレス、全身コーデを瞬時に試着。' },
                    { text: '天気連動コーデプランナー：現地の天気と予定に合わせた毎日のコーディネートを提案。' },
                    { text: '24時間AIスタイリスト（Alya）：配色アドバイスやカプセルワードローブ相談に即応答。' },
                    { text: 'ワードローブ分析：着用回数やコスパを可視化し、手持ちの服を最大限に活用。' }
                ]
            },
            ko: {
                tagline: 'AI 가상 피팅 스튜디오',
                summary: 'Weari AI는 개인 AI 스타일리스트, 스마트 디지털 옷장, 사실적인 가상 피팅을 제공하는 패션 스타일링 앱입니다.',
                features: [
                    { text: '사실적인 AI 가상 피팅(VTON): 내 사진으로 상의, 원피스, 전체 코디를 즉시 입어보기.' },
                    { text: '날씨 맞춤 데일리 코디: 현지 날씨와 일정에 맞춘 매일의 스타일 추천.' },
                    { text: '24시간 AI 스타일리스트(Alya): 컬러 매치와 캡슐 옷장 조언을 언제든 채팅으로.' },
                    { text: '옷장 애널리틱스: 착용 횟수와 활용도를 추적해 모든 옷을 스마트하게 관리.' }
                ]
            },
            zh: {
                tagline: 'AI 虚拟试穿工作室',
                summary: 'Weari AI 是您的私人 AI 时尚造型师、智能数字衣橱与照片级虚拟试穿应用，让每日穿搭更轻松。',
                features: [
                    { text: '逼真 AI 虚拟试穿（VTON）：生成数字分身，在自己的照片上即时试穿整套服装。' },
                    { text: '天气智能穿搭规划：根据当地天气与日程推荐每日个性化造型。' },
                    { text: '24/7 私人 AI 造型师（Alya）：随时获取配色建议与胶囊衣橱搭配灵感。' },
                    { text: '衣橱数据分析：记录穿着频率与单次穿着成本，充分利用每件衣物。' }
                ]
            }
        },
        'cut-a-boo': {
            es: {
                tagline: '¡Corta y Sorpréndete!',
                summary: '¿Listo para poner a prueba tu lógica y reflejos? Sumérgete en un satisfactorio juego de rompecabezas físico donde tu dedo es la espada.',
                features: [
                    { text: 'Desafía tu lógica y reflejos en niveles creativos basados en física.' },
                    { text: 'Corta madera, elimina barreras y usa la gravedad para guiar la bola a la meta.' },
                    { text: 'Controles táctiles fluidos con una experiencia minimalista y adictiva.' },
                    { text: 'Cada nivel presenta un nuevo reto que exige mente ágil y pulso firme.' }
                ]
            },
            de: {
                tagline: 'Schneiden & Staunen!',
                summary: 'Bereit für Logik und Reflexe? Tauche ein in ein fesselndes Physik-Puzzlespiel, bei dem dein Finger zur Klinge wird.',
                features: [
                    { text: 'Teste Logik und Reflexe in kreativen Physik-Levels.' },
                    { text: 'Schneide Holz, löse Barrieren und nutze die Schwerkraft bis ins Ziel.' },
                    { text: 'Direkte, flüssige Touch-Steuerung mit klarem Spielgefühl.' },
                    { text: 'Jedes Level bringt eine neue, überraschende Herausforderung.' }
                ]
            },
            fr: {
                tagline: 'Tranchez et Surprenez !',
                summary: 'Prêt à tester votre logique et vos réflexes ? Plongez dans un puzzle physique satisfaisant où votre doigt devient la lame.',
                features: [
                    { text: 'Mettez votre logique et vos réflexes à l’épreuve dans des niveaux créatifs.' },
                    { text: 'Coupez le bois, libérez les obstacles et utilisez la gravité vers la victoire.' },
                    { text: 'Commandes tactiles fluides et sensation de découpe ultra-satisfaisante.' },
                    { text: 'Chaque niveau propose un nouveau défi d’adresse et de réflexion.' }
                ]
            },
            it: {
                tagline: 'Taglia e Sorprenditi!',
                summary: 'Pronto a mettere alla prova logica e riflessi? Immergiti in un coinvolgente puzzle fisico in cui il tuo dito diventa la lama.',
                features: [
                    { text: 'Metti alla prova logica e riflessi con livelli creativi basati sulla fisica.' },
                    { text: 'Taglia il legno, supera gli ostacoli e sfrutta la gravità verso la vittoria.' },
                    { text: 'Controlli touch fluidi e gameplay immediato e appagante.' },
                    { text: 'Ogni livello offre una nuova sfida di precisione e ingegno.' }
                ]
            },
            pt: {
                tagline: 'Corte e Surpreenda-se!',
                summary: 'Pronto para testar sua lógica e reflexos? Mergulhe em um quebra-cabeça físico envolvente onde seu dedo vira a espada.',
                features: [
                    { text: 'Desafie sua lógica e reflexos em fases criativas de física.' },
                    { text: 'Corte madeira, libere barreiras e use a gravidade até a vitória.' },
                    { text: 'Controles táteis precisos e experiência leve e divertida.' },
                    { text: 'Cada fase traz um novo desafio de raciocínio e destreza.' }
                ]
            },
            ja: {
                tagline: '切って驚く物理パズル！',
                summary: '論理力と反射神経を試そう！指先が剣になる爽快な物理パズルゲーム「Cut-a-Boo!」。',
                features: [
                    { text: '論理と反射神経を鍛えるクリエイティブな物理パズルステージ。' },
                    { text: '木を切り、障害物を外し、重力を活かしてボールをゴールへ導こう。' },
                    { text: '直感的で気持ちいいスワイプ操作と軽快なゲームプレイ。' },
                    { text: 'ステージごとに新しいギミックとひらめきの楽しさが登場。' }
                ]
            },
            ko: {
                tagline: '자르고 놀라는 물리 퍼즐!',
                summary: '논리력과 반사신경을 시험해보세요! 손가락이 검이 되는 짜릿한 물리 퍼즐 게임 Cut-a-Boo!.',
                features: [
                    { text: '논리력과 순발력을 자극하는 창의적인 물리 기반 스테이지.' },
                    { text: '나무를 자르고 장애물을 치워 중력으로 공을 목표 지점까지 안내하세요.' },
                    { text: '부드러운 터치 조작과 깔끔하고 몰입감 있는 플레이.' },
                    { text: '매 레벨마다 새로운 기믹과 도전이 기다립니다.' }
                ]
            },
            zh: {
                tagline: '切割与惊喜物理益智！',
                summary: '准备好考验逻辑与反应了吗？进入 Cut-a-Boo!，让你的手指化作利刃，体验畅快的物理切割益智乐趣。',
                features: [
                    { text: '充满创意的物理关卡，全面考验逻辑思维与反应速度。' },
                    { text: '切开木块、清除障碍，巧妙利用重力引导小球到达终点。' },
                    { text: '流畅直觉的触控手势与爽快的切割手感。' },
                    { text: '每一关都有全新机关，带来不断升级的解谜挑战。' }
                ]
            }
        }
    };

    function getLocalizedApp(app) {
        const lang = getCurrentLang();
        const extraLoc = appMultiLocales[app.slug] && appMultiLocales[app.slug][lang];
        const loc = (app.locales && (app.locales[lang] || app.locales.en)) || {};
        return {
            name: (extraLoc && extraLoc.name) || loc.name || app.name,
            tagline: (extraLoc && extraLoc.tagline) || loc.tagline || app.tagline,
            summary: (extraLoc && extraLoc.summary) || loc.summary || app.summary,
            features: (extraLoc && extraLoc.features) || loc.features || app.features || [],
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

    const visionSentenceTemplates = {
        en: {
            prefix: 'Our growing portfolio spans ',
            join: ', ',
            lastJoin: ', and ',
            suffix: ' — alongside desktop tools from AlyaSupply — all built with clean engineering, refined design, and on-device privacy.'
        },
        tr: {
            prefix: 'Büyüyen ürün portföyümüz; ',
            join: ', ',
            lastJoin: ' ve ',
            suffix: ' uygulamalarından AlyaSupply masaüstü araçlarına kadar her üründe temiz mühendislik, rafine tasarım ve cihaz içi gizlilik DNA\'sını taşır.'
        },
        es: {
            prefix: 'Nuestro portafolio en crecimiento abarca ',
            join: ', ',
            lastJoin: ' y ',
            suffix: ' — junto a las herramientas de escritorio de AlyaSupply — unidos por una ingeniería limpia, diseño cuidado y respeto por la privacidad.'
        },
        de: {
            prefix: 'Unser wachsendes Portfolio umfasst ',
            join: ', ',
            lastJoin: ' und ',
            suffix: ' — ergänzt durch Desktop-Tools von AlyaSupply — vereint durch saubere Technik, klares Design und lokalen Datenschutz.'
        },
        fr: {
            prefix: 'Notre portefeuille en pleine croissance réunit ',
            join: ', ',
            lastJoin: ' et ',
            suffix: ' — ainsi que les outils bureau d’AlyaSupply — tous portés par une ingénierie propre, un design soigné et le respect de la vie privée.'
        },
        it: {
            prefix: 'Il nostro portfolio in crescita include ',
            join: ', ',
            lastJoin: ' e ',
            suffix: ' — insieme agli strumenti desktop di AlyaSupply — uniti da ingegneria pulita, design curato e rispetto per la privacy.'
        },
        pt: {
            prefix: 'Nosso portfólio em expansão reúne ',
            join: ', ',
            lastJoin: ' e ',
            suffix: ' — além das ferramentas desktop da AlyaSupply — todos unidos por engenharia limpa, design refinado e privacidade.'
        },
        ja: {
            prefix: '私たちのポートフォリオは、',
            join: '、',
            lastJoin: '、そして',
            suffix: 'に加え、AlyaSupplyのデスクトップツールまで広がり、すべてにクリーンな技術・洗練されたUI・プライバシー尊重のDNAが息づいています。'
        },
        ko: {
            prefix: '성장하는 우리의 포트폴리오는 ',
            join: ', ',
            lastJoin: ' 그리고 ',
            suffix: '부터 AlyaSupply 데스크톱 도구까지 이어지며, 모든 제품이 깔끔한 엔지니어링과 프라이버시 존중의 DNA를 공유합니다.'
        },
        zh: {
            prefix: '我们不断成长的产品矩阵涵盖 ',
            join: '、',
            lastJoin: ' 以及 ',
            suffix: '，并延伸至 AlyaSupply 桌面工具，每一款都秉持扎实工程、精致设计与端侧隐私理念。'
        }
    };

    function renderDynamicVisionProducts(catalog) {
        const el = document.getElementById('dynamic-brand-story-products');
        if (!el || !catalog.apps || !catalog.apps.length) return;

        const lang = getCurrentLang();
        const tpl = visionSentenceTemplates[lang] || visionSentenceTemplates.en;
        const visibleApps = getVisibleApps(catalog);

        const phrases = visibleApps.map((app) => {
            const loc = getLocalizedApp(app);
            // Use localized tagline from i18n.js for flagship apps if available
            let tagline = loc.tagline;
            if (app.i18nPrefix && typeof translations !== 'undefined') {
                const key = `${app.i18nPrefix}_tagline`;
                tagline = (translations[lang] && translations[lang][key]) || (translations.en && translations.en[key]) || tagline;
            }
            const shortName = loc.name.split(':')[0].trim();
            return `${shortName} (${tagline})`;
        });

        let listText = '';
        if (phrases.length === 1) {
            listText = phrases[0];
        } else if (phrases.length > 1) {
            listText = `${phrases.slice(0, -1).join(tpl.join)}${tpl.lastJoin}${phrases[phrases.length - 1]}`;
        }

        el.textContent = `${tpl.prefix}${listText}${tpl.suffix}`;
    }

    function renderHomeApps(catalog) {
        const grid = document.getElementById('featured-apps-grid');
        if (!grid || !catalog.apps.length) return;
        const featuredTwo = getFeaturedTwoApps(catalog);
        grid.innerHTML = featuredTwo.map(renderAppCard).join('');
        renderDynamicVisionProducts(catalog);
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
        renderDynamicVisionProducts(catalog);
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
