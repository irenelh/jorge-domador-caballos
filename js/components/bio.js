// Bio component
export function loadBio() {
    const bioSection = document.createElement('section');
    bioSection.id = 'bio-section';
    
    bioSection.innerHTML = `
    <section class="bio-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Sobre mí</h2>
                <p>Toda una vida con caballos.<br>Y el compromiso de que los tuyos no repitan mis errores.</p>
            </div>
            <div class="bio-content">
                <div class="bio-text fade-in">
                    <p>Mi nombre es Jorge Sánchez. He pasado toda mi vida rodeado de caballos.</p>
                    
                    <p>En mis primeros años cometí errores que hoy no puedo deshacer. Caballos que, sin saberlo, no recibieron lo que realmente necesitaban.</p>
                    
                    <p>Esos errores son mi mayor aprendizaje. Y también mi compromiso: que cada caballo que llega a mis manos ahora tenga un proceso limpio, respetuoso y claro.</p>
                    
                    <p>Mi objetivo es ayudarte a ti y a tu caballo a tener una relación sana, segura y funcional, evitando problemas que pueden costar tiempo, confianza… y bienestar.</p>
                    
                    <p>Porque no se trata de atajos ni de modas: se trata de método, respeto y trabajo bien hecho.</p>
                </div>
                <div class="bio-video fade-in">
                    <video autoplay muted loop playsinline preload="metadata">
                        <source src="assets/videos/content/domar-caballos-madrid.mp4" type="video/mp4">
                    </video>
                </div>
            </div>
        </div>
    </section>
    `;
    
    // Insert before the FAQ section
    const faqSection = document.getElementById('faq-section');
    if (faqSection && faqSection.parentNode) {
        faqSection.parentNode.insertBefore(bioSection, faqSection);
    } else {
        // Fallback: append to document body if FAQ section doesn't exist
        document.body.appendChild(bioSection);
    }
}