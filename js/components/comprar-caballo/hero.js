export function loadComprarCaballoHero() {
    document.querySelector('main').innerHTML += `
    <header class="comprar-hero">
        <div class="hero-background"></div>
        <div class="hero-overlay"></div>
        <div class="container">
            <div class="hero-content">
                <h1>Compra el caballo que necesitas, no el que te enamora en una foto.</h1>
                <p class="sub">Te acompaño desde la primera visita hasta que lo cargas en tu tráiler, sin sustos ni sorpresas ocultas.</p>
                <a href="#pasos" class="btn cta">Quiero un ojo experto</a>
            </div>
        </div>
    </header>
    
    <section class="intro-section">
        <div class="container">
            <div class="intro-content fade-in">
                <div class="intro-grid">
                    <div class="intro-text">
                        <h2>La experiencia marca la diferencia</h2>
                        <p>Con más de 18 años ayudando a propietarios en la compra de sus caballos, he visto todos los errores posibles y he aprendido a evitarlos.</p>
                        <p>Mi trabajo no es solo encontrar un caballo que te guste, sino asegurarme de que sea el compañero adecuado para ti a largo plazo.</p>
                    </div>
                    <div class="intro-image">
                        <img src="assets/images/services/comprar-caballo-asesoramiento.jpg" alt="Jorge asesorando en la compra de un caballo" loading="lazy">
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}