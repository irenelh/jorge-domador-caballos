export function loadVideoShowcase() {
    document.querySelector('main').innerHTML += `
    <section id="video-showcase" class="video-showcase-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>El proceso en acción</h2>
                <p>Mira cómo aplicamos estos principios en casos reales</p>
            </div>
            <div class="video-container fade-in">
                <iframe 
                    src="https://www.youtube-nocookie.com/embed/LuXcfLEAyLg?rel=0&modestbranding=1" 
                    title="Proceso de doma de potros"
                    frameborder="0" 
                    allowfullscreen>
                </iframe>
            </div>
        </div>
    </section>
    `;
}