// JAVASCRIPT PRINCIPAL - LA EMPRESA - JS

// Función para alternar el chatbot
function toggleChat() {
    const popup = document.getElementById('chatPopup');
    if (popup.style.display === 'none' || popup.style.display === '') {
        popup.style.display = 'block';
    } else {
        popup.style.display = 'none';
    }
}

// Función para mostrar respuestas del FAQ
function showAnswer(questionNumber) {
    const answer = document.getElementById('answer' + questionNumber);
    const allAnswers = document.querySelectorAll('.answer');
    
    // Ocultar todas las respuestas
    allAnswers.forEach(ans => {
        if (ans !== answer) {
            ans.style.display = 'none';
        }
    });
    
    // Mostrar/ocultar la respuesta seleccionada
    if (answer.style.display === 'none' || answer.style.display === '') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}

// Animaciones al hacer scroll
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.solution-card, .alt-hero-text, .alt-hero-image, .stat, .value-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Inicializar elementos con animación
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.solution-card, .team-member, .stat, .value-card');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
});


// Smooth scrolling para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cerrar chatbot al hacer clic fuera
document.addEventListener('click', (e) => {
    const chatbot = document.querySelector('.chatbot');
    const popup = document.getElementById('chatPopup');
    
    if (!chatbot.contains(e.target) && popup.style.display === 'block') {
        popup.style.display = 'none';
    }
});

// Función para animar cada contador
function animateCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || "";
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16);
    let current = 0;

    function updateCounter() {
        current += increment;
        if (current < target) {
            counter.textContent = Math.ceil(current) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + suffix;
        }
    }

    updateCounter();
}

// Detectar cuando los contadores entran en pantalla
const counters = document.querySelectorAll('.counter');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
        } else {
            // Reiniciar a 0 cuando sale de la vista
            entry.target.textContent = "0";
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    observer.observe(counter);
});

// Carrusel infinito para logos de marcas y clientes

document.addEventListener('DOMContentLoaded', () => {
  function initCarousel(selector, speed = 50) { // px/seg
    const slider = document.querySelector(selector);
    if (!slider) return;

    // duplicamos contenido en memoria (no en HTML)
    slider.innerHTML += slider.innerHTML;

    let pos = 0;
    let last = performance.now();

    function step(now) {
      const dt = (now - last) / 1000;
      last = now;
      pos += speed * dt;

      const singleWidth = slider.scrollWidth / 2; // ancho original
      if (pos >= singleWidth) pos -= singleWidth; // reset al terminar

      slider.style.transform = `translateX(${-pos}px)`;
      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  initCarousel('.brands-slider', 60);   // velocidad marcas
  initCarousel('.clients-slider', 60);  // velocidad clientes
});

// Toggle menú hamburguesa en móviles
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuToggle.classList.toggle("open");
});

