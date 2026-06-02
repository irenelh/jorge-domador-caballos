// Email subscription component
export function loadEmailSubscription() {
    const emailSubscriptionSection = document.createElement('section');
    emailSubscriptionSection.id = 'email-subscription-section';
    
    emailSubscriptionSection.innerHTML = `
    <section class="email-subscription-section">
        <div class="container">
            <div class="email-subscription-content fade-in">
                <div class="email-subscription-text">
                    <h2>¿Quieres recibir consejos sobre el mundo del caballo?</h2>
                    <p>Recibe consejos prácticos, técnicas y experiencias reales sobre equitación directamente en tu email.</p>
                </div>
                <div class="email-subscription-form">
                    <form action="#" method="POST" class="subscription-form">
                        <input type="email" name="email" placeholder="Tu email" required>
                        <button type="submit" class="btn-subscription">Suscribirme</button>
                    </form>
                    <p class="subscription-note">Sin spam. Solo contenido de valor. Te puedes dar de baja cuando quieras.</p>
                </div>
            </div>
        </div>
    </section>
    `;
    
    // Insert before the CTA final section
    const ctaFinalSection = document.getElementById('cta-final-section');
    if (ctaFinalSection && ctaFinalSection.parentNode) {
        ctaFinalSection.parentNode.insertBefore(emailSubscriptionSection, ctaFinalSection);
    } else {
        // Fallback: append to document body if CTA final section doesn't exist
        document.body.appendChild(emailSubscriptionSection);
    }
}