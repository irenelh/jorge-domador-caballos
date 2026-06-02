export function loadCorregirViciosCausas() {
    document.querySelector('main').innerHTML += `
    <section id="causas" class="causas-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Por qué aparecen los vicios</h2>
                <p>Identificamos la causa real para aplicar la solución correcta</p>
            </div>
            <div class="causas-cards fade-in">
                <div class="causa-card">
                    <div class="causa-icon">
                        <i data-lucide="skull"></i>
                    </div>
                    <h3>Trauma previo</h3>
                    <p>Experiencias negativas con personas o situaciones que han quedado grabadas en su memoria emocional.</p>
                </div>
                <div class="causa-card">
                    <div class="causa-icon">
                        <i data-lucide="book-x"></i>
                    </div>
                    <h3>Entrenamiento incorrecto</h3>
                    <p>Técnicas agresivas o incoherentes que han creado confusión o mecanismos de defensa en el caballo.</p>
                </div>
                <div class="causa-card">
                    <div class="causa-icon">
                        <i data-lucide="bone"></i>
                    </div>
                    <h3>Dolor físico</h3>
                    <p>Problemas dentales, articulares o musculares que causan reacciones defensivas al ser montados o manejados.</p>
                </div>
                <div class="causa-card">
                    <div class="causa-icon">
                        <i data-lucide="brain-circuit"></i>
                    </div>
                    <h3>Refuerzo inadvertido</h3>
                    <p>Comportamientos que han sido reforzados sin intención al ceder ante ellos repetidamente.</p>
                </div>
            </div>
        </div>
    </section>
    `;
}