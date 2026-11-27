(function () {
    const boton = document.getElementById('an-repetir');
    const lista = document.getElementById('an-lista');
    if (!boton || !lista) return;

    boton.addEventListener('click', () => {
        lista.querySelectorAll('.an-item').forEach(item => {
            item.style.animation = 'none';
            void item.offsetWidth;   // fuerza al navegador a recalcular la animación, sino no se vería nada
            item.style.animation = '';
        });
    });
})();