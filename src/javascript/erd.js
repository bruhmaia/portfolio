/* ══════════════════════════════════════
   ERD.JS — Desenha as linhas de relacionamento do modelo de dados
   Usado em páginas que exibem o diagrama ERD (Treinamentos, Contratos, Orçamentária, Apontamento de Horas)
   As relações são declaradas no HTML via data-relations.
   Formato: data-relations="idLado1:idMuitos,idLado1:idMuitos"
   ══════════════════════════════════════ */

(function () {
    'use strict';

    function initERD() {
        const model = document.getElementById('model');
        const svg = document.getElementById('model-lines');
        if (!model || !svg) return;

        const relations = (model.dataset.relations || '')
            .split(',')
            .map(r => r.trim().split(':'))
            .filter(r => r.length === 2);

        const NS = 'http://www.w3.org/2000/svg';

        function addLabel(txt, x, y, dir, drawn) {
            const key = `${txt}|${Math.round(x)}|${Math.round(y)}`;
            if (drawn.has(key)) return;
            drawn.add(key);
            const t = document.createElementNS(NS, 'text');
            t.setAttribute('x', x);
            t.setAttribute('y', y);
            t.setAttribute('text-anchor', dir > 0 ? 'start' : 'end');
            t.textContent = txt;
            svg.appendChild(t);
        }

        function draw() {
            const box = model.getBoundingClientRect();
            svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
            svg.innerHTML = '';
            const drawn = new Set();

            relations.forEach(([oneId, manyId]) => {
                const oneEl = document.getElementById(oneId);
                const manyEl = document.getElementById(manyId);
                if (!oneEl || !manyEl) return;

                const one = oneEl.getBoundingClientRect();
                const many = manyEl.getBoundingClientRect();
                const y1 = one.top + one.height / 2 - box.top;
                const y2 = many.top + many.height / 2 - box.top;
                const path = document.createElementNS(NS, 'path');

                const sameColumn = Math.abs(one.left - many.left) < 20;

                if (sameColumn) {
                    // colchete pela lateral direita
                    const x1 = one.right - box.left;
                    const x2 = many.right - box.left;
                    const off = Math.min(18 + Math.abs(y2 - y1) * 0.05, 48);
                    const k = off / 0.75;
                    path.setAttribute('d', `M${x1},${y1} C${x1 + k},${y1} ${x2 + k},${y2} ${x2},${y2}`);
                    svg.appendChild(path);
                    addLabel('1', x1 + 8, y1 - 6, 1, drawn);
                    addLabel('*', x2 + 8, y2 - 6, 1, drawn);
                } else {
                    const oneIsLeft = one.left < many.left;
                    const x1 = (oneIsLeft ? one.right : one.left) - box.left;
                    const x2 = (oneIsLeft ? many.left : many.right) - box.left;
                    const dir = oneIsLeft ? 1 : -1;
                    const mid = (x1 + x2) / 2;
                    path.setAttribute('d', `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`);
                    svg.appendChild(path);
                    addLabel('1', x1 + 8 * dir, y1 - 6, dir, drawn);
                    addLabel('*', x2 - 8 * dir, y2 - 6, -dir, drawn);
                }
            });
        }

        window.addEventListener('resize', draw);
        window.addEventListener('load', draw);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(draw);
        }
        draw();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initERD);
    } else {
        initERD();
    }
})();
