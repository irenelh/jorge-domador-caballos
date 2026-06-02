export function loadCorregirViciosMetodologia() {
    document.querySelector('main').innerHTML += `
    <section id="metodologia" class="metodologia-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Mi enfoque para corregir vicios</h2>
                <p>Un método basado en comprensión, no en sumisión</p>
            </div>
            <div class="metodologia-pasos fade-in">
                <div class="paso-item">
                    <div class="paso-numero">1</div>
                    <div class="paso-content">
                        <h3>Evaluación completa</h3>
                        <p>Analizo el historial, comportamiento y entorno del caballo para identificar posibles causas físicas o psicológicas de los vicios.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">2</div>
                    <div class="paso-content">
                        <h3>Desensibilización sistemática</h3>
                        <p>Exposición gradual a los estímulos que provocan el vicio, creando nuevas asociaciones positivas y reduciendo la reactividad.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">3</div>
                    <div class="paso-content">
                        <h3>Construcción de confianza</h3>
                        <p>Establecimiento de un nuevo vínculo basado en el respeto mutuo y la claridad en la comunicación.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">4</div>
                    <div class="paso-content">
                        <h3>Refuerzo de comportamientos alternativos</h3>
                        <p>Enseñanza y refuerzo de respuestas alternativas apropiadas para reemplazar el comportamiento problemático.</p>
                    </div>
                    <div class="paso-video">
                        <video autoplay muted loop playsinline preload="none">
                            <source src="assets/images/services/vicios.gif" type="video/mp4">
                        </video>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">5</div>
                    <div class="paso-content">
                        <h3>Formación del propietario</h3>
                        <p>Transferencia de conocimientos y técnicas para que puedas mantener y desarrollar los avances logrados.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}