// ===========================
// CONFIGURACIÓN API
// ===========================
const API_BASE_URL = 'http://localhost:5000/api';

// ===========================
// NAVBAR FUNCTIONALITY
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        updateActiveNav(link);
    });
});

// Update active nav link
function updateActiveNav(clickedLink) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    clickedLink.classList.add('active');
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements on page load
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.section-header, .menu-item, .testimonial-card, .about-content');
    elements.forEach(el => observer.observe(el));
});

// ===========================
// MENU FILTERING
// ===========================
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        // Filter menu items
        menuItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===========================
// RESERVATION FORM
// ===========================
const reservationForm = document.getElementById('reservationForm');
const messageBox = document.getElementById('messageBox');

reservationForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Recopilar datos del formulario
    const formData = {
        name: document.getElementById('nombre').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('telefono').value.trim(),
        date: document.getElementById('fecha').value,
        guests: document.getElementById('huespedes').value,
        message: document.getElementById('mensaje').value.trim()
    };

    // Validar campos requeridos
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.guests) {
        showMessage('Por favor completa todos los campos requeridos', 'error');
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showMessage('Por favor ingresa un email válido', 'error');
        return;
    }

    // Validar teléfono
    const phoneRegex = /^\d{10,}$/;
    const phoneNumbers = formData.phone.replace(/\D/g, '');
    if (!phoneRegex.test(phoneNumbers)) {
        showMessage('Por favor ingresa un teléfono válido (mínimo 10 dígitos)', 'error');
        return;
    }

    // Validar fecha
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
        showMessage('La fecha debe ser mayor que hoy', 'error');
        return;
    }

    // Deshabilitar botón durante envío
    const submitBtn = reservationForm.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
        // Enviar reserva al backend
        const response = await fetch(`${API_BASE_URL}/reservations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('¡Reserva enviada exitosamente! Nos pondremos en contacto pronto.', 'success');
            reservationForm.reset();
            
            // Reabilitar botón después de éxito
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar Reserva';
            }, 2000);
        } else {
            showMessage(data.message || 'Error al enviar la reserva. Intenta nuevamente.', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Reserva';
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión. Verifica la conexión a internet e intenta nuevamente.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Reserva';
    }
});

// Mostrar mensaje de éxito/error
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    
    // Auto-hide mensaje después de 5 segundos
    setTimeout(() => {
        messageBox.className = 'message-box';
    }, 5000);
}

// ===========================
// SMOOTH SCROLL ACTIVE NAV
// ===========================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===========================
// LAZY LOADING PARA IMÁGENES
// ===========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ===========================
// VALIDACIÓN EN TIEMPO REAL
// ===========================
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('telefono');
const nombreInput = document.getElementById('nombre');

// Validar email
emailInput.addEventListener('blur', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value && !emailRegex.test(emailInput.value)) {
        emailInput.style.borderColor = '#dc3545';
    } else {
        emailInput.style.borderColor = '';
    }
});

// Validar teléfono (solo números)
phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '');
});

phoneInput.addEventListener('blur', () => {
    const phoneRegex = /^\d{10,}$/;
    if (phoneInput.value && !phoneRegex.test(phoneInput.value)) {
        phoneInput.style.borderColor = '#dc3545';
    } else {
        phoneInput.style.borderColor = '';
    }
});

// Validar que el nombre no esté vacío
nombreInput.addEventListener('blur', () => {
    if (nombreInput.value.trim().length < 2) {
        nombreInput.style.borderColor = '#dc3545';
    } else {
        nombreInput.style.borderColor = '';
    }
});

// ===========================
// DARK/LIGHT MODE (OPCIONAL)
// ===========================
const themeToggle = () => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    }
};

// ===========================
// FUNCIONES ÚTILES
// ===========================

// Formatear teléfono
function formatPhone(phone) {
    return phone.replace(/\D/g, '').slice(0, 10);
}

// Formatear fecha a formato legible
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Función para cargar reservas (útil para admin)
async function loadReservations() {
    try {
        const response = await fetch(`${API_BASE_URL}/reservations`);
        if (response.ok) {
            const reservations = await response.json();
            return reservations;
        }
    } catch (error) {
        console.error('Error loading reservations:', error);
    }
    return [];
}

// Función para eliminar una reserva
async function deleteReservation(reservationId) {
    try {
        const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            return true;
        }
    } catch (error) {
        console.error('Error deleting reservation:', error);
    }
    return false;
}

// ===========================
// PERFORMANCE
// ===========================
// Preload critical resources
if ('link' in document.createElement('link')) {
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.as = 'style';
    preloadLink.href = 'css/style.css';
    document.head.appendChild(preloadLink);
}

// Log cuando página está lista
document.addEventListener('DOMContentLoaded', () => {
    console.log('🍵 Cafetería Premium cargada exitosamente');
});

// Service Worker (opcional para PWA)
if ('serviceWorker' in navigator) {
    // window.addEventListener('load', () => {
    //     navigator.serviceWorker.register('sw.js');
    // });
}
