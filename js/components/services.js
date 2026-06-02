// Services component
export function loadServices() {
    const servicesSection = document.getElementById('services-section');
    
    servicesSection.innerHTML = `
    <section class="services-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Servicios para mejorar la relación con tu caballo</h2>
                <p>Porque montar bien no es un lujo, es lo mínimo que merecéis.</p>
            </div>
            <div class="services-grid fade-in">
                <div class="service-card">
                    <div class="service-icon">🐴</div>
                    <div class="service-content">
                        <h3>Doma de caballos difíciles</h3>
                        <p>Soluciono problemas reales con caballos que arrastran miedo, frustración o malas experiencias.</p>
                        <a href="/doma-de-potros/" class="service-link">Más información</a>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">⚡</div>
                    <div class="service-content">
                        <h3>Corrección de vicios y resabios</h3>
                        <p>Reeducación especializada para caballos con problemas de comportamiento o traumas previos.</p>
                        <a href="/corregir-vicios/" class="service-link">Más información</a>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🤝</div>
                    <div class="service-content">
                        <h3>Asesoramiento en compra de caballos</h3>
                        <p>Te acompaño desde la primera visita hasta que cargas tu caballo en el tráiler, sin sustos ni sorpresas.</p>
                        <a href="/asesoramiento/" class="service-link">Más información</a>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">💻</div>
                    <div class="service-content">
                        <h3>Clases de equitación online</h3>
                        <p>Formación personalizada desde casa con seguimiento directo y plan adaptado a tu nivel.</p>
                        <a href="/clases-equitacion/" class="service-link">Más información</a>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🎯</div>
                    <div class="service-content">
                        <h3>Consultoría 1:1 personalizada</h3>
                        <p>Resolución de problemas específicos con atención directa y plan de acción inmediato.</p>
                        <a href="mailto:jorgeesanchezji@gmail.com" class="service-link">Más información</a>
                    </div>
                </div>
            </div>
            <div class="services-cta fade-in">
                <p class="cta-question">¿No sabes por dónde empezar?</p>
                <p class="cta-text">Cuéntame tu caso y te oriento sin compromiso.</p>
                <a href="mailto:jorgeesanchezji@gmail.com" class="btn cta">Quiero hablar contigo</a>
            </div>
        </div>
    </section>
    `;
}