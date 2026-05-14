/* ============================================================
   SITJOY COFFEE - JAVASCRIPT PRINCIPAL
   Funcionalidad Interactiva, Animaciones y Validaciones
   ============================================================ */

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMenuFilters();
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
});

/* ============================================================
   NAVEGACIÓN Y HAMBURGER MENU
   ============================================================ */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const nav = document.querySelector('nav');

    // Toggle del menú hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    if (navMenu) {
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (hamburger) {
                    hamburger.classList.remove('active');
                }
            });
        });
    }

    // Cambiar estilo del navbar al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

/* ============================================================
   FILTROS DEL MENÚ
   ============================================================ */
function initMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterBtns.forEach(b => b.classList.remove('active'));
            // Agregar clase active al botón clickeado
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Mostrar/ocultar tarjetas según categoría
            menuCards.forEach(card => {
                if (filterValue === 'todos' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Forzar reflow para activar la animación
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, 10);
                } else {
                    card.style.display = 'none';
                    card.classList.remove('visible');
                }
            });
        });
    });
}

/* ============================================================
   ANIMACIONES DE SCROLL (REVEAL)
   ============================================================ */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregar clase visible para activar la animación
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todos los elementos con clase fade-in
    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
        observer.observe(el);
    });
}

/* ============================================================
   VALIDACIÓN Y ENVÍO DEL FORMULARIO DE CONTACTO
   ============================================================ */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Obtener valores del formulario
        const nombre = document.getElementById('nombre')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const telefono = document.getElementById('telefono')?.value || '';
        const fecha = document.getElementById('fecha')?.value || '';
        const mensaje = document.getElementById('mensaje')?.value || '';

        // Validaciones básicas
        if (!nombre.trim()) {
            showAlert('Por favor ingresa tu nombre', 'error');
            return;
        }

        if (!email.trim() || !isValidEmail(email)) {
            showAlert('Por favor ingresa un email válido', 'error');
            return;
        }

        if (!fecha) {
            showAlert('Por favor selecciona una fecha', 'error');
            return;
        }

        if (!mensaje.trim()) {
            showAlert('Por favor escribe un mensaje', 'error');
            return;
        }

        // Crear mensaje para WhatsApp
        const whatsappMessage = encodeURIComponent(
            `Reserva de ${nombre}\n\n` +
            `Email: ${email}\n` +
            `Teléfono: ${telefono}\n` +
            `Fecha: ${fecha}\n\n` +
            `Mensaje: ${mensaje}`
        );

        // Número de WhatsApp (reemplazar con el número real)
        const whatsappNumber = '34123456789';

        // Abrir WhatsApp
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');

        // Mostrar mensaje de éxito
        showAlert('¡Gracias por tu reserva! Te contactaremos pronto.', 'success');

        // Limpiar formulario
        contactForm.reset();
    });
}

/* ============================================================
   VALIDACIÓN DE EMAIL
   ============================================================ */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ============================================================
   MOSTRAR ALERTAS
   ============================================================ */
function showAlert(message, type = 'info') {
    // Crear elemento alerta
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#25d366' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInAlert 0.3s ease-out;
        max-width: 90%;
    `;

    document.body.appendChild(alertDiv);

    // Remover alerta después de 4 segundos
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutAlert 0.3s ease-out';
        setTimeout(() => {
            alertDiv.remove();
        }, 300);
    }, 4000);
}

/* ============================================================
   SCROLL SUAVE (SMOOTH SCROLL)
   ============================================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                const headerHeight = 70; // Altura del navbar
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================================
   BOTÓN WHATSAPP - MEJORADO
   ============================================================ */
function initWhatsAppButton() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const phoneNumber = '34123456789'; // Reemplazar con número real
            const message = encodeURIComponent('Hola Sitjoy Coffee, me gustaría saber más sobre sus servicios.');
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            
            window.open(whatsappUrl, '_blank');
        });
    }
}

// Inicializar WhatsApp al cargar
document.addEventListener('DOMContentLoaded', initWhatsAppButton);

/* ============================================================
   INDICADOR DE SCROLL (HERO)
   ============================================================ */
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            // Scroll al siguiente elemento (About)
            const nextSection = document.querySelector('#nosotros');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', initScrollIndicator);

/* ============================================================
   LAZY LOADING DE IMÁGENES (FUTURO)
   ============================================================ */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores sin soporte
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

document.addEventListener('DOMContentLoaded', initLazyLoading);

/* ============================================================
   ANIMACIONES KEYFRAMES (CSS)
   ============================================================ */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInAlert {
        from {
            opacity: 0;
            transform: translateX(400px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutAlert {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    .pulse {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);

/* ============================================================
   UTILIDADES Y HELPERS
   ============================================================ */

// Formatear teléfono
function formatPhoneNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phoneNumber;
}

// Obtener fecha actual formateada
function getCurrentDateFormatted() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Establecer fecha mínima en campo de fecha
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('fecha');
    if (dateInput) {
        dateInput.min = getCurrentDateFormatted();
    }
});

/* ============================================================
   TRACKING Y ANÁLISIS (OPCIONAL)
   ============================================================ */
function trackEvent(eventName, eventData = {}) {
    // Aquí puedes integrar Google Analytics, Mixpanel, etc.
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Rastrear clics en botones CTA
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('cta_click', {
                buttonText: btn.textContent,
                timestamp: new Date().toISOString()
            });
        });
    });
});

/* ============================================================
   MODO OSCURO/CLARO (FUTURO - PREPARADO)
   ============================================================ */
function initDarkMode() {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDarkScheme.matches) {
        // En el futuro, aplicar tema oscuro
        console.log('Dark mode preference detected');
    }
}

document.addEventListener('DOMContentLoaded', initDarkMode);

/* ============================================================
   NOTIFICACIÓN DE CAMBIOS EN EL DOCUMENTO
   ============================================================ */
window.addEventListener('beforeunload', () => {
    const form = document.getElementById('contactForm');
    if (form && hasUnsavedChanges(form)) {
        // Mostrar confirmación si hay cambios sin guardar
    }
});

function hasUnsavedChanges(form) {
    return Array.from(form.elements).some(element => {
        if (element.type === 'text' || element.type === 'email' || element.type === 'tel' || element.type === 'date' || element.tagName === 'TEXTAREA') {
            return element.value.trim() !== '';
        }
        return false;
    });
}

/* ============================================================
   PRELOAD DE RECURSOS CRÍTICOS
   ============================================================ */
function preloadCriticalResources() {
    // Precargar Google Fonts
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
}

window.addEventListener('load', preloadCriticalResources);

/* ============================================================
   PERFORMANCE MONITORING
   ============================================================ */
function logPerformanceMetrics() {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page Load Time: ${loadTime}ms`);
    }
}

window.addEventListener('load', logPerformanceMetrics);

/* ============================================================
   CONSOLE MESSAGES (DESARROLLO)
   ============================================================ */
console.log('%cSitjoy Coffee - Especialidad en Café Artesanal', 
    'font-size: 18px; color: #8B6F47; font-weight: bold;');
console.log('%c¡Bienvenido!', 'font-size: 14px; color: #D4A574;');
