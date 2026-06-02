// Por qué elegirme component
export function loadPorQueElegirme() {
    const porQueElegirmeSection = document.createElement('section');
    porQueElegirmeSection.id = 'por-que-elegirme-section';
    
    porQueElegirmeSection.innerHTML = `
    <section class="por-que-elegirme-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Por qué confiar en mí como domador de caballos</h2>
                <p>Experiencia real, métodos probados y resultados tangibles</p>
            </div>
            <div class="elegirme-cards fade-in">
                <div class="elegirme-card">
                    <div class="elegirme-icon">
                        <i>🎯</i>
                    </div>
                    <div class="elegirme-content">
                        <h3>Sin postureo ni modas</h3>
                        <p>No practico "doma natural" ni postureo barato. Aplico lo que funciona de verdad, lo que da resultados y ayuda a que disfrutes con tu caballo.</p>
                    </div>
                </div>
                
                <div class="elegirme-card">
                    <div class="elegirme-icon">
                        <i>🏆</i>
                    </div>
                    <div class="elegirme-content">
                        <h3>Experiencia directa con casos reales</h3>
                        <p>18 años de experiencia real con caballos y personas. He trabajado con todo tipo de caballos, problemas, jinetes y disciplinas.</p>
                    </div>
                </div>
                
                <div class="elegirme-card">
                    <div class="elegirme-icon">
                        <i>🔧</i>
                    </div>
                    <div class="elegirme-content">
                        <h3>Método personalizado y adaptado</h3>
                        <p>Cada binomio es único. Y así lo trabajo. Te enseño a montar, a entender a tu caballo y a disfrutar con él. A medida. Sin atajos ni tonterías.</p>
                    </div>
                </div>
            </div>
            
            <div class="elegirme-cta fade-in">
                <a href="#services-section" class="btn cta">Ver servicios disponibles</a>
            </div>
        </div>
    </section>
    `;
    
    // Insert after the truths section
    const truthsSection = document.getElementById('truths-section');
    if (truthsSection && truthsSection.parentNode) {
        truthsSection.parentNode.insertBefore(porQueElegirmeSection, truthsSection.nextSibling);
    } else {
        // Fallback: append to document body if truths section doesn't exist
        document.body.appendChild(porQueElegirmeSection);
    }
}