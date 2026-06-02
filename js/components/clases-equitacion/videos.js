export function loadClasesEquitacionVideos() {
    document.querySelector('main').innerHTML += `
    <section id="videos" class="videos-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Aprende con ejemplos reales</h2>
                <p>Videos de clases que muestran técnicas y ejercicios prácticos</p>
            </div>
            <div class="videos-container fade-in">
                <div class="video-vertical-item">
                    <video controls poster="avatar1.png" preload="none">
                        <source src="assets/videos/testimonials/testimonial-1.mp4" type="video/mp4">
                    </video>
                    <div class="video-caption">
                        <h3>Ejercicios de equilibrio</h3>
                        <p>Mejora la postura y el asiento para una comunicación más efectiva</p>
                    </div>
                </div>
                <div class="video-vertical-item">
                    <video controls poster="avatar2.png" preload="none">
                        <source src="assets/videos/testimonials/testimonial-2.mp4" type="video/mp4">
                    </video>
                    <div class="video-caption">
                        <h3>Trabajo de riendas</h3>
                        <p>Aprende a dar señales más sutiles y precisas con las manos</p>
                    </div>
                </div>
                <div class="video-vertical-item">
                    <video controls poster="avatar3.png" preload="none">
                        <source src="assets/videos/testimonials/testimonial-3.mp4" type="video/mp4">
                    </video>
                    <div class="video-caption">
                        <h3>Técnicas de desensibilización</h3>
                        <p>Cómo ayudar a tu caballo a superar miedos comunes</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

