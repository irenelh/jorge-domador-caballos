export function loadComprarCaballoPasos() {
    document.querySelector('main').innerHTML += `
    <section id="pasos" class="pasos-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Cómo trabajaremos</h2>
                <p>Un método que te protege en cada fase del proceso</p>
            </div>
            <div class="pasos-timeline fade-in">
                <div class="paso-item">
                    <div class="paso-numero">1</div>
                    <div class="paso-content">
                        <h3>Análisis de tu perfil</h3>
                        <p>Definimos juntos tus objetivos, presupuesto y nivel actual para buscar el caballo que realmente necesitas.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">2</div>
                    <div class="paso-content">
                        <h3>Búsqueda y pre-filtro</h3>
                        <p>Te presento candidatos verificados con vídeo y ficha técnica detallada, ahorrándote tiempo y desplazamientos innecesarios.</p>
                    </div>
                </div>
                <div class="paso-item">
                    <div class="paso-numero">3</div>
                    <div class="paso-content">
                        <h3>Visita guiada y test ride</h3>
                        <p>Te acompaño en la prueba, evaluando sistemáticamente vicios, carácter y aptitudes para tu disciplina objetivo.</p>
                    </div>
                </div>
                <div class="paso-item extra">
                    <div class="paso-extra">+</div>
                    <div class="paso-content">
                        <h3>Vet-check & papeleo</h3>
                        <p>Coordinamos radiografías, revisión veterinaria, contrato y transporte para una compra segura y sin sorpresas.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

