// Import all section components
import { loadDomaPotrosHero } from './doma-potros/hero.js';
import { loadPorQueContigo } from './doma-potros/por-que-contigo.js';
import { loadMetodologia } from './doma-potros/metodologia.js';
import { loadDobleTimeline } from './doma-potros/doble-timeline.js';
import { loadCasoReal } from './doma-potros/caso-real.js';
import { loadTuPlanAMedida } from './doma-potros/tu-plan-a-medida.js';
import { loadInversion } from './doma-potros/inversion.js';
import { loadDomaPotrosFaq } from './doma-potros/faq.js';
import { initDomaPotrosAnimations } from './doma-potros/animations.js';
import { loadTimeline } from './timeline.js';
import { loadFooter } from './footer.js';
import { loadVideoShowcase } from './doma-potros/video-showcase.js';

// New email CTA function
function loadEmailCta() {
    document.querySelector('main').innerHTML += `
    <section id="email-cta" class="email-cta-section">
        <div class="container">
            <div class="cta-content fade-in">
                <h2>¿Tienes dudas sobre tu potro?</h2>
                <p>Escríbeme y te ayudo a encontrar la solución que necesitas</p>
                <a href="mailto:jorgeesanchezji@gmail.com" class="btn email-cta-btn">
                    <span>Contactar ahora</span>
                </a>
            </div>
        </div>
    </section>
    `;
}

// New timeline CTA function
function loadTimelineCta() {
    document.querySelector('main').innerHTML += `
    <section id="timeline-cta" class="timeline-cta-section">
        <div class="container">
            <div class="cta-content fade-in">
                <a href="mailto:jorgeesanchezji@gmail.com" class="btn timeline-cta-btn">
                    Quiero ayuda con mi caballo
                </a>
            </div>
        </div>
    </section>
    `;
}

// Main function to load the entire doma-potros page
export function loadDomaPotrosPage() {
    // Load each section component
    loadDomaPotrosHero();
    loadPorQueContigo();
    loadTimeline(); // Add timeline section after "Por qué contigo"
    loadTimelineCta(); // New CTA after timeline
    loadVideoShowcase(); // New video section after timeline CTA
    loadMetodologia();
    loadDobleTimeline();
    loadCasoReal();
    loadTuPlanAMedida();
    loadInversion();
    loadDomaPotrosFaq();
    loadEmailCta(); // Replace diagnostico with email CTA
    
    // Load footer after all sections
    loadFooter();
    
    // Initialize animations and Lucide icons
    initDomaPotrosAnimations();
}