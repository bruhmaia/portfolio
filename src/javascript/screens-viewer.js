// ========================================
// Visualizador de telas (filtro + lista + swipe)
// Portfólio Bruna Maia · 2026
// Funciona junto com lightbox.js, sem alterá-lo.
// ========================================

(function () {
    'use strict';

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        const root = document.querySelector('.screens-viewer');
        if (!root) return;

        const list    = root.querySelector('.viewer-list');
        const stage   = root.querySelector('.screen-showcase');
        const items   = Array.from(root.querySelectorAll('.viewer-item'));
        const slides  = Array.from(root.querySelectorAll('.screen-item'));
        const chips   = Array.from(document.querySelectorAll('.viewer-chip'));
        const countEl = document.querySelector('.viewer-count');

        let current = null;

        // Setas anterior/próxima (aparecem só no celular, via CSS)
        const nav = document.createElement('div');
        nav.className = 'viewer-nav';
        nav.innerHTML =
            '<button type="button" class="viewer-arrow" data-step="-1" aria-label="Tela anterior">' +
                '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>' +
            '<p class="viewer-nav-label" aria-live="polite"></p>' +
            '<button type="button" class="viewer-arrow" data-step="1" aria-label="Próxima tela">' +
                '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>';
        root.insertBefore(nav, stage);
        const navLabel = nav.querySelector('.viewer-nav-label');
        nav.querySelectorAll('.viewer-arrow').forEach(a =>
            a.addEventListener('click', () => move(Number(a.dataset.step), false)));

        const visibleItems = () => items.filter(b => !b.hidden);

        function select(btn, focus) {
            current = btn;

            items.forEach(b => b.setAttribute('aria-current', b === btn ? 'true' : 'false'));
            slides.forEach(s => { s.hidden = s.id !== btn.dataset.target; });

            const vis = visibleItems();
            if (countEl) {
                countEl.innerHTML = '<strong>' + (vis.indexOf(btn) + 1) + '</strong> / ' + vis.length;
            }
            navLabel.innerHTML = '<span>' + btn.textContent.trim() + '</span>' +
                '<small>' + (vis.indexOf(btn) + 1) + ' / ' + vis.length + '</small>';

            // Centraliza o item ativo na faixa horizontal (mobile), sem rolar a página
            if (list.scrollWidth > list.clientWidth) {
                list.scrollTo({
                    left: btn.offsetLeft - (list.clientWidth - btn.clientWidth) / 2,
                    behavior: 'smooth'
                });
            }

            if (focus) btn.focus();
        }

        function setFilter(filter) {
            chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.filter === filter));

            items.forEach(b => {
                b.hidden = filter !== 'todas' && b.dataset.group !== filter;
            });

            // Mantém a tela atual se ela continua visível; senão, vai para a primeira do grupo
            const keep = current && !current.hidden ? current : visibleItems()[0];
            if (keep) select(keep, false);
        }

        function move(step, focus = true) {
            const vis = visibleItems();
            const i = vis.indexOf(current);
            const next = vis[(i + step + vis.length) % vis.length];
            select(next, focus);
        }

        // Cliques
        items.forEach(b => b.addEventListener('click', () => select(b, false)));
        chips.forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter)));

        // Teclado na lista (não conflita com as setas do lightbox)
        list.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); move(1); }
            if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  { e.preventDefault(); move(-1); }
            if (e.key === 'Home') { e.preventDefault(); select(visibleItems()[0], true); }
            if (e.key === 'End')  { e.preventDefault(); const v = visibleItems(); select(v[v.length - 1], true); }
        });

        // Arrastar o dedo para o lado troca de tela
        let startX = null;
        let startY = null;

        stage.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        stage.addEventListener('touchend', (e) => {
            if (startX === null) return;
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            startX = startY = null;
            // Só conta gesto mais horizontal que vertical (não atrapalha a rolagem)
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
        });

        setFilter('todas');
    }
})();