export function loadCorregirViciosHero() {
    document.querySelector('main').innerHTML += `
    <header class="corregir-hero">
        <div class="hero-background"></div>
        <div class="hero-overlay"></div>
        <div class="container">
            <div class="hero-content">
                <h1>Transforma los vicios de tu caballo en comportamientos cooperativos</h1>
                <p class="sub">Metodología especializada para caballos que se niegan a ser montados, huyen, patean, muerden o no aceptan ser manejados</p>
                <a href="#metodologia" class="btn cta">Descubre cómo lo hacemos</a>
            </div>
        </div>
    </header>
    
    <section class="intro-section">
        <div class="container">
            <div class="intro-content fade-in">
                <h2>Cada vicio tiene una razón de ser</h2>
                <p>Los comportamientos problemáticos no aparecen de la nada. Son respuestas a experiencias negativas, dolor, miedo o métodos inadecuados de entrenamiento previo.</p>
                <p>Mi enfoque no consiste en reprimir el síntoma sino en identificar y resolver la causa real del problema, creando un caballo que elige cooperar en lugar de uno que obedece por miedo.</p>
                <div class="intro-features">
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="brain"></i>
                        </div>
                        <p>Reeducación basada en neurociencia equina y aprendizaje positivo</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="heart-pulse"></i>
                        </div>
                        <p>Evaluación completa para descartar causas físicas o de dolor</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="check-circle"></i>
                        </div>
                        <p>Transformación duradera con herramientas para el propietario</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

