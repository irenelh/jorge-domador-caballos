// Qué te trae aquí component (previously storytelling/quien soy)
export function loadQueTeTraeAqui() {
    const queTeTraeAquiSection = document.getElementById('quien-soy-section');
    
    queTeTraeAquiSection.innerHTML = `
    <section class="que-te-trae-aqui-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>¿Problemas con tu caballo? Estas son las señales</h2>
                <p>Cada situación es única, pero los patrones se repiten</p>
            </div>
            
            <div class="problemas-grid fade-in">
                <div class="problema-card">
                    <div class="problema-numero">01</div>
                    <div class="problema-contenido">
                        <h3>Falta de comunicación con tu caballo</h3>
                        <p>Sientes que no se entienden, que hay una barrera invisible entre vosotros que no sabes cómo romper.</p>
                    </div>
                </div>
                
                <div class="problema-card">
                    <div class="problema-numero">02</div>
                    <div class="problema-contenido">
                        <h3>Información contradictoria que te confunde más</h3>
                        <p>Cada experto te dice algo diferente y ya no sabes qué método seguir ni en quién confiar realmente.</p>
                    </div>
                </div>
                
                <div class="problema-card">
                    <div class="problema-numero">03</div>
                    <div class="problema-contenido">
                        <h3>Pérdida de la ilusión</h3>
                        <p>Lo que antes era pasión ahora se ha convertido en frustración, dudas o incluso miedo.</p>
                    </div>
                </div>
                
                <div class="problema-card">
                    <div class="problema-numero">04</div>
                    <div class="problema-contenido">
                        <h3>No sabes cómo avanzar ni a quién acudir</h3>
                        <p>Te sientes perdido, sin una dirección clara de hacia dónde dirigir tus esfuerzos para mejorar la situación.</p>
                    </div>
                </div>
            </div>
            
            <div class="separador-elegante fade-in">
                <div class="linea-separadora"></div>
                <div class="icono-separador">⋆</div>
                <div class="linea-separadora"></div>
            </div>
            
            <div class="solucion-profesional fade-in">
                <div class="solucion-contenido">
                    <h3>La solución no está en más información</h3>
                    <p>Pasar años entre caballos me enseñó que la información sin método no sirve.</p>
                    <p>Lo que marca la diferencia es un trabajo claro, adaptado a cada binomio y con un objetivo: que disfrutes de tu caballo con confianza y seguridad.</p>
                    <p>Hoy pongo esa experiencia —y los aprendizajes que llegaron con los errores— al servicio de quienes quieren construir una relación sana y funcional con su caballo.</p>
                    
                    <div class="solucion-puntos">
                        <div class="punto-solucion">
                            <span class="punto-check">✔</span>
                            <span>Método probado en casos reales, no en teorías.</span>
                        </div>
                        <div class="punto-solucion">
                            <span class="punto-check">✔</span>
                            <span>Proceso adaptado a cada caballo y a cada persona.</span>
                        </div>
                        <div class="punto-solucion">
                            <span class="punto-check">✔</span>
                            <span>Resultados medibles: confianza, equilibrio y progreso real.</span>
                        </div>
                    </div>
                    
                    <div class="solucion-cta">
                        <a href="#services-section" class="btn-elegante">Descubre cómo puedo ayudarte</a>
                    </div>
                </div>
                
                <div class="solucion-visual">
                    <div class="imagen-profesional">
                        <img src="assets/images/content/aprender-a-montar-caballo.jpg" alt="Jorge trabajando con un caballo y jinete" loading="lazy">
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

// Update the export name for consistency
export { loadQueTeTraeAqui as loadQuienSoy };