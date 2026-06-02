export function loadClasesEquitacionModalidades() {
    document.querySelector('main').innerHTML += `
    <section id="modalidades" class="modalidades-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Elige tu modalidad ideal</h2>
                <p>Formatos adaptados a tus necesidades y circunstancias</p>
            </div>
            <div class="modalidades-container fade-in">
                <div class="modalidad-card presencial">
                    <div class="modalidad-icon">
                        <i data-lucide="map-pin"></i>
                    </div>
                    <h3>Clases presenciales</h3>
                    <div class="modalidad-content">
                        <p>Sesiones personalizadas en mis instalaciones donde trabajaremos directamente contigo y tu caballo.</p>
                        <ul class="modalidad-features">
                            <li>Evaluación directa de la comunicación jinete-caballo</li>
                            <li>Correcciones en tiempo real de postura y ayudas</li>
                            <li>Ejercicios específicos según tu nivel y necesidades</li>
                            <li>Disponible en sesiones individuales o packs mensuales</li>
                        </ul>
                        <p class="modalidad-nota">Ideal para: Jinetes que buscan progreso rápido con feedback inmediato.</p>
                    </div>
                </div>
                
                <div class="modalidad-card online">
                    <div class="modalidad-icon">
                        <i data-lucide="wifi"></i>
                    </div>
                    <h3>Clases online</h3>
                    <div class="modalidad-content">
                        <p>Sesiones de videollamada programadas con análisis de vídeos y plan personalizado.</p>
                        <ul class="modalidad-features">
                            <li>Análisis detallado de vídeos que me envías</li>
                            <li>Videollamadas para resolver dudas y explicar ejercicios</li>
                            <li>Programa de trabajo semanal adaptado a tu situación</li>
                            <li>Acceso a biblioteca de recursos digitales exclusivos</li>
                        </ul>
                        <p class="modalidad-nota">Ideal para: Jinetes que viven lejos o prefieren flexibilidad horaria.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

