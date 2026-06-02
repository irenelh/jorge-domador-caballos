export function loadCorregirViciosFaq() {
    document.querySelector('main').innerHTML += `
    <section id="faq" class="faq-section-vicios">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Preguntas frecuentes</h2>
                <p>Respuestas a las dudas más comunes</p>
            </div>
            <div class="faq fade-in">
                <details>
                    <summary>¿Qué vicios puedes corregir?</summary>
                    <div class="faq-answer">
                        <p>Desde problemas al montar (huidas, encabritamientos, coces) hasta vicios de manejo (no dejarse tocar, morder, resistencia a la cabezada o transporte).</p>
                    </div>
                </details>
                <details>
                    <summary>¿Cuánto tiempo se necesita para corregir un vicio?</summary>
                    <div class="faq-answer">
                        <p>Depende de la severidad y tiempo que lleve instaurado. Casos moderados: 2-3 meses. Casos severos o crónicos: 4-6 meses mínimo.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Dónde se realiza la reeducación?</summary>
                    <div class="faq-answer">
                        <p>Preferiblemente en mis instalaciones para proporcionar un ambiente controlado, aunque en ciertos casos puedo trabajar en tu establo.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Incluye valoración veterinaria?</summary>
                    <div class="faq-answer">
                        <p>No, pero colaboro con veterinarios especializados y te aconsejaré qué evaluaciones pueden ser necesarias antes de empezar.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Y si el problema vuelve después?</summary>
                    <div class="faq-answer">
                        <p>Con la formación al propietario, esto es raro. En caso de recaída, ofrezco sesiones de refuerzo a tarifa reducida.</p>
                    </div>
                </details>
            </div>
            <div class="faq-nota fade-in">
                <p><strong>Importante:</strong> No todos los caballos son candidatos para rehabilitación. Casos con agresividad extrema o problemas médicos graves requieren una evaluación específica antes de aceptarlos.</p>
            </div>
        </div>
    </section>
    `;
}

