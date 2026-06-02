// Rider Education component
export function loadRiderEducation() {
    const riderEducationSection = document.getElementById('rider-education-section');
    
    riderEducationSection.innerHTML = `
    <section class="rider-education">
        <div class="container">
            <div class="section-header fade-in">
                <h2>El jinete también aprende</h2>
                <p>La complicidad real requiere aprendizaje por ambas partes</p>
            </div>
            <div class="rider-content">
                <div class="rider-text fade-in">
                    <div class="rider-quote">
                        "Un caballo nunca comete un error. El error siempre viene de quien lo maneja, lo monta o lo entrena."
                    </div>
                    <p>Muchos propietarios buscan solucionar problemas en sus caballos cuando el verdadero desafío está en su propia técnica, conocimiento o expectativas.</p>
                    <p>En nuestras sesiones, no solo tu caballo mejora – tú también desarrollas:</p>
                    
                    <div class="rider-steps">
                        <div class="rider-step fade-in">
                            <div class="rider-step-number">1</div>
                            <div class="rider-step-text">
                                <h4>Lenguaje corporal consciente</h4>
                                <p>Aprenderás a controlar tus señales involuntarias que confunden a tu caballo.</p>
                            </div>
                        </div>
                        
                        <div class="rider-step fade-in">
                            <div class="rider-step-number">2</div>
                            <div class="rider-step-text">
                                <h4>Gestión emocional</h4>
                                <p>El miedo y la frustración viajan por las riendas. Te enseñaré a mantener la calma cuando más importa.</p>
                            </div>
                        </div>
                        
                        <div class="rider-step fade-in">
                            <div class="rider-step-number">3</div>
                            <div class="rider-step-text">
                                <h4>Consistencia técnica</h4>
                                <p>Desarrollarás automatismos que te permitirán ser predecible para tu caballo, creando confianza mutua.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="rider-image fade-in">
                    <img src="assets/images/content/aprender-a-montar-caballo.jpg" alt="Jinete aprendiendo técnica correcta de equitación">
                </div>
            </div>
        </div>
    </section>
    `;
}

