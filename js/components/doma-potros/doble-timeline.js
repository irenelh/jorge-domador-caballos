export function loadDobleTimeline() {
    document.querySelector('main').innerHTML += `
    <section id="doble-timeline" class="doble-timeline-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Avanzamos juntos, tú y tu potro</h2>
                <p>Un progreso sincronizado donde ambos crecéis en paralelo</p>
            </div>
            <div class="timeline-container fade-in">
                <!-- Timeline Superior - Potro (now first) -->
                <div class="timeline potro-timeline">
                    <h3 class="timeline-title">Progreso del potro</h3>
                    <div class="timeline-track">
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">1</div>
                            <div class="checkpoint-content">
                                <h4>Confianza básica</h4>
                                <p>Aceptación del manejo humano</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">2</div>
                            <div class="checkpoint-content">
                                <h4>Desensibilización</h4>
                                <p>Calma ante nuevos estímulos</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">3</div>
                            <div class="checkpoint-content">
                                <h4>Respuesta a ayudas</h4>
                                <p>Comprensión de tus indicaciones</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">4</div>
                            <div class="checkpoint-content">
                                <h4>Movimiento equilibrado</h4>
                                <p>Ritmo y flexibilidad controlados</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Conector Visual -->
                <div class="timeline-connector">
                    <div class="connector-line"></div>
                    <div class="connector-dot"></div>
                    <div class="connector-line"></div>
                    <div class="connector-dot"></div>
                    <div class="connector-line"></div>
                    <div class="connector-dot"></div>
                    <div class="connector-line"></div>
                </div>
                
                <!-- Timeline Inferior - Jinete (now second) -->
                <div class="timeline jinete-timeline">
                    <h3 class="timeline-title">Tu progreso</h3>
                    <div class="timeline-track">
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">1</div>
                            <div class="checkpoint-content">
                                <h4>Bases teóricas</h4>
                                <p>Comprensión del comportamiento equino</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">2</div>
                            <div class="checkpoint-content">
                                <h4>Control corporal</h4>
                                <p>Desarrollo de tu equilibrio y postura</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">3</div>
                            <div class="checkpoint-content">
                                <h4>Comunicación clara</h4>
                                <p>Precisión en tus ayudas y señales</p>
                            </div>
                        </div>
                        <div class="timeline-checkpoint">
                            <div class="checkpoint-marker">4</div>
                            <div class="checkpoint-content">
                                <h4>Liderazgo sereno</h4>
                                <p>Capacidad de guiar sin tensión</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}