export function loadTuPlanAMedida() {
    document.querySelector('main').innerHTML += `
    <section id="tu-plan-a-medida" class="tu-plan-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Tu plan a medida</h2>
                <p>Adaptado a tus objetivos específicos, no a mis preferencias</p>
            </div>
            <div class="planes-cards fade-in">
                <div class="plan-card">
                    <div class="plan-icon">
                        <i data-lucide="user"></i>
                    </div>
                    <h3>Propietario primerizo</h3>
                    <p>Desarrollo de un potro cooperativo que te dé confianza mientras aprendes, reduciendo la frustración y aumentando la seguridad.</p>
                </div>
                <div class="plan-card">
                    <div class="plan-icon">
                        <i data-lucide="compass"></i>
                    </div>
                    <h3>Jinete recreativo</h3>
                    <p>Enfoque en la obediencia fina y la versatilidad para disfrutar plenamente de paseos y actividades variadas sin preocupaciones.</p>
                </div>
                <div class="plan-card">
                    <div class="plan-icon">
                        <i data-lucide="users"></i>
                    </div>
                    <h3>Entorno familiar</h3>
                    <p>Prioridad en la seguridad total, creando un caballo confiable que pueda ser manejado por diferentes miembros de la familia con tranquilidad.</p>
                </div>
            </div>
            <div class="plan-nota fade-in">
                <p>Ajusto ritmo y ejercicios a tu objetivo, no al mío. Cada potro y cada jinete necesitan su propio camino.</p>
            </div>
        </div>
    </section>
    `;
}

