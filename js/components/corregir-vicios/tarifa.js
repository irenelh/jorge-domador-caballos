export function loadCorregirViciosTarifa() {
    document.querySelector('main').innerHTML += `
    <section id="tarifa" class="tarifa-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Inversión en bienestar</h2>
                <p>Programas adaptados a la severidad del problema</p>
            </div>
            <div class="tarifa-card fade-in">
                <div class="precio">
                    <strong>Presupuesto personalizado</strong>
                    <span>El tiempo y coste varían según la complejidad y gravedad de cada caso</span>
                </div>
                <div class="evaluacion-inicial">
                    <h3>Evaluación inicial sin compromiso</h3>
                    <p>En nuestra primera reunión analizaremos el caso específico de tu caballo y determinaremos si podemos ayudarlo y qué enfoque será el más adecuado.</p>
                </div>
                <a href="https://wa.me/34XXXXXXXXX" class="btn cta tarifa-btn">Solicitar valoración</a>
            </div>
        </div>
    </section>
    `;
}

