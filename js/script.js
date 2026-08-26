// ============================================================
// Mobile Navigation Toggle
// ============================================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// ============================================================
// Smooth Scrolling for Navigation Links
// ============================================================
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

// ============================================================
// Scroll Indicator Animation
// ============================================================
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ============================================================
// Navbar Background on Scroll
// ============================================================
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.borderBottomColor = 'rgba(45, 55, 72, 0.5)';
        } else {
            navbar.style.borderBottomColor = 'var(--border-color)';
        }
    });
}

// ============================================================
// Intersection Observer for Fade-in Animations
// ============================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and skill categories
document.querySelectorAll('.project-card, .skill-category, .contact-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ============================================================
// Table Row Hover Effect Enhancement
// ============================================================
const tableRows = document.querySelectorAll('.courses-table tbody tr');
tableRows.forEach((row, index) => {
    row.style.animationDelay = `${index * 0.05}s`;
    row.addEventListener('mouseenter', function() {
        // Highlight the specific row
        this.style.boxShadow = 'inset 0 0 20px rgba(0, 212, 255, 0.1)';
    });
    row.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// ============================================================
// Scroll Progress Indicator (Optional Enhancement)
// ============================================================
function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    
    // Can be used to update a progress bar if needed
    // Example: document.querySelector('.progress-bar').style.width = scrolled + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ============================================================
// Active Navigation Link Highlighting
// ============================================================
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--accent-primary)';
        } else {
            link.style.color = 'var(--text-secondary)';
        }
    });
});

// ============================================================
// Page Load Animation
// ============================================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============================================================
// Keyboard Navigation
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    }
});

// ============================================================
// Enhanced Project Card Interaction
// ============================================================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// ============================================================
// Accessibility: Focus visible styles
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================================
// Console Easter Egg
// ============================================================
console.log('%cWelcome to Henry Nguyen\'s Portfolio', 'font-size: 24px; color: #00d4ff; font-weight: bold;');
console.log('%cLooking at the code? We\'re hiring! Check out the GitHub.', 'font-size: 14px; color: #a0aec0;');
