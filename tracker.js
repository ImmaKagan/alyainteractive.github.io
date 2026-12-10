/* ==========================================================================
   Alya Interactive — Privacy-First Traffic & Button Click Tracker
   Zero cookies, zero personal data — atomic event counters only.
   ========================================================================== */

(function () {
    const NAMESPACE = 'alyainteractive-web-2026';
    const BASE_URL = `https://abacus.jasoncameron.dev/hit/${NAMESPACE}`;

    // Never track admin panel visits
    if (/admin\.html/i.test(window.location.pathname)) return;

    function sanitizeKey(key) {
        return String(key || '')
            .toLowerCase()
            .replace(/[^a-z0-9_-]/g, '_')
            .slice(0, 60);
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

    // Expose globally so catalog.js and script.js can track dynamic events
    window.alyaTrack = sendHit;

    function trackPageView() {
        const path = (window.location.pathname || '').toLowerCase();
        sendHit('pv_total');

        if (path.includes('apps.html')) {
            sendHit('pv_apps');
        } else if (path.includes('privacy-policy.html')) {
            sendHit('pv_privacy');
        } else {
            sendHit('pv_home');
        }

        // Device type split
        if (window.innerWidth <= 820) {
            sendHit('pv_mobile');
        } else {
            sendHit('pv_desktop');
        }

        // Unique visitor (browser-level local flag, no cookies/PII)
        try {
            if (!localStorage.getItem('alya_uv_counted_v1')) {
                localStorage.setItem('alya_uv_counted_v1', '1');
                sendHit('uv_total');
            }
        } catch {
            // ignore storage errors
        }
    }

    function bindClickTracking() {
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button');
            if (!target) return;

            const id = target.id || '';
            const href = (target.getAttribute('href') || '').toLowerCase();

            if (id === 'btn-explore-apps') {
                sendHit('clk_explore_apps');
            } else if (id === 'btn-hero-contact') {
                sendHit('clk_hero_contact');
            } else if (id === 'btn-view-all-apps') {
                sendHit('clk_view_all_apps');
            } else if (href.includes('etsy.com/shop/alyasupply') || id === 'btn-alyasupply-etsy') {
                sendHit('clk_alyasupply_etsy');
            } else if (href.includes('instagram.com/alyainteractive')) {
                sendHit('clk_instagram');
            } else if (href.includes('play.google.com/store/apps')) {
                sendHit('clk_store_play');
            } else if (href.includes('apps.apple.com')) {
                sendHit('clk_store_apple');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            trackPageView();
            bindClickTracking();
        });
    } else {
        trackPageView();
        bindClickTracking();
    }
})();
