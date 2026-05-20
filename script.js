/* ============================================================
   LUXURY PREMIUM INTERACTIONS
   Elegant animations & smooth interactions
   ============================================================ */

// Premium Intersection Observer for reveal animations
const premiumObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            premiumObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

// Observe all premium elements
document.querySelectorAll(
    '.premium-hero-title, .premium-hero-subtitle, .premium-cta, ' +
    '.premium-section h2, .premium-gallery-img, .card, .premium-frame'
).forEach(el => premiumObserver.observe(el));

// Loader handling
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 600);
    }
    // Scroll to hero
    const hero = document.getElementById('home');
    if (hero) {
        hero.scrollIntoView({ behavior: 'auto' });
    }
});

// Elegant navbar scroll effect
const navbar = document.getElementById('navbar');
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    navLinks?.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.setAttribute('aria-expanded', 'false');
        navLinks?.classList.remove('open');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Premium gallery lightbox
document.querySelectorAll('.gallery img, .premium-gallery-img').forEach(img => {
    img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        Object.assign(overlay.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
            zIndex: '9999',
            animation: 'fadeIn 0.3s ease-out',
            backdropFilter: 'blur(5px)'
        });
        
        const large = document.createElement('img');
        large.src = img.src;
        Object.assign(large.style, { 
            maxWidth: '90%', 
            maxHeight: '90%',
            borderRadius: '8px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
        });
        
        overlay.appendChild(large);
        overlay.addEventListener('click', () => overlay.remove());
        document.body.appendChild(overlay);
    });
});

// Booking form handling
const bookingForm = document.getElementById('booking-form');
bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    alert('✓ Prenotazione inviata con successo!\n\nTi contatteremo al più presto per confermare.');
    bookingForm.reset();
});

