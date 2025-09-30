// JAVASCRIPT DE LA PÁGINA SERVICIOS - JS

// Datos de servicios detallados
const serviceDetails = {
    empresarial: {
        title: "Limpieza Empresarial",
        description: "Servicios completos de limpieza para oficinas, edificios corporativos y centros comerciales con los más altos estándares de calidad.",
        image: "https://images.pexels.com/photos/4239119/pexels-photo-4239119.jpeg?auto=compress&cs=tinysrgb&w=600",
        features: [
            "Limpieza diaria de oficinas y espacios comunes",
            "Mantenimiento profundo semanal y mensual",
            "Limpieza especializada de cristales y ventanas",
            "Desinfección completa de superficies",
            "Limpieza de alfombras y tapicería",
            "Mantenimiento de baños y cocinas",
            "Gestión de residuos y reciclaje",
            "Servicios de conserjería"
        ],
        benefits: [
            "Ambiente de trabajo más saludable",
            "Mayor productividad del personal",
            "Imagen corporativa profesional",
            "Cumplimiento de normativas sanitarias"
        ],
        process: [
            "Evaluación inicial de las instalaciones",
            "Diseño de plan de limpieza personalizado",
            "Asignación de equipo especializado",
            "Ejecución según cronograma establecido",
            "Control de calidad y seguimiento continuo"
        ]
    },
    hospitalaria: {
        title: "Limpieza Hospitalaria",
        description: "Protocolos especializados para centros de salud, clínicas y laboratorios médicos con certificaciones sanitarias.",
        image: "https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=600",
        features: [
            "Protocolos sanitarios estrictos según normativas",
            "Desinfección especializada de áreas críticas",
            "Personal capacitado en bioseguridad",
            "Productos certificados para uso hospitalario",
            "Limpieza de quirófanos y salas de cirugía",
            "Mantenimiento de áreas de aislamiento",
            "Gestión especializada de residuos patológicos",
            "Certificaciones de calidad sanitaria"
        ],
        benefits: [
            "Prevención de infecciones nosocomiales",
            "Cumplimiento de normativas sanitarias",
            "Ambiente seguro para pacientes y personal",
            "Certificaciones de calidad reconocidas"
        ],
        process: [
            "Capacitación especializada del personal",
            "Implementación de protocolos específicos",
            "Uso de productos certificados",
            "Monitoreo microbiológico regular",
            "Auditorías de calidad continuas"
        ]
    },
    industrial: {
        title: "Limpieza Industrial",
        description: "Soluciones especializadas para plantas industriales, almacenes y centros de distribución con equipos de alta tecnología.",
        image: "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600",
        features: [
            "Limpieza de maquinaria industrial pesada",
            "Mantenimiento de sistemas de ventilación",
            "Limpieza de tanques y contenedores",
            "Gestión integral de residuos industriales",
            "Limpieza de áreas de producción",
            "Mantenimiento de pisos industriales",
            "Servicios de alta presión y vapor",
            "Cumplimiento de normas de seguridad laboral"
        ],
        benefits: [
            "Optimización de procesos productivos",
            "Cumplimiento de normativas industriales",
            "Reducción de riesgos laborales",
            "Mayor vida útil de equipos y maquinaria"
        ],
        process: [
            "Análisis de riesgos y seguridad",
            "Planificación de paradas de producción",
            "Uso de equipos especializados",
            "Coordinación con equipos de mantenimiento",
            "Certificación de áreas limpias"
        ]
    },
    educativa: {
        title: "Limpieza Educativa",
        description: "Servicios especializados para colegios, universidades e instituciones educativas priorizando la seguridad de estudiantes.",
        image: "https://images.pexels.com/photos/4239040/pexels-photo-4239040.jpeg?auto=compress&cs=tinysrgb&w=600",
        features: [
            "Limpieza de aulas y laboratorios",
            "Mantenimiento de bibliotecas y auditorios",
            "Desinfección de áreas comunes",
            "Limpieza especializada de gimnasios",
            "Mantenimiento de comedores escolares",
            "Limpieza de dormitorios (internados)",
            "Protocolos de bioseguridad escolar",
            "Productos seguros para niños"
        ],
        benefits: [
            "Ambiente seguro para el aprendizaje",
            "Reducción de enfermedades transmisibles",
            "Cumplimiento de normativas educativas",
            "Mejor rendimiento académico en ambientes limpios"
        ],
        process: [
            "Adaptación a horarios escolares",
            "Uso de productos no tóxicos",
            "Capacitación en protocolos educativos",
            "Coordinación con autoridades escolares",
            "Programas de educación ambiental"
        ]
    }
};

