// Main function to load the entire comprar-caballo page
import { loadComprarCaballoHero } from './comprar-caballo/hero.js';
import { loadComprarCaballoDolor } from './comprar-caballo/dolor.js';
import { loadComprarCaballoPasos } from './comprar-caballo/pasos.js';
import { loadComprarCaballoIncluye } from './comprar-caballo/que-incluye.js';
import { loadComprarCaballoTarifa } from './comprar-caballo/tarifa.js';
import { loadComprarCaballoFaq } from './comprar-caballo/faq.js';
import { initComprarCaballoAnimations } from './comprar-caballo/animations.js';

export function loadComprarCaballoPage() {
    // Load each section component
    loadComprarCaballoHero();
    loadComprarCaballoDolor();
    loadComprarCaballoErroresComunes();
    loadComprarCaballoPasos();
    loadComprarCaballoIncluye();
    loadComprarCaballoTarifa();
    loadComprarCaballoFaq();
    
    // Initialize animations and Lucide icons
    initComprarCaballoAnimations();
}

// New function for common mistakes section
function loadComprarCaballoErroresComunes() {
    document.querySelector('main').innerHTML += `
    <section id="errores-comunes" class="errores-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Los errores más caros al comprar un caballo</h2>
                <p>Evita estas trampas comunes que pueden costarte miles de euros</p>
            </div>
            <div class="errores-grid fade-in">
                <div class="error-card">
                    <div class="error-icon">⚠️</div>
                    <h3>Enamorarte de una foto</h3>
                    <p>Las fotos mienten. Un caballo puede verse espectacular en imagen pero tener problemas graves de comportamiento o salud que solo se detectan en persona.</p>
                </div>
                <div class="error-card">
                    <div class="error-icon">💰</div>
                    <h3>No hacer radiografías</h3>
                    <p>Problemas de naviculares, laminitis oculta o lesiones articulares pueden convertir tu "ganga" en una factura veterinaria de miles de euros.</p>
                </div>
                <div class="error-card">
                    <div class="error-icon">🤝</div>
                    <h3>Confiar ciegamente en el vendedor</h3>
                    <p>Muchos vendedores ocultan información crucial: vicios, enfermedades previas, problemas de comportamiento o limitaciones de uso.</p>
                </div>
                <div class="error-card">
                    <div class="error-icon">⏰</div>
                    <h3>Decidir con prisa</h3>
                    <p>La presión del "otro comprador interesado" te hace tomar decisiones impulsivas. Un buen caballo vale la pena esperar y evaluar con calma.</p>
                </div>
            </div>
        </div>
    </section>
    `;
}