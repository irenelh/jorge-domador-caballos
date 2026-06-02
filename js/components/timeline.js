// Timeline component
export function loadTimeline() {
    // Find the main element and add the timeline section
    const mainElement = document.querySelector('main');
    if (mainElement) {
        const timelineHTML = `
        <section class="timeline-section">
            <div class="container">
                <div class="section-header fade-in">
                    <h2>Mi enfoque de trabajo</h2>
                    <p>Una metodología probada en cuatro fases con más de 50 caballos diferentes</p>
                </div>
                <div class="timeline-journey fade-in">
                    <div class="timeline-path"></div>
                    <div class="timeline-steps">
                        <div class="timeline-step active" data-step="1">
                            <div class="step-number">1</div>
                            <div class="step-title">Desensibilizar</div>
                        </div>
                        <div class="timeline-step" data-step="2">
                            <div class="step-number">2</div>
                            <div class="step-title">Comunicar</div>
                        </div>
                        <div class="timeline-step" data-step="3">
                            <div class="step-number">3</div>
                            <div class="step-title">Explorar</div>
                        </div>
                        <div class="timeline-step" data-step="4">
                            <div class="step-number">4</div>
                            <div class="step-title">Actuar</div>
                        </div>
                    </div>
                </div>
                <div class="timeline-content-container fade-in">
                    <div class="timeline-content active" data-content="1">
                        <div class="timeline-content-image">
                            <img src="assets/images/gallery/dar-cuerda-caballo.jpg" alt="Trabajo a la cuerda para desensibilizar al caballo" loading="lazy">
                        </div>
                        <div class="timeline-content-text">
                            <h3>Fase 1: Desensibilizar</h3>
                            <p class="timeline-quote">"Primero quitamos los monstruos"</p>
                            <p>Eliminamos miedos y reacciones exageradas ante estímulos. El caballo aprende a confiar y permanecer tranquilo en situaciones nuevas o potencialmente estresantes.</p>
                            <ul class="timeline-benefits">
                                <li>Reducción de respuestas de huida</li>
                                <li>Mayor confianza en el jinete</li>
                                <li>Base sólida para el aprendizaje</li>
                            </ul>
                        </div>
                    </div>
                    <div class="timeline-content" data-content="2">
                        <div class="timeline-content-image">
                            <img src="assets/images/gallery/domar-caballo-madrid.jpg" alt="Comunicación y entrenamiento del caballo" loading="lazy">
                        </div>
                        <div class="timeline-content-text">
                            <h3>Fase 2: Comunicar</h3>
                            <p class="timeline-quote">"Aprendes su idioma, no al revés"</p>
                            <p>Establecemos un lenguaje común y claro entre jinete y caballo. Desarrollamos señales consistentes que el caballo comprende fácilmente sin estrés.</p>
                            <ul class="timeline-benefits">
                                <li>Comunicación bidireccional</li>
                                <li>Respuestas suaves y voluntarias</li>
                                <li>Menos presión, más comprensión</li>
                            </ul>
                        </div>
                    </div>
                    <div class="timeline-content" data-content="3">
                        <div class="timeline-content-image">
                            <img src="assets/images/gallery/caballo-paseo-madrid.jpg" alt="Jinete y caballo explorando el campo" loading="lazy">
                        </div>
                        <div class="timeline-content-text">
                            <h3>Fase 3: Explorar</h3>
                            <p class="timeline-quote">"Ruta real, sin nudos en el estómago"</p>
                            <p>Aplicamos lo aprendido en el mundo real. El caballo y jinete disfrutan juntos de nuevos entornos con confianza mutua y sin ansiedad.</p>
                            <ul class="timeline-benefits">
                                <li>Acceso a terrenos variados</li>
                                <li>Disfrute sin tensión</li>
                                <li>Verdadera relación de equipo</li>
                            </ul>
                        </div>
                    </div>
                    <div class="timeline-content" data-content="4">
                        <div class="timeline-content-image">
                            <img src="assets/images/gallery/doma-potros.jpg" alt="Jinete disfrutando con su caballo ya preparado" loading="lazy">
                        </div>
                        <div class="timeline-content-text">
                            <h3>Fase 4: Actuar</h3>
                            <p class="timeline-quote">"El caballo está listo, ahora es tu turno"</p>
                            <p>Cuando el caballo ya ha terminado su proceso y está en el punto exacto, es momento de que puedas seguir disfrutando con él, manteniendo y aplicando todo lo aprendido durante las fases anteriores.</p>
                            <ul class="timeline-benefits">
                                <li>Disfrute pleno de la relación</li>
                                <li>Continuidad del progreso conseguido</li>
                                <li>Autonomía para seguir desarrollando el vínculo</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        `;
        
        mainElement.innerHTML += timelineHTML;
    }
    
    // Initialize the interactive timeline
    setTimeout(initTimelineInteraction, 0);
}

function initTimelineInteraction() {
    const timelineSteps = document.querySelectorAll('.timeline-step');
    const timelineContents = document.querySelectorAll('.timeline-content');
    
    timelineSteps.forEach(step => {
        step.addEventListener('click', () => {
            const stepNumber = step.getAttribute('data-step');
            
            // Update active step
            timelineSteps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');
            
            // Show corresponding content
            timelineContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('data-content') === stepNumber) {
                    content.classList.add('active');
                }
            });
        });
    });
}