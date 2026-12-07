// ========================================
// Funcionalidades gerais
// Portfólio Bruna Maia · 2026
// ========================================

(function() {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Detecção de prefers-reduced-motion para usar no scroll
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scrollBehavior = () => reducedMotion.matches ? 'auto' : 'smooth';

    function init() {
        initMobileMenu();
        initScrollEffects();
        initBackToTop();
        initProjectFilters();
        initScrollReveal();
        initFormStatus();
    }

    // ========================================
    // MENU MOBILE
    // ========================================
    function initMobileMenu() {
        const mobileBtn = document.getElementById('mobile_btn');
        const navList = document.getElementById('nav_list');

        if (!mobileBtn || !navList) return;

        function setMenu(open) {
            navList.classList.toggle('active', open);
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !open);
                icon.classList.toggle('fa-xmark', open);
            }
            mobileBtn.setAttribute('aria-expanded', String(open));
            mobileBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        }

        mobileBtn.addEventListener('click', function() {
            const isOpen = !navList.classList.contains('active');
            setMenu(isOpen);
        });

        navList.querySelectorAll('.nav-item a').forEach(item => {
            item.addEventListener('click', () => setMenu(false));
        });

        // Fecha com Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navList.classList.contains('active')) {
                setMenu(false);
                mobileBtn.focus();
            }
        });

        // Fecha ao redimensionar pra desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1170 && navList.classList.contains('active')) {
                setMenu(false);
            }
        });
    }

    // ========================================
    // SCROLL EFFECTS
    // ========================================
    function initScrollEffects() {
        const header = document.querySelector('header');
        const backToTopBtn = document.getElementById('back-to-top');
        const heroScroll = document.querySelector('.hero-scroll');

        let ticking = false;

        function onScroll() {
            const scrollY = window.scrollY;

            if (header) {
                header.classList.toggle('scrolled', scrollY > 100);
            }

            if (backToTopBtn) {
                backToTopBtn.classList.toggle('hidden', scrollY <= 300);
            }

            if (heroScroll) {
                heroScroll.classList.toggle('hidden', scrollY > 80);
            }

            updateActiveNav(scrollY);
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(onScroll);
            }
        }, { passive: true });

        // Estado inicial (antes do primeiro scroll)
        onScroll();

        function updateActiveNav(scrollY) {
            const sections = document.querySelectorAll('section[id]');
            const navItems = document.querySelectorAll('.nav-item');
            let currentId = '';

            sections.forEach(section => {
                const top = section.offsetTop - 120;
                const bottom = top + section.offsetHeight;
                if (scrollY >= top && scrollY < bottom) {
                    // data-nav agrupa subseções sob o mesmo item do menu (ex.: objetivos → contexto)
                    currentId = section.dataset.nav || section.getAttribute('id');
                }
            });

            navItems.forEach(item => {
                const link = item.querySelector('a');
                const matches = link && link.getAttribute('href') === '#' + currentId;
                item.classList.toggle('active', matches);
                // aria-current vai no link (é ele que o leitor de tela anuncia)
                if (link) {
                    if (matches) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                }
            });
        }
    }

    // ========================================
    // BOTÃO VOLTAR AO TOPO
    // ========================================
    function initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        btn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
        });
    }

    // O chevron do hero é um link (#projects): a rolagem suave vem do CSS
    // (scroll-behavior), que já respeita prefers-reduced-motion.

    // ========================================
    // FILTROS DE PROJETOS
    // ========================================
    function initProjectFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        if (filterBtns.length === 0) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.dataset.filter;

                filterBtns.forEach(b => {
                    const isActive = b === this;
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-pressed', String(isActive));
                });

                projectCards.forEach(card => {
                    const categories = card.dataset.categories || '';
                    const list = categories.split(' ');
                    const show = filter === 'all' || list.includes(filter);
                    card.hidden = !show;
                });
            });
        });
    }

    // ========================================
    // CONFIRMAÇÃO DO FORMULÁRIO
    // ========================================
    function initFormStatus() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('enviado') !== '1') return;

        const status = document.getElementById('form-status');
        if (!status) return;

        status.hidden = false;
        status.setAttribute('tabindex', '-1');
        status.focus();

        // Remove o ?enviado=1 da URL para não repetir ao recarregar
        try {
            history.replaceState(null, '', window.location.pathname + window.location.hash);
        } catch (e) {
            /* ignora (ex.: file://) */
        }
    }

    // ========================================
    // SCROLL REVEAL (opcional)
    // ========================================
    function initScrollReveal() {
        if (typeof ScrollReveal === 'undefined') return;
        if (reducedMotion.matches) return;

        const sr = ScrollReveal({
            distance: '40px',
            duration: 1200,
            easing: 'ease',
            opacity: 0,
            scale: 0.95,
            mobile: true
        });

        sr.reveal('.hero-image, .hero-info', {
            origin: 'left',
            interval: 200
        });

        sr.reveal('.about-content .about-text', {
            origin: 'bottom',
            interval: 100
        });

        sr.reveal('.project-card', {
            origin: 'bottom',
            interval: 120,
            scale: 0.98
        });

        sr.reveal('.contact-left, .contact-right', {
            origin: 'bottom',
            interval: 200
        });
    }

})();