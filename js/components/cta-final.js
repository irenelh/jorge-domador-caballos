// CTA final component
export function loadCtaFinal() {
    const ctaFinalSection = document.getElementById('cta-final-section');
    
    ctaFinalSection.innerHTML = `
    <section class="cta-final-section">
        <div class="container">
            <div class="cta-final-content fade-in">
                <div class="cta-final-text">
                    <h2>¿Listo para transformar tu relación con tu caballo?</h2>
                    <p class="cta-subtitle">Si has llegado hasta aquí es porque sabes que tu situación puede mejorar.</p>
                    <p class="cta-description">No te prometo milagros, pero sí trabajo serio, experiencia y resultados reales que transformarán la forma en que te relacionas con tu caballo.</p>
                    
                    <div class="cta-benefits">
                        <div class="cta-benefit">
                            <div class="benefit-check">✓</div>
                            <span>Evaluación personalizada de tu caso</span>
                        </div>
                        <div class="cta-benefit">
                            <div class="benefit-check">✓</div>
                            <span>Orientación clara y sin rodeos</span>
                        </div>
                        <div class="cta-benefit">
                            <div class="benefit-check">✓</div>
                            <span>Plan de acción específico</span>
                        </div>
                    </div>
                </div>
                
                <div class="cta-action">
                    <a href="mailto:jorgeesanchezji@gmail.com" class="btn-cta-final">
                        <span class="btn-text">Quiero saber si puedes ayudarme</span>
                        <span class="btn-subtext">Consulta sin compromiso</span>
                    </a>
                    <p class="cta-note">Respuesta en menos de 24 horas</p>
                </div>
            </div>
        </div>
    </section>
    `;
}