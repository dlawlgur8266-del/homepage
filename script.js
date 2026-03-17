document.addEventListener('DOMContentLoaded', () => {
    /* ========== Typewriter Effect ========== */
    const typewriterElement = document.getElementById('typewriter');
    // Roles to type out
    const roles = ['Data Analyzer.', 'Marketing Planner.', 'Future Leader.'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 150;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // Faster when deleting
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 150; // Normal typing speed
        }

        // Pause at the end of word
        if (!isDeleting && charIndex === currentRole.length) {
            typingDelay = 2000; // Wait 2 seconds
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingDelay = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typingDelay);
    }

    // Start typing effect after a short delay
    setTimeout(typeEffect, 1000);


    /* ========== Scroll Progress & Navbar Style ========== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    /* ========== Custom Cursor Glow Effect ========== */
    const cursorGlow = document.getElementById('cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
    
    // Make cursor glow bigger on clickable elements
    const clickables = document.querySelectorAll('a, .btn, .project-card, .timeline-content, .skill-category');
    
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '400px';
            cursorGlow.style.height = '400px';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 255, 157, 0.15) 0%, transparent 70%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '300px';
            cursorGlow.style.height = '300px';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)';
        });
    });


    /* ========== Smooth Scrolling for Navigation Links ========== */
    document.querySelectorAll('.nav-links a, .cta-buttons a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetSec = document.querySelector(targetId);
            if(targetSec) {
                targetSec.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ========== Scroll Reveal Animations (Intersection Observer) ========== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                // Optional: stop observing once shown
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach((el) => observer.observe(el));
    
    
    /* ========== Active Nav Link Update on Scroll ========== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
    
    // Initial call to set active nav link based on initial scroll position
    window.dispatchEvent(new Event('scroll'));
});
