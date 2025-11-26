// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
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

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 255, 136, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Particles Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(0, 255, 136, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Add float animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

createParticles();

// Media Tabs
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.philosophy-card, .gallery-item, .ticket-card, .lineup-item, .stat-item');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toString().includes('K') ? target : Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const hasK = text.includes('K');
                const hasPlusSign = text.includes('+');
                const number = parseInt(text.replace(/[K+]/g, ''));
                
                if (hasK) {
                    let current = 0;
                    const interval = setInterval(() => {
                        current += 0.2;
                        if (current >= number) {
                            stat.textContent = number + 'K+';
                            clearInterval(interval);
                        } else {
                            stat.textContent = current.toFixed(1) + 'K+';
                        }
                    }, 30);
                } else {
                    let current = 0;
                    const interval = setInterval(() => {
                        current += 1;
                        if (current >= number) {
                            stat.textContent = hasPlusSign ? number + '+' : number;
                            clearInterval(interval);
                        } else {
                            stat.textContent = current;
                        }
                    }, 50);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Ticket Button Interactions
const ticketButtons = document.querySelectorAll('.ticket-button:not(:disabled)');
ticketButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Get ticket type from parent card
        const ticketCard = button.closest('.ticket-card');
        const ticketType = ticketCard.querySelector('h3').textContent;
        const ticketPrice = ticketCard.querySelector('.amount').textContent;
        
        // Call payment gateway integration
        initializePayment(ticketType, ticketPrice);
    });
});

// Payment Gateway Integration (Flow - Chile)
function initializePayment(ticketType, price) {
    // Show loading state
    showPaymentModal(ticketType, price);
    
    // In production, you would call your backend API here
    // Example for Flow integration:
    /*
    fetch('/api/create-payment', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            ticketType: ticketType,
            amount: price,
            currency: 'CLP',
            email: userEmail,
            subject: `Ticket ${ticketType} - FLUX 2025`
        })
    })
    .then(response => response.json())
    .then(data => {
        // Redirect to Flow payment page
        window.location.href = data.paymentUrl;
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error al procesar el pago. Por favor intenta nuevamente.');
    });
    */
}

// Payment Modal
function showPaymentModal(ticketType, price) {
    const modal = document.createElement('div');
    modal.className = 'payment-modal';
    modal.innerHTML = `
        <div class="payment-modal-content">
            <div class="payment-header">
                <h3>Comprar Ticket ${ticketType}</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="payment-body">
                <p class="payment-amount">Monto: $${price}.000 CLP</p>
                <form class="payment-form" id="paymentForm">
                    <div class="form-group">
                        <label for="buyerName">Nombre Completo</label>
                        <input type="text" id="buyerName" required placeholder="Tu nombre">
                    </div>
                    <div class="form-group">
                        <label for="buyerEmail">Email</label>
                        <input type="email" id="buyerEmail" required placeholder="tu@email.com">
                    </div>
                    <div class="form-group">
                        <label for="buyerPhone">Teléfono</label>
                        <input type="tel" id="buyerPhone" required placeholder="+56 9 1234 5678">
                    </div>
                    <div class="form-group">
                        <label for="buyerRut">RUT</label>
                        <input type="text" id="buyerRut" required placeholder="12.345.678-9">
                    </div>
                    <div class="payment-methods">
                        <h4>Método de Pago</h4>
                        <div class="payment-options">
                            <label class="payment-option">
                                <input type="radio" name="paymentMethod" value="webpay" checked>
                                <span>Webpay (Tarjetas)</span>
                            </label>
                            <label class="payment-option">
                                <input type="radio" name="paymentMethod" value="transfer">
                                <span>Transferencia Bancaria</span>
                            </label>
                        </div>
                    </div>
                    <button type="submit" class="submit-payment">
                        Proceder al Pago
                    </button>
                </form>
                <p class="payment-note">
                    <strong>Nota:</strong> Serás redirigido a la pasarela de pago segura.
                    Esta es una demo - en producción necesitas configurar tu cuenta de Flow o Transbank.
                </p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Form submission
    const form = modal.querySelector('#paymentForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('buyerName').value,
            email: document.getElementById('buyerEmail').value,
            phone: document.getElementById('buyerPhone').value,
            rut: document.getElementById('buyerRut').value,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            ticketType: ticketType,
            amount: price
        };
        
        // In production, send this to your backend
        console.log('Payment Data:', formData);
        
        // Demo: Show success message
        alert(`¡Datos recibidos!\n\nEn producción, serás redirigido a Flow/Transbank para completar el pago.\n\nPara implementar:\n1. Crea una cuenta en Flow.cl o Transbank\n2. Configura tu backend con las credenciales\n3. Implementa el endpoint /api/create-payment`);
        
        modal.remove();
    });
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            // Simulate newsletter subscription (you would integrate with a real service)
            alert(`¡Gracias por suscribirte! Te enviaremos actualizaciones a ${email}`);
            newsletterForm.reset();
        }
    });
}

// Gallery Item Click
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const caption = item.querySelector('.gallery-overlay span').textContent;
        // In a real implementation, you would open a lightbox/modal here
        console.log('Opening gallery item:', caption);
    });
});

// Video Item Click
const videoItems = document.querySelectorAll('.video-item');
videoItems.forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('.video-placeholder span').textContent;
        // In a real implementation, you would open a video player here
        console.log('Playing video:', title);
    });
});

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    const heroBackground = document.querySelector('.hero-background');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Active Nav Link on Scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Add cursor trail effect
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Only on desktop
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.width = '5px';
        trail.style.height = '5px';
        trail.style.background = 'rgba(0, 255, 136, 0.5)';
        trail.style.borderRadius = '50%';
        trail.style.pointerEvents = 'none';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.transition = 'all 0.3s ease';
        trail.style.zIndex = '9999';
        
        document.body.appendChild(trail);
        cursorTrail.push(trail);
        
        if (cursorTrail.length > maxTrailLength) {
            const oldTrail = cursorTrail.shift();
            oldTrail.remove();
        }
        
        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';
        }, 100);
        
        setTimeout(() => {
            trail.remove();
        }, 400);
    }
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add glitch effect to random elements periodically
function randomGlitch() {
    const glitchElements = document.querySelectorAll('.section-title, .ticket-card h3');
    const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];
    
    if (randomElement) {
        randomElement.style.animation = 'glitch 0.3s';
        setTimeout(() => {
            randomElement.style.animation = '';
        }, 300);
    }
}

setInterval(randomGlitch, 5000);

console.log('%c🎵 FLUX - Techno Experience 2025 🎵', 'color: #00ff88; font-size: 20px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #00d4ff; font-size: 14px;');
