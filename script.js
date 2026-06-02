// ============================
//  AROUND THE WORLD HOLIDAY
//  script.js
// ============================

document.addEventListener('DOMContentLoaded', () => {

    // ── NAVBAR SCROLL ──────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);

        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ── MOBILE MENU ────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');

    hamburger?.addEventListener('click', () => {
        mobileMenu.classList.add('open');
    });

    mobileClose?.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });

    // Close mobile menu when a link is clicked
    mobileMenu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });

    // ── BOOKING TABS ───────────────────────────────
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ── SCROLL REVEAL ──────────────────────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── SMOOTH SCROLL FOR NAV LINKS ────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 90;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── BOOKING SEARCH BUTTON ─────────────────────
    const searchBtn = document.querySelector('.btn-search');
    searchBtn?.addEventListener('click', () => {
        const destination = document.querySelector('.booking-fields input[type="text"]')?.value;
        if (!destination) {
            // Shake effect when no destination is entered
            const fieldGroup = document.querySelector('.booking-fields .field-group');
            fieldGroup?.classList.add('shake');
            setTimeout(() => fieldGroup?.classList.remove('shake'), 600);
        } else {
            const originalText = searchBtn.innerHTML;
            searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
            setTimeout(() => {
                searchBtn.innerHTML = originalText;
            }, 2000);
        }
    });

    // ── PACKAGE CARD BUTTONS ───────────────────────
    document.querySelectorAll('.pkg-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const cardTitle = this.closest('.pkg-card')?.querySelector('h3')?.textContent;
            if (cardTitle) {
                // Animate the button
                this.innerHTML = '<i class="fas fa-check"></i>';
                this.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-arrow-right"></i>';
                    this.style.background = '';
                }, 1500);
            }
        });
    });

    // ── NEWSLETTER FORM ────────────────────────────
    const newsletterBtn = document.querySelector('.btn-newsletter');
    newsletterBtn?.addEventListener('click', () => {
        const emailInput = document.querySelector('.newsletter-content .email-field input');
        const email = emailInput?.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !emailRegex.test(email)) {
            emailInput?.classList.add('shake-input');
            setTimeout(() => emailInput?.classList.remove('shake-input'), 600);
            return;
        }

        const originalText = newsletterBtn.innerHTML;
        newsletterBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        newsletterBtn.style.background = '#27ae60';
        newsletterBtn.style.color = 'white';

        if (emailInput) emailInput.value = '';

        setTimeout(() => {
            newsletterBtn.innerHTML = originalText;
            newsletterBtn.style.background = '';
            newsletterBtn.style.color = '';
        }, 3000);
    });

    // ── FOOTER EMAIL ───────────────────────────────
    const footerEmailBtn = document.querySelector('.footer-email button');
    footerEmailBtn?.addEventListener('click', () => {
        const input = footerEmailBtn.closest('.footer-email')?.querySelector('input');
        if (input?.value.trim()) {
            footerEmailBtn.innerHTML = '<i class="fas fa-check"></i>';
            footerEmailBtn.style.background = '#27ae60';
            input.value = '';
            setTimeout(() => {
                footerEmailBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
                footerEmailBtn.style.background = '';
            }, 2000);
        }
    });

    // ── DESTINATION CARD HOVER TILT ────────────────
    document.querySelectorAll('.dest-card, .pkg-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
            card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
            card.style.perspective = '800px';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.perspective = '';
        });
    });

    // ── PARALLAX HERO ──────────────────────────────
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');

    if (hero && heroBg) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
        });
    }

    // ── COUNTER ANIMATION (stats card) ────────────
    const statNumbers = {
        'Destinations': { end: 100, suffix: '+' },
        'Support': { end: 24, suffix: '/7' },
    };

    function animateCounter(el, end, suffix, duration = 1500) {
        let start = 0;
        const step = Math.ceil(end / (duration / 16));
        const timer = setInterval(() => {
            start += step;
            if (start >= end) {
                start = end;
                clearInterval(timer);
            }
            el.textContent = start + suffix;
        }, 16);
    }

    const statsCard = document.querySelector('.hero-stats-card');
    if (statsCard) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                statsObserver.disconnect();
                document.querySelectorAll('.stat-item strong').forEach(el => {
                    const text = el.textContent;
                    if (text === '100+') animateCounter(el, 100, '+');
                    if (text === '24/7') animateCounter(el, 24, '/7');
                });
            }
        });
        statsObserver.observe(statsCard);
    }

    // ── CSS INJECTION FOR SHAKE ────────────────────
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-8px); }
            40%, 80% { transform: translateX(8px); }
        }
        .shake { animation: shake 0.5s ease; }
        .shake-input { animation: shake 0.5s ease; border-color: #e74c3c !important; }
    `;
    document.head.appendChild(style);

    // ── PRELOAD IMAGES ─────────────────────────────
    const imageUrls = [
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=80',
        'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });

    console.log('%c🌍 Around The World Holiday', 'color: #1565c0; font-size: 1.2rem; font-weight: bold;');
    console.log('%cExplore Beyond Horizons – Premium Travel Experience', 'color: #00acc1; font-size: 0.9rem;');
});


