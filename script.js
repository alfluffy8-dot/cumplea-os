// --- 1. Cursor Personalizado ---
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    // Si no es un dispositivo táctil, movemos el cursor
    if (window.innerWidth > 768) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});
// Efecto de crecimiento al pasar sobre botones o enlaces
document.querySelectorAll('button, a').forEach(elem => {
    elem.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%, -50%) scale(1.5)');
    elem.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%, -50%) scale(1)');
});

// --- 2. Pantalla de Carga (Loader) ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => { loader.style.display = 'none'; }, 800);
});

// --- 3. Transición de la Pantalla de Bienvenida ---
const openBtn = document.getElementById('open-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');

openBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('fade-out');
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        // Inicializar animaciones de scroll
        triggerReveal();
        // Iniciar corazones
        startFloatingElements();
    }, 1000);
});

// --- 4. Reproductor de Música ---
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.textContent = '🎵 Nuestra canción (Pausada)';
    } else {
        bgMusic.play();
        musicBtn.textContent = '🎶 Reproduciendo...';
    }
    isPlaying = !isPlaying;
});

// --- 5. Animaciones de Scroll (Reveal) ---
const revealElements = document.querySelectorAll('.reveal');
function triggerReveal() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100; // Píxeles antes de aparecer

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
            
            // Si es la sección de la carta, iniciar efecto de máquina de escribir
            if(element.classList.contains('letter-section') && !typewriterStarted) {
                startTypewriter();
                typewriterStarted = true;
            }
        }
    });
}
window.addEventListener('scroll', triggerReveal);

// --- 6. Carrusel de Imágenes ---
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');

function changeSlide(n) {
    slides[slideIndex].classList.remove('active');
    slideIndex += n;
    
    // Ciclo infinito
    if (slideIndex >= slides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    
    slides[slideIndex].classList.add('active');
}

// --- 7. Efecto Máquina de Escribir ---
const typewriterElem = document.getElementById('typewriter-text');
const textToType = typewriterElem.getAttribute('data-text');
typewriterElem.textContent = ''; // Limpiar al inicio
let typeIndex = 0;
let typewriterStarted = false;

function startTypewriter() {
    if (typeIndex < textToType.length) {
        typewriterElem.textContent += textToType.charAt(typeIndex);
        typeIndex++;
        // Velocidad aleatoria para que parezca más natural
        let speed = Math.floor(Math.random() * (70 - 30 + 1)) + 30; 
        setTimeout(startTypewriter, speed);
    }
}

// --- 8. Botón Sorpresa ---
const surpriseBtn = document.getElementById('surprise-btn');
const surpriseMsg = document.getElementById('surprise-msg');

surpriseBtn.addEventListener('click', () => {
    surpriseBtn.style.display = 'none'; // Ocultar botón
    surpriseMsg.classList.add('show'); // Mostrar mensaje bonito
    createBurst(); // Pequeña explosión de corazones extra
});

// --- 9. Elementos Flotantes (Corazones y Brillitos) ---
const floatingContainer = document.getElementById('floating-elements');
const emojis = ['🤍', '✨', '🌸', '💖']; // Elementos elegantes

function createFloatingElement() {
    const el = document.createElement('div');
    el.classList.add('floating-item');
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Posición aleatoria horizontal (0% a 100%)
    el.style.left = Math.random() * 100 + 'vw';
    
    // Tamaño aleatorio (10px a 24px)
    el.style.fontSize = (Math.random() * 14 + 10) + 'px';
    
    // Duración de animación aleatoria (8s a 15s) para movimiento fluido
    el.style.animationDuration = (Math.random() * 7 + 8) + 's';
    
    floatingContainer.appendChild(el);
    
    // Eliminar el elemento del DOM una vez que termina la animación
    setTimeout(() => {
        el.remove();
    }, 15000); 
}

function startFloatingElements() {
    // Crear un elemento nuevo cada 800ms
    setInterval(createFloatingElement, 800);
}

function createBurst() {
    // Ráfaga rápida al presionar el botón sorpresa
    for(let i=0; i<15; i++) {
        setTimeout(createFloatingElement, i * 100);
    }
}

// --- 10. Botón Volver Arriba ---
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});