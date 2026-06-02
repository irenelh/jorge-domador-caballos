// Main JavaScript file
import { initAnimations } from './animations.js';
import { loadNavigation } from './components/navigation.js';
import { loadHero } from './components/hero.js';
import { loadQuienSoy } from './components/storytelling.js';
import { loadServices } from './components/services.js';
import { loadHelpAssessment } from './components/help-assessment.js';
import { loadTruths } from './components/truths.js';
import { loadPorQueElegirme } from './components/por-que-elegirme.js';
import { loadUbicacion } from './components/ubicacion.js';
import { loadFaq } from './components/faq.js';
import { loadGallery } from './components/gallery.js';
import { loadEmailSubscription } from './components/email-subscription.js';
import { loadCtaFinal } from './components/cta-final.js';
import { loadFooter } from './components/footer.js';
import { loadBio } from './components/bio.js';

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadNavigation(); 
    loadHero();
    
    // Lazy load components below the fold
    setTimeout(() => {
        loadQuienSoy(); // Section 2: ¿Qué te trae aquí?
        loadServices(); // Section 3: Servicios principales
        loadHelpAssessment(); // Section 4: ¿Cómo saber si necesitas ayuda?
        loadTruths(); // Section 5: Beneficios reales (moved here)
        loadPorQueElegirme(); // Section 6: ¿Por qué elegirme a mí?
        loadUbicacion(); // Section 7: ¿Dónde trabajo?
        loadBio(); // Section 8: Sobre mí
        loadFaq();
        loadGallery();
        loadEmailSubscription(); // Section 9: Email subscription
        loadCtaFinal(); // Section 10: CTA final fuerte
        loadFooter();
        
        // Initialize animations with a slight delay to improve initial page load
        setTimeout(() => {
            initAnimations();
        }, 100);
    }, 100);
});