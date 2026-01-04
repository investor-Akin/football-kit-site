document.addEventListener('DOMContentLoaded', function() {
    // Loader
    const premiumLoader = document.querySelector('.premium-loader');
    if (premiumLoader) {
        premiumLoader.classList.remove('hidden');
        window.addEventListener('load', function() {
            setTimeout(function() {
                premiumLoader.classList.add('hidden');
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.8s ease';
                setTimeout(() => {
                    document.body.style.opacity = '1';
                }, 50);
            }, 800);
        });
    }

    // Header scroll effect
    const premiumHeader = document.querySelector('.premium-header');
    if (premiumHeader) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                premiumHeader.classList.add('scrolled');
            } else {
                premiumHeader.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu
    const menuToggle = document.querySelector('.menu-toggle');
    const closeMobileMenu = document.querySelector('.close-mobile-menu');
    const premiumMobileMenu = document.querySelector('.premium-mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            premiumMobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
            const lines = this.querySelectorAll('.menu-line');
            lines[0].style.transform = 'rotate(45deg) translate(9px, 9px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translate(9px, -9px)';
        });
    }

    if (closeMobileMenu) {
        closeMobileMenu.addEventListener('click', function() {
            premiumMobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            if (menuToggle) {
                const lines = menuToggle.querySelectorAll('.menu-line');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (this.getAttribute('href').startsWith('#')) {
                premiumMobileMenu.classList.remove('active');
                document.body.style.overflow = '';
                if (menuToggle) {
                    const lines = menuToggle.querySelectorAll('.menu-line');
                    lines[0].style.transform = 'none';
                    lines[1].style.opacity = '1';
                    lines[2].style.transform = 'none';
                }
            }
        });
    });

    document.addEventListener('click', function(e) {
        if (premiumMobileMenu.classList.contains('active') &&
            !premiumMobileMenu.contains(e.target) &&
            !menuToggle.contains(e.target)) {
            premiumMobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            if (menuToggle) {
                const lines = menuToggle.querySelectorAll('.menu-line');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        }
    });

    // Smooth scrolling & active nav highlight
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') return;
            e.preventDefault();
            const targetId = href;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (premiumMobileMenu.classList.contains('active')) {
                    premiumMobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
                const headerHeight = premiumHeader ? premiumHeader.offsetHeight : 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === targetId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Collection cards hover & click
    const collectionCards = document.querySelectorAll('.collection-card');
    collectionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        const ctaLink = card.querySelector('.collection-cta');
        if (ctaLink) {
            card.addEventListener('click', function(e) {
                if (!e.target.closest('.collection-cta')) {
                    ctaLink.click();
                }
            });
        }
    });

    // WhatsApp CTAs - Collections
    const collectionCtas = document.querySelectorAll('.collection-cta');
    collectionCtas.forEach(cta => {
        cta.addEventListener('click', function(e) {
            e.preventDefault();
            const collectionName = this.closest('.collection-card').querySelector('.collection-name').textContent.trim();
            const phoneNumber = '2348121820495';
            const message = `Hello House of Mëën! 👋 I'm interested in your ${collectionName}. Can you tell me more about available sizes, colors, and pricing?`;
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        });
    });

    // Contact section CTAs
    const contactCtas = document.querySelectorAll('.contact-cta');
    contactCtas.forEach(cta => {
        cta.addEventListener('click', function(e) {
            e.preventDefault();
            const contactMethod = this.closest('.contact-card').querySelector('.contact-method').textContent.trim();
            let url;
            const phoneNumber = '2348121820495';

            if (contactMethod === 'WhatsApp') {
                const message = `Hello House of Mëën! 👋 I'd like to inquire about your premium sportswear collections and visit your store in Kano State.`;
                url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            } else if (contactMethod === 'Phone') {
                url = `tel:+2348121820495`;
            } else if (contactMethod === 'Instagram') {
                url = 'https://instagram.com/YOUR_INSTAGRAM'; // Update when you have real handle
            }

            if (url) {
                window.open(url, '_blank', 'noopener,noreferrer');
            }
        });
    });

    // Scroll animations (fade in)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const fadeInObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.collection-card, .value-prop, .testimonial-card, .contact-card');
    fadeElements.forEach(element => {
        fadeInObserver.observe(element);
    });

    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .collection-card, .value-prop, .testimonial-card, .contact-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .fade-in-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(animationStyles);

    // Urgency banner pulse
    const urgencyBanner = document.querySelector('.urgency-banner');
    if (urgencyBanner) {
        setInterval(() => {
            urgencyBanner.style.transform = 'scale(1.02)';
            setTimeout(() => {
                urgencyBanner.style.transform = 'scale(1)';
            }, 300);
        }, 5000);
    }

    // Scroll progress bar (direct colors – no variables)
    const scrollProgress = document.createElement('div');
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #D4AF37, #0A1A3D);
        z-index: 999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollProgress);

    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });

    // Hero entrance animation
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(20px)';
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            setTimeout(() => {
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }
    }, 500);

    console.log('%c🏠 House of Mëën website loaded successfully! 🚀', 'color: #D4AF37; font-size: 18px; font-weight: bold;');
});

// Global functions
function redirectToWhatsApp(product = '', category = '') {
    const phoneNumber = '2348121820495';
    let message = 'Hello House of Mëën! 👋 I\'m interested in your premium sportswear from Kano State.';
    if (product) message = `Hello House of Mëën! 👋 I'm interested in: ${product}`;
    if (category) message = `Hello House of Mëën! 👋 I'm interested in your ${category} collection.`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
}

function bookFitting() {
    const phoneNumber = '2348121820495';
    const message = `Hello House of Mëën! 👋 I'd like to book a fitting appointment at your store in Kano State, Nigeria.`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
}

function getDirections() {
    const address = 'Kano State, Nigeria';
    const googleMapsURL = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    window.open(googleMapsURL, '_blank', 'noopener,noreferrer');
}

window.HouseOfMeen = {
    redirectToWhatsApp,
    bookFitting,
    getDirections
};