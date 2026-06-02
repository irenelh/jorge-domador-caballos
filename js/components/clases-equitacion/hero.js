export function loadClasesEquitacionHero() {
    document.querySelector('main').innerHTML += `
    <header class="clases-hero">
        <div class="hero-background"></div>
        <div class="hero-overlay"></div>
        <div class="container">
            <div class="hero-content">
                <h1>Clases personalizadas para mejorar tu técnica y conexión con tu caballo</h1>
                <p class="sub">Aprende a tu ritmo con sesiones adaptadas a tus objetivos, tanto presenciales como online</p>
                <a href="#modalidades" class="btn cta">Descubrir modalidades</a>
            </div>
        </div>
    </header>
    
    <section class="intro-section">
        <div class="container">
            <div class="intro-content fade-in">
                <h2>Equitación centrada en la comunicación</h2>
                <p>Las clases de equitación tradicionales suelen centrarse solo en la posición del jinete, olvidando lo más importante: la comunicación efectiva con tu caballo.</p>
                <p>Mi enfoque es diferente. Te enseño a entender las señales de tu caballo, a transmitir tus intenciones con claridad y a desarrollar una complicidad que va más allá de la técnica.</p>
                <div class="intro-features">
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="target"></i>
                        </div>
                        <p>Plan personalizado según tu nivel y objetivos específicos</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="activity"></i>
                        </div>
                        <p>Combinación de técnica, psicología equina y biomecánica</p>
                    </div>
                    <div class="intro-feature">
                        <div class="feature-icon">
                            <i data-lucide="heart-handshake"></i>
                        </div>
                        <p>Enfoque en la relación y comunicación entre jinete y caballo</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

