/* ==========================================================================
   Alya Interactive — Strict Unique-Visitor & Daily Series Analytics Tracker
   - Refreshing the page in the same browser NEVER inflates numbers.
   - Zero cookies, zero PII — atomic unique counters + daily time-series.
   ========================================================================== */

(function () {
    const NAMESPACE = 'alyainteractive-web-2026';
    const BASE_URL = `https://abacus.jasoncameron.dev/hit/${NAMESPACE}`;

    // Never track admin panel visits
    if (/admin\.html/i.test(window.location.pathname)) return;

    function getTodayKey() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}${m}${day}`;
    }

    function sanitizeKey(key) {
        return String(key || '')
            .toLowerCase()
            .replace(/[^a-z0-9_-]/g, '_')
            .slice(0, 60);
    }

    function markOnce(storageKey) {
        try {
            if (localStorage.getItem(storageKey)) return false;
            localStorage.setItem(storageKey, '1');
            return true;
        } catch {
            // If storage is unavailable, avoid spamming on every refresh
            return false;
        }
    }

    function sendHit(eventKey) {
        const key = sanitizeKey(eventKey);
        if (!key) return;
        try {
            fetch(`${BASE_URL}/${encodeURIComponent(key)}`, {
                method: 'GET',
                mode: 'cors',
                keepalive: true
            }).catch(() => {});
        } catch {
            // fail silently
        }
    }

    // Track a button/app click at most ONCE per browser per day (prevents spam/refresh inflation)
    function trackUniqueClick(eventKey) {
        const today = getTodayKey();
        const clean = sanitizeKey(eventKey);
        if (!clean) return;
        if (!markOnce(`alya_uclk_${today}_${clean}`)) return;

        sendHit(clean);
        sendHit('clk_total');
        sendHit(`clk_d_${today}`);
    }

    // Expose globally for catalog.js & script.js
    window.alyaTrack = trackUniqueClick;

    function trackUniqueVisit() {
        const today = getTodayKey();
        const path = (window.location.pathname || '').toLowerCase();

        // 1. All-time unique visitor (once ever per browser)
        if (markOnce('alya_uv_alltime_v2')) {
            sendHit('uv_total');

            // Device split counted once per unique visitor
            if (window.innerWidth <= 820) {
                sendHit('uv_mobile');
            } else {
                sendHit('uv_desktop');
            }

            // Preferred language counted once per unique visitor
            const lang = (localStorage.getItem('alya_lang') || navigator.language || 'en').slice(0, 2).toLowerCase();
            if (lang === 'tr') sendHit('uv_lang_tr');
            else if (lang === 'en') sendHit('uv_lang_en');
            else sendHit('uv_lang_other');
        }

        // 2. Daily unique visitor (once per browser per calendar day — refresh won't count!)
        if (markOnce(`alya_uv_day_${today}`)) {
            sendHit(`uv_d_${today}`);
        }

        // 3. Unique page reach (once per browser per page)
        let pageKey = 'uv_page_home';
        if (path.includes('apps.html')) pageKey = 'uv_page_apps';
        else if (path.includes('privacy-policy.html')) pageKey = 'uv_page_privacy';

        if (markOnce(`alya_${pageKey}_v2`)) {
            sendHit(pageKey);
        }
    }

    function bindClickTracking() {
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button');
            if (!target) return;

            const id = target.id || '';
            const href = (target.getAttribute('href') || '').toLowerCase();

            if (id === 'btn-explore-apps') {
                trackUniqueClick('clk_explore_apps');
            } else if (id === 'btn-hero-contact') {
                trackUniqueClick('clk_hero_contact');
            } else if (id === 'btn-view-all-apps') {
                trackUniqueClick('clk_view_all_apps');
            } else if (href.includes('etsy.com/shop/alyasupply') || id === 'btn-alyasupply-etsy') {
                trackUniqueClick('clk_alyasupply_etsy');
            } else if (href.includes('instagram.com/alyainteractive')) {
                trackUniqueClick('clk_instagram');
            } else if (href.includes('play.google.com/store/apps')) {
                trackUniqueClick('clk_store_play');
            } else if (href.includes('apps.apple.com')) {
                trackUniqueClick('clk_store_apple');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            trackUniqueVisit();
            bindClickTracking();
        });
    } else {
        trackUniqueVisit();
        bindClickTracking();
    }
})();
