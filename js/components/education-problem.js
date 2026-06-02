// Education Problem component
export function loadEducationProblem() {
    const educationProblemSection = document.createElement('section');
    educationProblemSection.id = 'education-problem-section';
    
    educationProblemSection.innerHTML = `
    <section class="education-problem">
        <div class="container">
            <div class="section-header fade-in">
                <h2>El problema con la educación ecuestre en España</h2>
                <p>Aprender a montar va más allá de mantenerse sobre la silla</p>
            </div>
            <div class="education-problem-content">
                <div class="education-problem-text fade-in">
                    <h3>Un sistema que falla al jinete y al caballo</h3>
                    <p>La educación ecuestre tradicional en España se centra en resultados inmediatos y técnicas mecanizadas, sin explicar los fundamentos esenciales:</p>
                    
                    <ul class="education-problem-list">
                        <li class="fade-in">
                            <div class="problem-icon">✘</div>
                            <div>No se enseña cómo funciona la biomecánica equina y por qué ciertos ejercicios son beneficiosos o perjudiciales</div>
                        </li>
                        <li class="fade-in">
                            <div class="problem-icon">✘</div>
                            <div>Se perpetúan métodos antiguos sin base en el comportamiento natural del caballo</div>
                        </li>
                        <li class="fade-in">
                            <div class="problem-icon">✘</div>
                            <div>Faltan explicaciones sobre cómo aprende un caballo y cómo comunicarse efectivamente con él</div>
                        </li>
                        <li class="fade-in">
                            <div class="problem-icon">✘</div>
                            <div>Se culpa al caballo de problemas que nacen de la incomprensión y falta de formación del jinete</div>
                        </li>
                    </ul>
                    
                    <div class="education-alternative fade-in">
                        <h4>Existe otro camino</h4>
                        <p>Mi metodología se basa en entender primero, actuar después. Cuando comprendes cómo funciona tu caballo física y mentalmente, la comunicación fluye naturalmente y los resultados son duraderos.</p>
                    </div>
                </div>
                <div class="education-problem-image fade-in">
                    <img src="assets/images/content/domar-potro-cerca-mi.jpg" alt="Jinete trabajando con caballo en arena de entrenamiento">
                </div>
            </div>
        </div>
    </section>
    `;
    
    // Insert after the case-study section
    const caseStudySection = document.getElementById('case-study-section');
    if (caseStudySection && caseStudySection.parentNode) {
        caseStudySection.parentNode.insertBefore(educationProblemSection, caseStudySection.nextSibling);
    } else {
        // Fallback: append to document body if case-study section doesn't exist
        document.body.appendChild(educationProblemSection);
    }
}