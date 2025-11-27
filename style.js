const alternarTemaBtn = document.getElementById('alternar-tema-btn');
let temaAtual = 'claro';

alternarTemaBtn.addEventListener('click', function() {
    const body = document.body;
    if (temaAtual === 'claro') {
        body.classList.remove('tema-claro');
        body.classList.add('tema-escuro');
        alternarTemaBtn.textContent = 'Ativar Tema Claro';
        temaAtual = 'escuro';
    } else {
        body.classList.remove('tema-escuro');
        body.classList.add('tema-claro');
        alternarTemaBtn.textContent = 'Ativar Tema Escuro';
        temaAtual = 'claro';
    }
});
document.body.classList.add('tema-claro');