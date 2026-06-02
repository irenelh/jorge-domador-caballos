export function loadCorregirViciosRolPropietario() {
    const section = document.createElement('section');
    section.className = 'rol-propietario-section';
    section.innerHTML = `
        <div class="container">
            <div class="rol-propietario-content">
                <div class="section-header">
                    <h2 class="section-title">
                        <span class="accent">Tu papel es fundamental</span>
                        en el éxito del proceso
                    </h2>
                </div>
                <div class="rol-propietario-grid">
                    <div class="rol-propietario-text">
                        <div class="warning-box">
                            <div class="warning-icon">
                                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                </svg>
                            </div>
                            <h3>Sin tu compromiso, el caballo vuelve atrás</h3>
                        </div>
                        <p class="lead-text">
                            La corrección de vicios no es solo un trabajo con el caballo. <strong>Es un proceso que requiere tu participación activa y constante.</strong>
                        </p>
                        <div class="key-points">
                            <div class="key-point">
                                <div class="point-icon">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4"></path>
                                    </svg>
                                </div>
                                <span>Debes aplicar las técnicas que te enseño de forma consistente</span>
                            </div>
                            <div class="key-point">
                                <div class="point-icon">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4"></path>
                                    </svg>
                                </div>
                                <span>Tu lenguaje corporal y actitud deben mantener la línea de trabajo</span>
                            </div>
                            <div class="key-point">
                                <div class="point-icon">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4"></path>
                                    </svg>
                                </div>
                                <span>No puedes volver a los hábitos que reforzaron el vicio</span>
                            </div>
                        </div>
                    </div>
                    <div class="rol-propietario-visual">
                        <div class="process-flow">
                            <div class="flow-step success">
                                <div class="step-number">1</div>
                                <div class="step-content">
                                    <h4>Trabajo conjunto</h4>
                                    <p>Corrección del vicio con método</p>
                                </div>
                            </div>
                            <div class="flow-arrow">↓</div>
                            <div class="flow-step warning">
                                <div class="step-number">2</div>
                                <div class="step-content">
                                    <h4>Tu compromiso</h4>
                                    <p>Mantener la disciplina aprendida</p>
                                </div>
                            </div>
                            <div class="flow-arrow">↓</div>
                            <div class="flow-step success">
                                <div class="step-number">3</div>
                                <div class="step-content">
                                    <h4>Resultado duradero</h4>
                                    <p>Vicio corregido definitivamente</p>
                                </div>
                            </div>
                        </div>
                        <div class="regression-warning">
                            <div class="warning-text">
                                <strong>Sin tu compromiso:</strong><br>
                                El caballo regresa a sus patrones anteriores en pocas semanas
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const main = document.querySelector('main');
    if (main) {
        main.appendChild(section);
    }
}

