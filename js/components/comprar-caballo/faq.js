export function loadComprarCaballoFaq() {
    document.querySelector('main').innerHTML += `
    <section id="faq" class="faq-section-comprar">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Preguntas frecuentes</h2>
                <p>Respuestas a las dudas más comunes</p>
            </div>
            <div class="faq fade-in">
                <details>
                    <summary>¿Trabajas con cualquier raza?</summary>
                    <div class="faq-answer">
                        <p>Sí, siempre que encaje con tu nivel y objetivo.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Y si tras la vet-check rechazo el caballo?</summary>
                    <div class="faq-answer">
                        <p>Buscamos otro: mi honorario cubre 30 días de búsqueda.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Cobras comisión del vendedor?</summary>
                    <div class="faq-answer">
                        <p>Jamás; mi único cliente eres tú.</p>
                    </div>
                </details>
                <details>
                    <summary>¿Puedo traer a mi propio veterinario?</summary>
                    <div class="faq-answer">
                        <p>Claro, coordino la cita y reviso radiografías contigo.</p>
                    </div>
                </details>
                <details>
                    <summary>¿También ayudas a vender?</summary>
                    <div class="faq-answer">
                        <p>Sí, pero la prioridad es la compra; consúltame aparte.</p>
                    </div>
                </details>
            </div>
        </div>
    </section>
    `;
}

