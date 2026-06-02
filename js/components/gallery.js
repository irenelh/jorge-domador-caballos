// Gallery component
export function loadGallery() {
    const gallerySection = document.getElementById('gallery-section');
    
    gallerySection.innerHTML = `
    <section class=" gallery-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Mi día a día con caballos</h2>
                <p>Momentos reales del día a día trabajando con caballos</p>
            </div>
            <div class="gallery-container fade-in">
                <div class="gallery-item large">
                    <img src="assets/images/heroes/doma-caballos.jpg" alt="Escena pastoral con caballos y arcoíris" loading="lazy" width="800" height="500">
                </div>
                <div class="gallery-item">
                    <img src="assets/images/gallery/dar-cuerda-caballo.jpg" alt="Caballo negro siendo trabajado a la cuerda" loading="lazy" width="400" height="300">
                </div>
                <div class="gallery-item">
                    <img src="assets/images/gallery/persona-con-caballo.jpg" alt="Conexión entre hombre y caballo" loading="lazy" width="400" height="400">
                </div>
                <div class="gallery-item">
                    <img src="assets/images/gallery/vinculo-caballo-humano.jpg" alt="Caballos pastando en el campo" loading="lazy" width="400" height="300">
                </div>
                <div class="gallery-item">
                    <img src="assets/images/gallery/domar-un-potro.jpg" alt="Momento íntimo entre jinete y caballo" loading="lazy" width="400" height="300">
                </div>
                <div class="gallery-item">
                    <img src="assets/images/gallery/caballo-paseo-madrid.jpg" alt="Jinete a caballo por el bosque" loading="lazy" width="400" height="300">
                </div>
            </div>
        </div>
    </section>
    `;
}

