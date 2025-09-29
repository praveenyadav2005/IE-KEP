// Portfolio JavaScript - Interactive Features

// DOM Elements
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const heroText = document.querySelector('.hero h1');
const skillLevels = document.querySelectorAll('.skill-level');
const ctaButton = document.querySelector('.cta-button');

// Smooth Scrolling Navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Add active class to current nav item
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Typing Animation for Hero Text
function typeWriter(element, text, speed = 100) {
    element.innerHTML = '';
    let i = 0;
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    
    typing();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const originalText = heroText.textContent;
    typeWriter(heroText, originalText, 80);
});

// Skill Bar Animation on Scroll
const animateSkills = () => {
    skillLevels.forEach(skill => {
        const skillTop = skill.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (skillTop < windowHeight * 0.8) {
            skill.style.animation = 'fillSkill 2s ease-in-out forwards';
        }
    });
};

// Intersection Observer for Skill Animation
const skillsSection = document.querySelector('#skills');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// CTA Button Click Animation
ctaButton.addEventListener('click', () => {
    // Smooth scroll to projects section
    document.querySelector('#projects').scrollIntoView({
        behavior: 'smooth'
    });
    
    // Add click animation
    ctaButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        ctaButton.style.transform = 'scale(1)';
    }, 150);
});

// Dark Mode Toggle (Advanced Feature)
const darkModeToggle = document.createElement('button');
darkModeToggle.innerHTML = '🌙';
darkModeToggle.className = 'dark-mode-toggle';
darkModeToggle.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    z-index: 1001;
    transition: all 0.3s ease;
`;

document.body.appendChild(darkModeToggle);

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    darkModeToggle.innerHTML = isDark ? '☀️' : '🌙';
    
    // Save preference
    localStorage.setItem('darkMode', isDark);
});

// Load dark mode preference
const savedDarkMode = localStorage.getItem('darkMode');
if (savedDarkMode === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '☀️';
}

// Project Card Hover Effects
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Contact Form Validation (if form exists)
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[name="name"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        const message = contactForm.querySelector('textarea[name="message"]').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!email.includes('@')) {
            alert('Please enter a valid email');
            return;
        }
        
        // Success message
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Scroll Progress Indicator
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
    z-index: 1002;
    transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollProgress.style.width = scrollPercent + '%';
});

// Add CSS for dark mode
const darkModeStyles = document.createElement('style');
darkModeStyles.innerHTML = `
    .dark-mode {
        --text-dark: #e2e8f0;
        --text-light: #cbd5e0;
        --bg-light: #2d3748;
        --white: #1a202c;
        background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
    }
    
    .dark-mode header {
        background: rgba(26, 32, 44, 0.95);
    }
    
    .dark-mode .logo {
        color: var(--accent-color);
    }
    
    @keyframes fillSkill {
        from { width: 0%; }
        to { width: attr(data-level); }
    }
`;
document.head.appendChild(darkModeStyles);

console.log('🚀 Portfolio loaded with interactive features!');
