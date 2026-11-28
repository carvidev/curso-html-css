(function () {
    const modal = document.getElementById('modal');
    if (!modal) return;

    const imagen = document.getElementById('modal-img');
    const pie = document.getElementById('modal-pie');
    const cerrar = document.getElementById('modal-cerrar');

    function abrir(foto) {
        imagen.src = foto.src;
        imagen.alt = foto.alt;
        // leen las propiedades de la imagen pulsada
        pie.textContent = foto.alt;
        modal.classList.add('abierto');
        cerrar.focus(); // mueve el foco al botón de cerrar al abrir el modal, para que quien navegue con teclado pueda cerrarlo enseguida
    }

    function cerrarModal() {
        modal.classList.remove('abierto');
    }

    document.querySelectorAll('.galeria-4 .foto img').forEach(foto => {
        foto.addEventListener('click', () => abrir(foto));
    });

    cerrar.addEventListener('click', cerrarModal);

    modal.addEventListener('click', evento => {
        if (evento.target === modal) { // cierra solo si pulsas el fondo oscuro, no la propia foto ampliada
            cerrarModal();
        }
    });

    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') { // detecta la tecla Esc en cualquier momento
            cerrarModal();
        }
    });
})();