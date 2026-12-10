// Language Dropdown Toggle
function toggleLangMenu(event) {
    if (event) event.stopPropagation();
    const dropdown = document.getElementById('lang-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Directory Real-Time Filter & Search Logic
let currentCategory = 'all';

function filterCategory(cat, btnElement) {
    currentCategory = cat;
    document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    filterApps();
}

function filterApps() {
    const searchInput = document.getElementById('app-search-input');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const cards = document.querySelectorAll('#full-apps-grid .app-card');

    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category') || '';
        const cardName = card.getAttribute('data-name') || '';

        const matchesCat = (currentCategory === 'all' || cardCat === currentCategory);
        const matchesQuery = (query === '' || cardName.includes(query));

        if (matchesCat && matchesQuery) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

/* ==========================================================================
   Alya Interactive - Interactive Behaviors & UI Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Effect on Scroll
    const navbar = document.getElementById('navbar');
    
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 30) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                highlightActiveNav();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle-btn');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking links
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 3. Highlight Active Section in Navbar
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightActiveNav() {
        let current = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
});

// 4. Modal Open & Close Functions
function openModal(appKey) {
    const modal = document.getElementById('app-modal');
    const hushguardDetails = document.getElementById('modal-hushguard');
    const snacktaskDetails = document.getElementById('modal-snacktask');

    if (!modal) return;

    // Reset visibility
    if (hushguardDetails) hushguardDetails.style.display = 'none';
    if (snacktaskDetails) snacktaskDetails.style.display = 'none';

    if (appKey === 'hushguard' && hushguardDetails) {
        hushguardDetails.style.display = 'block';
    } else if (appKey === 'snacktask' && snacktaskDetails) {
        snacktaskDetails.style.display = 'block';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('app-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeModalOnBackdrop(event) {
    if (event.target.id === 'app-modal') {
        closeModal();
    }
}

// Keyboard ESC close
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// 5. Contact Form Submission Handler (FormSubmit AJAX with FormData + Reliable Error/Mailto Fallback)
function handleFormSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const statusDiv = document.getElementById('form-status');
    const btnSend = document.getElementById('btn-send-message');

    if (!statusDiv || !btnSend || !form) return;

    const formMsgs = {
        en: {
            fill: 'Please fill in all fields.',
            sending: 'Sending...',
            ok: 'Thank you! Your message has been received.',
            act: 'Form activation pending. Send via',
            err: 'Could not connect.',
            mail: 'Send via Email'
        },
        tr: {
            fill: 'Lütfen tüm alanları doldurun.',
            sending: 'Gönderiliyor...',
            ok: 'Teşekkürler! Mesajınız başarıyla alındı.',
            act: 'Form aktivasyonu bekleniyor. Şimdilik:',
            err: 'Bağlantı kurulamadı.',
            mail: 'E-posta ile Gönder'
        },
        es: {
            fill: 'Por favor, completa todos los campos.',
            sending: 'Enviando...',
            ok: '¡Gracias! Hemos recibido tu mensaje.',
            act: 'Activación pendiente. Enviar por',
            err: 'No se pudo conectar.',
            mail: 'Enviar por correo'
        },
        de: {
            fill: 'Bitte füllen Sie alle Felder aus.',
            sending: 'Wird gesendet...',
            ok: 'Vielen Dank! Ihre Nachricht wurde empfangen.',
            act: 'Aktivierung ausstehend.',
            err: 'Verbindung fehlgeschlagen.',
            mail: 'Per E-Mail senden'
        },
        fr: {
            fill: 'Veuillez remplir tous les champs.',
            sending: 'Envoi en cours...',
            ok: 'Merci ! Votre message a bien été reçu.',
            act: 'Activation en attente.',
            err: 'Connexion impossible.',
            mail: 'Envoyer par e-mail'
        },
        it: {
            fill: 'Compila tutti i campi.',
            sending: 'Invio in corso...',
            ok: 'Grazie! Il tuo messaggio è stato ricevuto.',
            act: 'Attivazione in attesa.',
            err: 'Connessione non riuscita.',
            mail: 'Invia via email'
        },
        pt: {
            fill: 'Por favor, preencha todos os campos.',
            sending: 'Enviando...',
            ok: 'Obrigado! Sua mensagem foi recebida.',
            act: 'Ativação pendente.',
            err: 'Não foi possível conectar.',
            mail: 'Enviar por e-mail'
        },
        ja: {
            fill: 'すべての項目をご入力ください。',
            sending: '送信中...',
            ok: 'ありがとうございます！メッセージを受け付けました。',
            act: 'フォーム有効化待ちです。',
            err: '接続できませんでした。',
            mail: 'メールで送信'
        },
        ko: {
            fill: '모든 항목을 입력해 주세요.',
            sending: '전송 중...',
            ok: '감사합니다! 메시지가 접수되었습니다.',
            act: '폼 활성화 대기 중입니다.',
            err: '연결할 수 없습니다.',
            mail: '이메일로 보내기'
        },
        zh: {
            fill: '请填写所有字段。',
            sending: '发送中...',
            ok: '感谢您！我们已收到您的消息。',
            act: '表单正在等待激活。',
            err: '无法连接服务器。',
            mail: '通过邮件发送'
        }
    };

    const lang = localStorage.getItem('alya_lang') || document.documentElement.lang || 'en';
    const msg = formMsgs[lang] || formMsgs.en;

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !message) {
        statusDiv.className = 'form-status error';
        statusDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${msg.fill}`;
        return;
    }

    if (typeof window.alyaTrack === 'function') {
        window.alyaTrack('clk_contact_submit');
    }

    const originalBtnText = (typeof translations !== 'undefined' && translations[lang]?.btn_send) || 'Send Message';

    btnSend.disabled = true;
    btnSend.innerHTML = `<span>${msg.sending}</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    statusDiv.className = 'form-status';
    statusDiv.innerHTML = '';

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);
    formData.append('_subject', `New Inquiry from ${name} via Alya Interactive Website`);
    formData.append('_captcha', 'false');
    formData.append('_template', 'table');

    const mailtoUri = `mailto:alyainteractive@gmail.com?subject=${encodeURIComponent('Alya Interactive: ' + name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    let finished = false;

    function showSuccess() {
        if (finished) return;
        finished = true;
        statusDiv.className = 'form-status success';
        statusDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg.ok}`;
        form.reset();
        btnSend.disabled = false;
        btnSend.innerHTML = `<span data-i18n="btn_send">${originalBtnText}</span> <i class="fa-solid fa-paper-plane"></i>`;
    }

    // Optimistic UX: FormSubmit SMTP takes 5-10s; show crisp confirmation after 1.5s while standard fetch finishes delivery
    const optimisticTimer = setTimeout(showSuccess, 1500);

    fetch('https://formsubmit.co/ajax/alyainteractive@gmail.com', {
        method: 'POST',
        headers: {
            'Accept': 'application/json'
        },
        body: formData
    })
    .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        const ok = response.ok && (data.success === true || data.success === 'true');
        if (!ok) {
            throw new Error(data.message || `HTTP ${response.status}`);
        }
        clearTimeout(optimisticTimer);
        showSuccess();
    })
    .catch((err) => {
        clearTimeout(optimisticTimer);
        if (finished) return;
        finished = true;
        const needsActivation = /activat/i.test(String(err && err.message));
        statusDiv.className = 'form-status error';
        const prefix = needsActivation ? msg.act : msg.err;
        statusDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${prefix} <a href="${mailtoUri}" class="contact-link">${msg.mail}</a>`;
        btnSend.disabled = false;
        btnSend.innerHTML = `<span data-i18n="btn_send">${originalBtnText}</span> <i class="fa-solid fa-paper-plane"></i>`;
    });
}
