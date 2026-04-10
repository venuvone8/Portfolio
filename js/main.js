document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ==========================================
    // --- EmailJS Setup & Contact Form Logic ---
    // ==========================================

    // Configure your actual EmailJS IDs
    const EMAILJS_PUBLIC_KEY = '6vQAUe2O8mK04zXAd';
    const EMAILJS_SERVICE_ID = 'service_rw6jlx8';
    const EMAILJS_TEMPLATE_ID = 'template_s7yzmhj';

    // Initialize EmailJS
    if (typeof emailjs !== 'undefined') {
        const warning = document.getElementById('credentials-warning');
        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
            if (warning) warning.style.display = 'block';
        } else {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        }
    }

    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.getElementById('submit-btn');
    const submitIcon = document.getElementById('submit-icon');
    const submitSpan = submitBtn.querySelector('span');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
            formMessage.textContent = 'Demo Mode: Form not configured with EmailJS keys yet.';
            formMessage.className = 'form-message error';
            return;
        }

        // UI Loading state
        submitBtn.disabled = true;
        submitSpan.textContent = 'Sending... ';
        submitIcon.classList.remove('fa-paper-plane');
        submitIcon.classList.add('fa-spinner', 'fa-spin');

        // Send via EmailJS
        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
            .then(() => {
                formMessage.textContent = "Thank you! Your message has been sent successfully. I'll get back to you soon.";
                formMessage.className = 'form-message success';
                contactForm.reset();
            }, (error) => {
                console.log('FAILED...', error);
                formMessage.textContent = 'Failed to send the message. Please try again later.';
                formMessage.className = 'form-message error';
            })
            .finally(() => {
                // Restore button state
                submitBtn.disabled = false;
                submitSpan.textContent = 'Send Message ';
                submitIcon.classList.remove('fa-spinner', 'fa-spin');
                submitIcon.classList.add('fa-paper-plane');

                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.className = 'form-message';
                }, 5000);
            });
    });
});
