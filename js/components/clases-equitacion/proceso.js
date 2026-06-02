export function loadClasesEquitacionProceso() {
    document.querySelector('main').innerHTML += `
    <section id="proceso" class="proceso-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Cómo funcionan las clases</h2>
                <p>Un proceso estructurado para maximizar tu aprendizaje</p>
            </div>
            <div class="proceso-pasos fade-in">
                <div class="paso-item">
                    <div class="paso-numero">1</div>
                    <div class="paso-content">
                        <h3>Evaluación inicial</h3>
                        <p>Analizamos tu nivel actual, necesidades específicas y objetivos a corto y largo plazo para crear un plan personalizado.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">2</div>
                    <div class="paso-content">
                        <h3>Plan personalizado</h3>
                        <p>Diseño un programa específico con ejercicios adaptados a tu binomio, con progresión estructurada en dificultad.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">3</div>
                    <div class="paso-content">
                        <h3>Sesiones de trabajo</h3>
                        <p>Implementamos el plan a través de clases regulares (presenciales u online) con feedback constante y ajustes según sea necesario.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">4</div>
                    <div class="paso-content">
                        <h3>Seguimiento y revisión</h3>
                        <p>Evaluación periódica de progresos, celebración de logros y adaptación del plan según la evolución.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

