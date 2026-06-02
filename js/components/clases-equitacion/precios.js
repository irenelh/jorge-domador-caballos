export function loadClasesEquitacionPrecios() {
    document.querySelector('main').innerHTML += `
    <section id="precios" class="precios-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Inversión en tu formación</h2>
                <p>Planes flexibles adaptados a distintas necesidades</p>
            </div>
            <div class="precios-cards fade-in">
                <div class="precio-card">
                    <div class="precio-header">
                        <h3>Clases presenciales</h3>
                        <div class="precio-monto">
                            <span class="precio-cantidad">Consultar</span>
                            <span class="precio-periodo">/ clase individual</span>
                        </div>
                    </div>
                    <ul class="precio-caracteristicas">
                        <li>Sesión de 60 minutos</li>
                        <li>En mis instalaciones</li>
                        <li>Evaluación personalizada</li>
                        <li>Grabación de la clase incluida</li>
                    </ul>
                    <div class="precio-packs">
                        <p>Packs disponibles:</p>
                        <div class="pack">
                            <span class="pack-nombre">Pack mensual (4 clases)</span>
                            <span class="pack-precio">Consultar</span>
                        </div>
                        <div class="pack">
                            <span class="pack-nombre">Pack trimestral (12 clases)</span>
                            <span class="pack-precio">Consultar</span>
                        </div>
                    </div>
                    <a href="https://wa.me/34XXXXXXXXX" class="btn cta precio-btn">Reservar clase</a>
                </div>
                
                <div class="precio-card destacado">
                    <div class="precio-badge">Más popular</div>
                    <div class="precio-header">
                        <h3>Programa online</h3>
                        <div class="precio-monto">
                            <span class="precio-cantidad">Consultar</span>
                            <span class="precio-periodo">/ mes</span>
                        </div>
                    </div>
                    <ul class="precio-caracteristicas">
                        <li>2 videollamadas mensuales</li>
                        <li>Análisis ilimitado de vídeos</li>
                        <li>Plan de trabajo semanal</li>
                        <li>Acceso a recursos exclusivos</li>
                        <li>Soporte por WhatsApp</li>
                    </ul>
                    <div class="precio-packs">
                        <p>Packs disponibles:</p>
                        <div class="pack">
                            <span class="pack-nombre">Pack trimestral</span>
                            <span class="pack-precio">Consultar</span>
                        </div>
                        <div class="pack">
                            <span class="pack-nombre">Pack semestral</span>
                            <span class="pack-precio">Consultar</span>
                        </div>
                    </div>
                    <a href="https://wa.me/34XXXXXXXXX" class="btn cta precio-btn">Empezar ahora</a>
                </div>
                
                <div class="precio-card">
                    <div class="precio-header">
                        <h3>Programa intensivo</h3>
                        <div class="precio-monto">
                            <span class="precio-cantidad">Consultar</span>
                        </div>
                    </div>
                    <ul class="precio-caracteristicas">
                        <li>Combinación presencial y online</li>
                        <li>Plan 100% personalizado</li>
                        <li>Acceso a clases grupales</li>
                        <li>Seguimiento intensivo</li>
                        <li>Evaluación de objetivos específicos</li>
                    </ul>
                    <p class="programa-nota">Ideal para preparación de objetivos concretos o corrección de problemas específicos. Precio según necesidades.</p>
                    <a href="https://wa.me/34XXXXXXXXX" class="btn cta precio-btn">Solicitar información</a>
                </div>
            </div>
        </div>
    </section>
    `;
}