// Variables para el slider de testimonios
let currentTestimonial = 1;
const totalTestimonials = 3;

// Función para mostrar detalles del servicio
function showServiceDetails(serviceType) {
    const service = serviceDetails[serviceType];
    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('serviceModalBody');
    
    modalBody.innerHTML = `
        <img src="${service.image}" alt="${service.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px; margin-bottom: 2rem;">
        <h2 style="color: #1e3a8a; font-size: 2rem; margin-bottom: 1rem;">${service.title}</h2>
        <p style="color: #64748b; font-size: 1.1rem; line-height: 1.8; margin-bottom: 2rem;">${service.description}</p>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e3a8a; font-size: 1.5rem; margin-bottom: 1rem;">Características del Servicio:</h3>
            <ul style="list-style: none; padding: 0;">
                ${service.features.map(feature => `
                    <li style="padding: 0.5rem 0; color: #64748b; position: relative; padding-left: 1.5rem;">
                        <span style="position: absolute; left: 0; color: #10b981; font-weight: bold;">✓</span>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e3a8a; font-size: 1.5rem; margin-bottom: 1rem;">Beneficios:</h3>
            <ul style="list-style: none; padding: 0;">
                ${service.benefits.map(benefit => `
                    <li style="padding: 0.5rem 0; color: #64748b; position: relative; padding-left: 1.5rem;">
                        <span style="position: absolute; left: 0; color: #3b82f6; font-weight: bold;">→</span>
                        ${benefit}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e3a8a; font-size: 1.5rem; margin-bottom: 1rem;">Proceso de Trabajo:</h3>
            <ol style="padding-left: 1.5rem;">
                ${service.process.map(step => `
                    <li style="padding: 0.5rem 0; color: #64748b; line-height: 1.6;">${step}</li>
                `).join('')}
            </ol>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button onclick="closeServiceModal()" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; border: none; padding: 12px 24px; border-radius: 25px; font-weight: 600; cursor: pointer; margin-right: 1rem;">Solicitar Cotización</button>
            <button onclick="closeServiceModal()" style="background: transparent; color: #3b82f6; border: 2px solid #3b82f6; padding: 10px 22px; border-radius: 25px; font-weight: 600; cursor: pointer;">Más Información</button>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Función para cerrar modal de servicio
function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Función para cambiar testimonios
function currentSlide(n) {
    showTestimonial(currentTestimonial = n);
}

function showTestimonial(n) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    if (n > totalTestimonials) currentTestimonial = 1;
    if (n < 1) currentTestimonial = totalTestimonials;
    
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    testimonials[currentTestimonial - 1].classList.add('active');
    dots[currentTestimonial - 1].classList.add('active');
}

// Auto-slider para testimonios
function autoSlideTestimonials() {
    currentTestimonial++;
    if (currentTestimonial > totalTestimonials) {
        currentTestimonial = 1;
    }
    showTestimonial(currentTestimonial);
}

// Función para alternar chatbot
function toggleChat() {
    const popup = document.getElementById('chatPopup');
    if (popup.style.display === 'none' || popup.style.display === '') {
        popup.style.display = 'block';
    } else {
        popup.style.display = 'none';
    }
}

// Función para mostrar respuestas FAQ
function showAnswer(questionNumber) {
    const answer = document.getElementById('answer' + questionNumber);
    const allAnswers = document.querySelectorAll('.answer');
    
    allAnswers.forEach(ans => {
        if (ans !== answer) {
            ans.style.display = 'none';
        }
    });
    
    if (answer.style.display === 'none' || answer.style.display === '') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}

    // Animaciones AOS (Animate On Scroll)
function initAOS() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-aos-delay') || 0;
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observar elementos con animación
    document.querySelectorAll('[data-aos]').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS
    initAOS();
    
    // Inicializar slider de testimonios
    setInterval(autoSlideTestimonials, 5000);
    
    // Animación de tarjetas de servicio
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Animación de tarjetas de ventajas
    const advantageCards = document.querySelectorAll('.advantage-card');
    const advantageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 100);
            }
        });
    });
    
    advantageCards.forEach(card => {
        advantageObserver.observe(card);
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('serviceModal');
        if (event.target === modal) {
            closeServiceModal();
        }
    });
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeServiceModal();
        }
    });
    
    // Cerrar chatbot al hacer clic fuera
    document.addEventListener('click', (e) => {
        const chatbot = document.querySelector('.chatbot');
        const popup = document.getElementById('chatPopup');
        
        if (!chatbot.contains(e.target) && popup.style.display === 'block') {
            popup.style.display = 'none';
        }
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
});


// Contador animado para estadísticas (si se agregan)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}