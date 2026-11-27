(function () {
    const imagen = document.getElementById('dom-imagen');
    if (!imagen) return; //hace que el script no haga nada, y no dé error en las otras páginas

    // 2. Mostrar y ocultar
    document.getElementById('dom-mostrar').addEventListener('click', () => {
        imagen.style.display = 'block';
    });
    document.getElementById('dom-ocultar').addEventListener('click', () => {
        imagen.style.display = 'none';
    });

    // 3. Eventos de ratón
    const zona = document.getElementById('dom-zona');
    zona.addEventListener('mouseover', () => {
        zona.textContent = 'El ratón está encima';
    });
    zona.addEventListener('mouseout', () => {
        zona.textContent = 'Pasa el ratón por aquí';
    });

    // 4. Contador
    const cuenta = document.getElementById('dom-cuenta');
    let valor = 0;
    document.getElementById('dom-sumar').addEventListener('click', () => {
        valor++;
        cuenta.textContent = valor;
    });

    // 5. classList
    const caja = document.getElementById('dom-caja');
    document.getElementById('dom-cambiar').addEventListener('click', () => {
        caja.classList.toggle('activa');
    });

    // 6. Crear elementos
    const entrada = document.getElementById('dom-tarea');
    const lista = document.getElementById('dom-lista');
    document.getElementById('dom-anadir').addEventListener('click', () => {
        const texto = entrada.value.trim();
        if (texto === '') return;
        const li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);
        entrada.value = '';
        entrada.focus();
    });

    // 7. Adivina el número
    const campo = document.getElementById('dom-numero');
    const mensaje = document.getElementById('dom-mensaje');
    const intentosEl = document.getElementById('dom-intentos');
    let secreto = Math.floor(Math.random() * 100) + 1;
    let intentos = 0;

    document.getElementById('dom-verificar').addEventListener('click', () => {
        const n = Number(campo.value);
        if (!Number.isInteger(n) || n < 1 || n > 100) {
            mensaje.textContent = 'Escribe un número entre 1 y 100.';
            return;
        }
        intentos++;
        intentosEl.textContent = intentos;
        if (n === secreto) {
            mensaje.textContent = `¡Correcto! Lo has adivinado en ${intentos} intentos.`;
        } else if (n < secreto) {
            mensaje.textContent = 'Más alto.';
        } else {
            mensaje.textContent = 'Más bajo.';
        }
    });

    document.getElementById('dom-reiniciar').addEventListener('click', () => {
        secreto = Math.floor(Math.random() * 100) + 1;
        intentos = 0;
        intentosEl.textContent = 0;
        mensaje.textContent = '';
        campo.value = '';
    });
})();