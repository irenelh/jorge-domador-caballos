export function loadCorregirViciosQueIncluye() {
    document.querySelector('main').innerHTML += `
    <section id="que-incluye" class="incluye-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Qué incluye el programa</h2>
                <p>Un enfoque integral para transformar comportamientos problemáticos</p>
            </div>
            <div class="incluye-card fade-in">
                <ul class="incluye-lista">
                    <li>Evaluación inicial completa del caballo y su entorno</li>
                    <li>Plan personalizado según tipo y severidad del vicio</li>
                    <li>Reeducación sistemática con métodos respetuosos</li>
                    <li>Seguimiento semanal con informes de progreso</li>
                    <li>Sesiones de formación para el propietario</li>
                    <li>Soporte post-programa de 30 días por WhatsApp</li>
                </ul>
            </div>
        </div>
    </section>
    `;
}

