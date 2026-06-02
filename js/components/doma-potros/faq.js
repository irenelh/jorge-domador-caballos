export function loadDomaPotrosFaq() {
    document.querySelector('main').innerHTML += `
    <section id="faq" class="faq-section-doma">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Preguntas frecuentes</h2>
                <p>Respuestas claras y directas a las dudas más comunes</p>
            </div>
            <div class="faq fade-in">
                <details>
                    <summary>¿A qué edad conviene empezar a domar un potro?</summary>
                    <div class="faq-answer">
                        <p>La mayoría de profesionales lo inician entre los 2 y 3 años, cuando ya puede cargar algo de peso, pero sin exigirle trabajo intenso; la osificación completa llega hacia los 5-6 años, así que se adapta el esfuerzo a su desarrollo.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Cuánto dura la doma básica?</summary>
                    <div class="faq-answer">
                        <p>Cada caballo tiene sus tiempos; es el tiempo que suelen necesitar para aceptar silla, frenar, ceder a pierna y caminar relajados.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Qué ocurre en el diagnóstico inicial gratuito?</summary>
                    <div class="faq-answer">
                        <p>Valoro carácter, estado físico y expectativas del dueño. Defino un plan de fases y un calendario flexible: no hay fechas fijas, avanzamos cuando el caballo supere cada paso.</p>
                    </div>
                </details>
                <details>
                    <summary>Errores típicos que ves en potros recién llegados</summary>
                    <div class="faq-answer">
                        <ul class="error-list">
                            <li>Montarlos sin quitar tensiones previas</li>
                            <li>Saltarse el trabajo de equilibrio y ritmo</li>
                            <li>Cambiar de domador cada mes</li>
                            <li>Castigar en lugar de explicar</li>
                        </ul>
                    </div>
                </details>
                <details>
                    <summary>¿Sirve para cualquier raza o temperamento?</summary>
                    <div class="faq-answer">
                        <p>Sí; ajusto ritmo, ayudas y entorno. Yeguas sensibles o enteros testados trabajan con rutinas más cortas y mucha exposición controlada a estímulos.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Qué chequeos de salud necesita el potro?</summary>
                    <div class="faq-answer">
                        <p>Desparasitación, revisión de dentadura y un control veterinario básico antes de llegar; evita que dolor físico se confunda con "mala actitud".</p>
                    </div>
                </details>
                <details>
                    <summary>Tengo un potro con vicios (se encabrita, muerde). ¿Lo aceptas?</summary>
                    <div class="faq-answer">
                        <p>Sí, pero requiere una fase extra de reeducación; acordamos un tiempo y coste aparte tras ver el caso.</p>
                    </div>
                </details>
            </div>
            <div class="faq-nota fade-in">
                <p><strong>Consejo final:</strong> no preguntes sólo "¿cuánto tardas?"; pregunta "¿qué debo practicar yo mientras tanto?". Esa es la diferencia entre un potro domado y un caballo que vuelve a casa para re-aprender dentro de seis meses.</p>
            </div>
        </div>
    </section>
    `;
}