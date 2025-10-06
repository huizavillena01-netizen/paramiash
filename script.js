// Función auxiliar para obtener números aleatorios
function getRandom(min, max) {
    return Math.random() * (max - min) + min;
}

// Genera y posiciona los 50 corazones en relación con el viewport
function generarCorazones(cantidad) {
    const contenedor = document.getElementById('corazones-contenedor'); 
    
    // Limpiar corazones existentes antes de generar nuevos
    contenedor.innerHTML = ''; 

    // Centro absoluto del viewport
    const centroX_abs = window.innerWidth / 2;
    const centroY_abs = window.innerHeight / 2;
    const radioChoque = 10; 
    const tamanoCorazonPequeno = 30; 

    for (let i = 0; i < cantidad; i++) {
        const corazon = document.createElement('div');
        corazon.classList.add('pequeno-corazon');
        
        let startX_abs, startY_abs; 
        const lado = Math.floor(getRandom(0, 4)); 

        // Lógica para iniciar fuera de la pantalla
        switch (lado) {
            case 0: // Arriba
                startX_abs = getRandom(0, window.innerWidth);
                startY_abs = -tamanoCorazonPequeno * getRandom(1, 3); 
                break;
            case 1: // Derecha
                startX_abs = window.innerWidth + tamanoCorazonPequeno * getRandom(1, 3);
                startY_abs = getRandom(0, window.innerHeight);
                break;
            case 2: // Abajo
                startX_abs = getRandom(0, window.innerWidth);
                startY_abs = window.innerHeight + tamanoCorazonPequeno * getRandom(1, 3);
                break;
            case 3: // Izquierda
                startX_abs = -tamanoCorazonPequeno * getRandom(1, 3);
                startY_abs = getRandom(0, window.innerHeight);
                break;
        }

        const moveX = centroX_abs - startX_abs + getRandom(-radioChoque, radioChoque);
        const moveY = centroY_abs - startY_abs + getRandom(-radioChoque, radioChoque);
        const delay = getRandom(0, 1.0); 
        
        corazon.style.setProperty('--start-x', `${startX_abs}px`);
        corazon.style.setProperty('--start-y', `${startY_abs}px`);
        corazon.style.setProperty('--move-x', `${moveX}px`);
        corazon.style.setProperty('--move-y', `${moveY}px`);
        corazon.style.setProperty('animation-delay', `${delay}s`);
        
        contenedor.appendChild(corazon);
    }
}


// NUEVA FUNCIÓN: Ejecuta una sola pasada de la animación (corazones y pulso)
function iniciarSecuencia(callback, esUltimaSecuencia = false) {
    const corazonesFlotantesContenedor = document.getElementById('corazones-contenedor');
    const contenedorA = document.querySelector('.contenedor-a'); 
    const letraAInicial = document.querySelector('.letra-a-inicial'); 
    
    // La 'A' siempre debe estar visible al inicio de la secuencia.
    contenedorA.style.opacity = '1';

    // 1. Generar y mostrar corazones (0.1s - casi inmediato)
    generarCorazones(50);
    setTimeout(() => {
        corazonesFlotantesContenedor.style.opacity = '1';
    }, 100);

    // 2. Hearts Converge & A Starts Pulse (2.5s)
    setTimeout(() => {
        // a. Ocultar los corazones pequeños
        corazonesFlotantesContenedor.style.opacity = '0'; 
        
        // b. La 'A' morada comienza a latir (pulsar)
        // La clase 'pulsando' se mantiene entre repeticiones.
        letraAInicial.classList.add('pulsando');
        
    }, 2500); 

    // 3. A Stops Pulse and calls callback (4.5s)
    setTimeout(() => {
        // En la última secuencia, DESVANECER la A y redirigir
        if (esUltimaSecuencia) {
            
            letraAInicial.classList.remove('pulsando'); // Quitar el pulso
            contenedorA.style.opacity = '0'; // Ocultar la A

            // Redirigir casi al instante después de la desaparición
            setTimeout(() => {
                window.location.href = 'carta-final.html';
            }, 50); 
        } else {
            // No es la última secuencia: solo llamamos al siguiente paso
            // Quitamos el pulso momentáneamente para que el siguiente pulso se vea más claro
            letraAInicial.classList.remove('pulsando');
        }

        // Llamar al callback para iniciar la siguiente repetición o finalizar
        if (callback) {
            callback();
        }
        
    }, 4500); 
}


document.addEventListener('DOMContentLoaded', () => {
    let repeticionesRestantes = 2; // Número de veces que se ejecutará la secuencia

    function manejarRepeticion() {
        if (repeticionesRestantes > 0) {
            repeticionesRestantes--;
            
            const esUltima = (repeticionesRestantes === 0);
            
            // Iniciar la secuencia, y al terminar, llamarse a sí misma si aún quedan repeticiones
            iniciarSecuencia(manejarRepeticion, esUltima);
        }
    }

    manejarRepeticion();
});