// ========================================
// Lightbox de screenshots
// Portfólio Bruna Maia · 2026
// ========================================

(function () {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        // Aceita tanto .real-screenshot (páginas internas)
        // quanto .mobile-frame (projetos com prints em formato de celular).
        const triggers = Array.from(
            document.querySelectorAll('.real-screenshot, .mobile-frame')
        ).filter(el => el.querySelector('img'));

        const shots = triggers.map(el => el.querySelector('img'));

        if (shots.length === 0) return;

        const lightbox = document.createElement('div');
        lightbox.className = 'screenshot-lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Visualização ampliada');
        lightbox.innerHTML = `
            <div class="lightbox-container">
                <button class="lightbox-close" aria-label="Fechar"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
                <button class="lightbox-prev" aria-label="Anterior"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
                <img class="lightbox-image" src="" alt="" />
                <button class="lightbox-next" aria-label="Próxima"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
                <div class="lightbox-counter"><span class="current"></span> / <span class="total"></span></div>
            </div>
        `;
        document.body.appendChild(lightbox);

        const img = lightbox.querySelector('.lightbox-image');
        const currentEl = lightbox.querySelector('.current');
        const totalEl = lightbox.querySelector('.total');
        totalEl.textContent = shots.length;

        let index = 0;
        let lastFocused = null;

        function open(i) {
            index = i;
            show();
            lightbox.classList.add('active');
            document.body.classList.add('lightbox-open');
            lastFocused = document.activeElement;
            lightbox.querySelector('.lightbox-close').focus();
        }

        function close() {
            lightbox.classList.remove('active');
            document.body.classList.remove('lightbox-open');
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
        }

        function show() {
            img.src = shots[index].src;
            img.alt = shots[index].alt || '';
            currentEl.textContent = index + 1;
        }

        function prev() {
            index = (index - 1 + shots.length) % shots.length;
            show();
        }

        function next() {
            index = (index + 1) % shots.length;
            show();
        }

        // Abre via clique
        triggers.forEach((el, i) => {
            el.addEventListener('click', () => open(i));

            // Se o gatilho já é <button> (ex.: Contratos), o navegador cuida do teclado
            // e o aria-label específico ("Ampliar tela: Home") é mantido.
            if (el.tagName === 'BUTTON') return;

            // Senão, torna o gatilho acessível pelo teclado (Enter ou Espaço)
            el.setAttribute('tabindex', '0');
            el.setAttribute('role', 'button');
            if (!el.hasAttribute('aria-label')) {
                const alt = el.querySelector('img')?.alt;
                el.setAttribute('aria-label', alt ? 'Ampliar: ' + alt : 'Ampliar imagem');
            }
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open(i);
                }
            });
        });

        lightbox.querySelector('.lightbox-close').addEventListener('click', close);
        lightbox.querySelector('.lightbox-prev').addEventListener('click', prev);
        lightbox.querySelector('.lightbox-next').addEventListener('click', next);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) close();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
            if (e.key === 'Tab') {
                // Prende o foco dentro do lightbox
                const focusable = lightbox.querySelectorAll('button');
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }
})();