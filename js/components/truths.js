// Beneficios reales component (formerly truths)
export function loadBeneficiosReales() {
    const beneficiosSection = document.getElementById('truths-section');
    
    beneficiosSection.innerHTML = `
    <section class="benefits">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Esto es lo que puedes conseguir conmigo</h2>
                <p>Resultados reales que transformarán tu experiencia ecuestre</p>
            </div>
            <div class="benefits-content fade-in">
                <div class="benefits-video">
                    <div class="video-container">
                        <img src="assets/images/content/como-domar-caballo-madrid.jpg" alt="Jorge trabajando con caballos" loading="lazy">
                    </div>
                </div>
                <div class="benefits-cards">
                    <div class="benefit-card">
                        <div class="benefit-icon">✓</div>
                        <div class="benefit-text">
                            <h3>Entender a tu caballo y anticiparte</h3>
                            <p>Desarrollarás la capacidad de leer las señales de tu caballo, comprender sus necesidades y establecer una comunicación clara y efectiva.</p>
                        </div>
                    </div>
                    
                    <div class="benefit-card">
                        <div class="benefit-icon">✓</div>
                        <div class="benefit-text">
                            <h3>Montar con confianza y tranquilidad</h3>
                            <p>Volverás a sentir la pasión por la equitación, montando con confianza y disfrutando cada momento con tu caballo.</p>
                        </div>
                    </div>
                    
                    <div class="benefit-card">
                        <div class="benefit-icon">✓</div>
                        <div class="benefit-text">
                            <h3>Superar los desafíos con soluciones efectivas</h3>
                            <p>Abordaremos los desafíos específicos de tu caballo con técnicas probadas y efectivas, sin trucos ni métodos superficiales.</p>
                        </div>
                    </div>
                    
                    <div class="benefit-card">
                        <div class="benefit-icon">✓</div>
                        <div class="benefit-text">
                            <h3>Disfrutar nuevamente del día a día con tu caballo</h3>
                            <p>Desarrollarás la confianza y las habilidades necesarias para montar de forma segura, reduciendo riesgos y aumentando tu tranquilidad.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="benefits-cta fade-in">
                <a href="mailto:jorgeesanchezji@gmail.com" class="btn cta">Quiero saber si puedes ayudarme</a>
            </div>
        </div>
    </section>
    `;
}

// Update the export name for consistency
export { loadBeneficiosReales as loadTruths };