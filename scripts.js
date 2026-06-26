/* ==============================================
   PREMIUM PORTFOLIO - JAVASCRIPT
   GSAP Animations & Interactivity
   ============================================== */

gsap.registerPlugin(ScrollTrigger);

// =======================================
// Custom Cursor Implementation
// =======================================
class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.cursorTrail = document.querySelector('.cursor-trail');
        this.mouseX = 0;
        this.mouseY = 0;
        this.trailX = 0;
        this.trailY = 0;
        this.isHovering = false;

        this.init();
    }

    init() {
        this.cursor.classList.add('active');

        document.addEventListener('mousemove', (e) => this.moveCursor(e));
        this.addHoverEffects();
    }

    moveCursor(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;

        // Update cursor position
        gsap.to(this.cursor, {
            left: this.mouseX,
            top: this.mouseY,
            duration: 0.1,
        });

        // Create trail effect
        this.createTrail();
    }

    createTrail() {
        gsap.to(this.cursorTrail, {
            left: this.mouseX,
            top: this.mouseY,
            duration: 0.5,
            opacity: 0.8,
        });
    }

    addHoverEffects() {
        const interactiveElements = document.querySelectorAll(
            'a, button, .project-card, .nav-link'
        );

        interactiveElements.forEach((element) => {
            element.addEventListener('mouseenter', () => {
                gsap.to(this.cursor, {
                    scale: 2,
                    borderColor: '#667eea',
                    duration: 0.3,
                });
            });

            element.addEventListener('mouseleave', () => {
                gsap.to(this.cursor, {
                    scale: 1,
                    borderColor: '#c0c0c0',
                    duration: 0.3,
                });
            });
        });
    }
}

// =======================================
// Hero Section - Split Text Animation
// =======================================
function animateHeroTitle() {
    const titleText = document.querySelector('.split-text');

    // Split text into individual characters
    const text = titleText.textContent;
    titleText.textContent = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.opacity = '0';
        span.style.transform = 'translateY(30px)';
        titleText.appendChild(span);
    });

    // Animate each character
    const characters = titleText.querySelectorAll('span');
    gsap.to(characters, {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: 'back.out',
    });
}

// =======================================
// CTA Button Animation on Hover
// =======================================
function setupCTAButton() {
    const ctaButton = document.querySelector('.cta-button');

    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', () => {
            gsap.to(ctaButton, {
                scale: 1.05,
                duration: 0.3,
            });
        });

        ctaButton.addEventListener('mouseleave', () => {
            gsap.to(ctaButton, {
                scale: 1,
                duration: 0.3,
            });
        });

        // Smooth scroll to work section on click
        ctaButton.addEventListener('click', () => {
            const workSection = document.getElementById('work');
            gsap.to(window, {
                scrollTo: workSection,
                duration: 1,
                ease: 'power2.inOut',
            });
        });
    }
}

// =======================================
// Project Cards - Scroll Trigger Animation
// =======================================
function animateProjectCards() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
        });
    });
}

// =======================================
// Timeline Animation - About Section
// =======================================
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    timelineItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
            },
            opacity: 0,
            x: -30,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
        });
    });
}

// =======================================
// Section Headers Animation
// =======================================
function animateSectionHeaders() {
    const headers = document.querySelectorAll('.section-header');

    headers.forEach((header) => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
        });
    });
}

// =======================================
// Form Input Animation
// =======================================
function animateFormInputs() {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');

    inputs.forEach((input) => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                paddingLeft: '10px',
                duration: 0.3,
            });
        });

        input.addEventListener('blur', () => {
            gsap.to(input, {
                paddingLeft: '0px',
                duration: 0.3,
            });
        });
    });
}

// =======================================
// Gradient Orb Animation Enhancement
// =======================================
function enhanceGradientOrbs() {
    const orbs = document.querySelectorAll('.gradient-orb');

    orbs.forEach((orb) => {
        gsap.to(orb, {
            opacity: 0.15,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    });
}

// =======================================
// Smooth Page Load Animation
// =======================================
function pageLoadAnimation() {
    // Fade in hero content
    gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
    });

    // Fade in background elements
    gsap.from('.hero-background', {
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
    });
}

// =======================================
// Navigation Link Scroll Animation
// =======================================
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                gsap.to(window, {
                    scrollTo: targetSection,
                    duration: 0.8,
                    ease: 'power2.inOut',
                });
            }
        });
    });
}

// =======================================
// Navbar Scroll Animation - Hide/Show
// =======================================
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            gsap.to(navbar, {
                background: 'rgba(255, 255, 255, 0.08)',
                duration: 0.3,
            });
        } else {
            gsap.to(navbar, {
                background: 'rgba(255, 255, 255, 0.05)',
                duration: 0.3,
            });
        }

        lastScrollY = currentScrollY;
    });
}

// =======================================
// Contact Form Submission
// =======================================
function setupContactForm() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Animate submit button
            const submitButton = form.querySelector('.submit-button');
            gsap.to(submitButton, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
            });

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Show success message (in production, this would send to server)
            console.log('Form submitted:', { name, email, message });
            alert('Thank you for your message! I\'ll get back to you soon.');

            // Reset form
            form.reset();
        });
    }
}

// =======================================
// Mobile Menu Toggle
// =======================================
function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.style.display =
                navMenu.style.display === 'flex' ? 'none' : 'flex';

            // Animate menu icon
            gsap.to(navToggle, {
                rotate: navMenu.style.display === 'flex' ? 180 : 0,
                duration: 0.3,
            });
        });
    }
}

// =======================================
// Parallax Effect on Scroll
// =======================================
function setupParallaxEffect() {
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    });
}

// =======================================
// Initialize All Animations on Load
// =======================================
function initializeAllAnimations() {
    pageLoadAnimation();
    animateHeroTitle();
    setupCTAButton();
    animateProjectCards();
    animateTimeline();
    animateSectionHeaders();
    animateFormInputs();
    enhanceGradientOrbs();
    setupNavigation();
    setupNavbarScroll();
    setupContactForm();
    setupMobileMenu();
    setupParallaxEffect();

    // Initialize custom cursor
    new CustomCursor();
}

// =======================================
// DOM Ready - Start Animations
// =======================================
document.addEventListener('DOMContentLoaded', () => {
    initializeAllAnimations();
});

// =======================================
// Window Resize - Refresh Scroll Triggers
// =======================================
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});