// Refactored animations.js file
export function initAnimations() {
    // Use Intersection Observer API with high rootMargin for earlier loading
    const fadeElements = document.querySelectorAll('.fade-in:not(.visible)');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px 300px 0px', // Start loading much earlier
        threshold: 0.05
    };

    // Create a single observer instance for better performance
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Use requestAnimationFrame to optimize animation timing
                requestAnimationFrame(() => {
                    entry.target.classList.add('visible');
                });
                // Unobserve after animation to save resources
                observer.unobserve(entry.target);
                
                // Show WhatsApp button only after key sections
                if (entry.target.closest('.truths, .services-section')) {
                    const whatsappBtn = document.querySelector('.whatsapp-btn');
                    if (whatsappBtn) whatsappBtn.classList.add('visible');
                }
            }
        });
    }, observerOptions);

    // Only observe elements that aren't already visible
    fadeElements.forEach(element => {
        if (!element.classList.contains('visible')) {
            observer.observe(element);
        }
    });
    
    // More efficient scroll handling with passive event listeners
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href !== "#") {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        }, { passive: false });
    });
    
    // Note: The testimonials slider functionality has been moved to testimonials.js
    // with the initTestimonialsSlider function
}