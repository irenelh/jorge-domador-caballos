export function loadComprarCaballoTarifa() {
    document.querySelector('main').innerHTML += `
    <section id="tarifa" class="tarifa-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Tarifa</h2>
                <p>Inversión transparente sin sorpresas</p>
            </div>
            <div class="tarifa-card fade-in">
                <div class="precio">
                    <strong>Honorarios fijos: 1.000 € + desplazamientos</strong>
                    <span>No cobro comisión del vendedor; mi lealtad es contigo</span>
                </div>
                <a href="https://wa.me/34XXXXXXXXX" class="btn cta tarifa-btn">Reserva tu consulta</a>
            </div>
        </div>
    </section>
    `;
}

