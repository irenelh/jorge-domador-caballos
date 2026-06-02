export function loadDomaPotrosHero() {
    document.querySelector('main').innerHTML += `
    <header class="doma-hero">
        <div class="hero-background"></div>
        <div class="hero-overlay"></div>
        <div class="container">
            <div class="hero-content">
                <h1>Servicio de Doma de Potros Profesional</h1>
                <p class="sub">Transformamos potros sin experiencia en caballos confiables y equilibrados mediante una metodología probada paso a paso.</p>
                <a href="#diagnostico" class="btn cta">Solicitar plaza ahora</a>
            </div>
        </div>
    </header>
    
    <section class="intro-section">
        <div class="container">
            <div class="intro-content fade-in">
                <div class="intro-text">
                    <h2>Tu potro merece el mejor comienzo</h2>
                    <div class="intro-description">
                        <p>La doma de un potro es el fundamento de su comportamiento futuro. Durante más de 18 años he perfeccionado un método que respeta el ritmo natural de aprendizaje equino, evitando las prisas y la intimidación que generan problemas a largo plazo.</p>
                        <p class="highlight">Trabajo con un número limitado de caballos para garantizar atención personalizada. Mi objetivo es devolverte un compañero equilibrado, confiado y que entienda claramente lo que le pides.</p>
                    </div>
                </div>
            </div>
            
            <div class="intro-features-section fade-in">
                <div class="intro-features">
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="shield"></i>
                        </div>
                        <p>Método respetuoso que evita traumas y construye confianza</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="clock"></i>
                        </div>
                        <p>Tiempo adecuado para cada fase de aprendizaje natural</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="graduation-cap"></i>
                        </div>
                        <p>Te enseño a mantener y desarrollar lo aprendido</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}