// Acessibilidade: alto contraste e tamanho da fonte (usado em todas as páginas)
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
    const isContrast = document.body.classList.contains('high-contrast');
    try { localStorage.setItem('highContrast', isContrast); } catch (e) {}
}

function changeFontSize(action) {
    const body = document.body;
    if (action === 'increase') {
        if (body.classList.contains('font-large')) {
            body.classList.remove('font-large');
            body.classList.add('font-xlarge');
        } else if (!body.classList.contains('font-xlarge')) {
            body.classList.add('font-large');
        }
    } else {
        if (body.classList.contains('font-xlarge')) {
            body.classList.remove('font-xlarge');
            body.classList.add('font-large');
        } else {
            body.classList.remove('font-large');
        }
    }
}

try {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
} catch (e) {}

// Página inicial: menus de categorias (Lançamentos e Próximos Lançamentos).
// Os menus andam juntos: escolher uma categoria num deles aplica a mesma nas duas seções;
// clicar de novo na categoria escolhida volta a mostrar todas as músicas.
(function () {
    const menus = document.querySelectorAll('.category-menu');
    if (!menus.length) return;

    const secoes = Array.prototype.map.call(menus, function (menu) {
        const section = menu.closest('section');
        // Aviso mostrado quando a categoria escolhida não tem músicas nessa seção
        const vazio = document.createElement('p');
        vazio.className = 'category-empty';
        vazio.textContent = 'Nenhuma música nesta categoria por enquanto.';
        vazio.hidden = true;
        section.querySelector('.releases-grid').after(vazio);
        return { items: section.querySelectorAll('.release-item'), vazio: vazio };
    });
    const buttons = document.querySelectorAll('.category-menu .category-btn');
    let filtroAtual = null;

    function aplicar(filtro) {
        filtroAtual = filtro;
        buttons.forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro));
        });
        secoes.forEach(function (s) {
            let visiveis = 0;
            s.items.forEach(function (item) {
                item.hidden = !!filtro && item.dataset.categoria !== filtro;
                if (!item.hidden) visiveis++;
            });
            s.vazio.hidden = visiveis > 0;
        });
    }

    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            aplicar(btn.dataset.filtro === filtroAtual ? null : btn.dataset.filtro);
        });
    });
})();

// Páginas das músicas: botão "Compartilhar" (usa o menu do celular; no computador, copia o link)
document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
        const data = { title: document.title, url: location.href };
        if (navigator.share) {
            navigator.share(data).catch(function () {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(location.href).then(function () {
                const label = btn.querySelector('span');
                const original = label.textContent;
                label.textContent = 'Link copiado!';
                setTimeout(function () { label.textContent = original; }, 2000);
            });
        }
    });
});
