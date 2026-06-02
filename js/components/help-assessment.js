// Help Assessment component
export function loadHelpAssessment() {
    const helpAssessmentSection = document.createElement('section');
    helpAssessmentSection.id = 'help-assessment-section';
    
    helpAssessmentSection.innerHTML = `
    <section class="help-assessment-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>¿Cómo saber si necesitas ayuda con tu caballo?</h2>
                <p>No hace falta que todo vaya mal para pedir ayuda.<br>
                A veces, basta con sentir que <strong>algo podría ir mejor</strong>.</p>
            </div>
            <div class="help-assessment-content fade-in">
                <div class="assessment-checklist">
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Vas a empezar desde cero con tu caballo y quieres hacerlo bien desde el principio.</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Tienes dudas en el manejo, en la monta o en la forma de avanzar.</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Sientes que hay comportamientos que no sabes cómo corregir.</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Tu caballo arrastra miedos, resabios o experiencias negativas.</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Has perdido la ilusión o ya no disfrutas como antes.</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Buscas una forma de montar y convivir con tu caballo que tenga sentido (y resultados).</p>
                    </div>
                    <div class="checklist-item">
                        <div class="check-icon">✔️</div>
                        <p>Estás harto de consejos de feria y vídeos que no solucionan nada.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
    
    // Insert after the services section
    const servicesSection = document.getElementById('services-section');
    if (servicesSection && servicesSection.parentNode) {
        servicesSection.parentNode.insertBefore(helpAssessmentSection, servicesSection.nextSibling);
    } else {
        // Fallback: append to document body if services section doesn't exist
        document.body.appendChild(helpAssessmentSection);
    }
}