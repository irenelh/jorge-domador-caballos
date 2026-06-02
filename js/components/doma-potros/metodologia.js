export function loadMetodologia() {
    document.querySelector('main').innerHTML += `
    <section id="metodologia" class="metodologia-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Etapas esenciales de la doma</h2>
                <p>Una metodología completa y profesional para formar potros equilibrados</p>
            </div>
            <div class="metodologia-pasos fade-in">
                <div class="paso-item">
                    <div class="paso-numero">1</div>
                    <div class="paso-content">
                        <h3>Conocimientos básicos del caballo</h3>
                        <p>Entender su naturaleza, instintos y necesidades fundamentales para una comunicación efectiva.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">2</div>
                    <div class="paso-content">
                        <h3>Cómo "funciona" un caballo</h3>
                        <p>Instintos, biomecánica y patrones de comportamiento que determinan sus reacciones y aprendizaje.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">3</div>
                    <div class="paso-content">
                        <h3>Habilidades del jinete</h3>
                        <p>Desarrollo de equilibrio, asiento correcto y templanza emocional para liderar con claridad.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">4</div>
                    <div class="paso-content">
                        <h3>Preparar al potro</h3>
                        <p>Trabajo pie a tierra, construcción de confianza y establecimiento de límites claros.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">5</div>
                    <div class="paso-content">
                        <h3>Estudiar su carácter y crear vínculo</h3>
                        <p>Adaptación de la enseñanza a su personalidad y fortalecimiento de la conexión emocional.</p>
                    </div>
                    <div class="paso-video">
                        <video autoplay muted loop playsinline preload="none">
                            <source src="assets/videos/content/clip-1.mp4" type="video/mp4">
                        </video>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">6</div>
                    <div class="paso-content">
                        <h3>Enseñarle a moverse con sentido</h3>
                        <p>Desarrollo progresivo de equilibrio, ritmo y respuesta a las ayudas, sin saltarse ninguna etapa.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">7</div>
                    <div class="paso-content">
                        <h3>Actuar</h3>
                        <p>Cuando el caballo ya está a punto, es fundamental que el dueño también esté preparado para mantener y continuar desarrollando todo el progreso conseguido, asumiendo su responsabilidad en la continuidad del trabajo.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}