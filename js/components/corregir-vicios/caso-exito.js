export function loadCorregirViciosCasoExito() {
    document.querySelector('main').innerHTML += `
    <section id="caso-exito" class="caso-exito-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Historia de transformación</h2>
                <p>De problema "imposible" a compañero confiable</p>
            </div>
            <div class="caso-video-container fade-in">
                <div class="caso-video-wrapper">
                    <iframe 
                        src="https://www.youtube-nocookie.com/embed/T1eysmdR48I?rel=0&modestbranding=1" 
                        title="Historia de transformación"
                        frameborder="0" 
                        allowfullscreen>
                    </iframe>
                    <div class="video-quote">
                        <p>"Estuve a punto de venderlo por miedo. Ahora es mi mejor caballo"</p>
                        <span>Carlos & Lucero — de negarse a ser montado a salir al campo</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}