// Hero component
export function loadHero() {
    const heroSection = document.getElementById('hero-section');
    
    heroSection.innerHTML = `
    <section class="hero">
        <video class="hero-background" autoplay muted loop playsinline poster="assets/images/heroes/poster.webp" preload="none">
            <source src="assets/videos/hero/video-caballo-jorge-campo.mp4" type="video/mp4">
        </video>
        <div class="hero-content">
            <div class="hero-text">
                <h1>Domador de caballos profesional | Jorge Sánchez</h1>
                <p class="sub">Una vida con caballos, muchos aprendizajes y un objetivo claro: ayudarte a construir un binomio equilibrado, con método, respeto y resultados reales.</p>
                <a href="mailto:jorgeesanchezji@gmail.com" class="btn cta">Quiero hablar contigo</a>
            </div>
        </div>
    </section>
    `;
}