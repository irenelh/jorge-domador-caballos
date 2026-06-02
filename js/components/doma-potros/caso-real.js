export function loadCasoReal() {
    document.querySelector('main').innerHTML += `
    <section id="caso-real" class="caso-real-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Un proceso real, sin atajos</h2>
                <p>Resultados auténticos que puedes replicar</p>
            </div>
            <div class="caso-video-container fade-in">
                <div class="youtube-video-wrapper">
                    <iframe 
                        src="https://www.youtube-nocookie.com/embed/3m8a9xfIBlQ?rel=0&modestbranding=1" 
                        title="Proceso real de doma - Sin atajos"
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        </div>
    </section>
    `;
}