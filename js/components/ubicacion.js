// Ubicación component
export function loadUbicacion() {
    const ubicacionSection = document.createElement('section');
    ubicacionSection.id = 'ubicacion-section';
    
    ubicacionSection.innerHTML = `
    <section class="ubicacion-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>¿Dónde estoy y cómo trabajo?</h2>
            </div>
            <div class="ubicacion-content">
                <div class="ubicacion-grid">
                    <div class="ubicacion-info fade-in">
                        <p class="ubicacion-intro">Estoy ubicado en <strong>Segovia</strong>, pero colaboro con jinetes y caballos de distintas zonas.</p>
                        <p>Lo importante no es tanto dónde estás, sino cómo puedo ayudarte.</p>
                        <p>Si tu caballo necesita intervención, formación o asesoramiento, estas son las formas en las que podemos trabajar juntos:</p>
                        
                        <div class="ubicacion-opciones">
                            <div class="opcion-item">
                                <div class="opcion-icon">✔️</div>
                                <p>Puedes traerlo a mi finca</p>
                            </div>
                            <div class="opcion-item">
                                <div class="opcion-icon">✔️</div>
                                <p>Puedo desplazarme si es necesario</p>
                            </div>
                            <div class="opcion-item">
                                <div class="opcion-icon">✔️</div>
                                <p>También ofrezco sesiones online personalizadas, con seguimiento real y adaptado</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="ubicacion-zonas fade-in">
                        <h3>Zonas habituales de trabajo:</h3>
                        <div class="zonas-lista">
                            <div class="zona-item">
                                <div class="zona-icon">👉</div>
                                <span>Segovia (base)</span>
                            </div>
                            <div class="zona-item">
                                <div class="zona-icon">👉</div>
                                <span>Madrid</span>
                            </div>
                            <div class="zona-item">
                                <div class="zona-icon">👉</div>
                                <span>Ávila</span>
                            </div>
                            <div class="zona-item">
                                <div class="zona-icon">👉</div>
                                <span>Salamanca</span>
                            </div>
                        </div>
                        <p class="zona-nota">¿Estás en otra zona? Escríbeme y valoramos si puedo ayudarte igualmente.</p>
                    </div>
                </div>
                
                <div class="ubicacion-cta fade-in">
                    <a href="https://wa.me/34XXXXXXXXX" class="btn cta">¿De otra zona? Pregúntame sin compromiso</a>
                </div>
            </div>
        </div>
    </section>
    `;
    
    // Insert before the FAQ section
    const faqSection = document.getElementById('faq-section');
    if (faqSection && faqSection.parentNode) {
        faqSection.parentNode.insertBefore(ubicacionSection, faqSection);
    } else {
        // Fallback: append to document body if FAQ section doesn't exist
        document.body.appendChild(ubicacionSection);
    }
}