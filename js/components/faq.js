// FAQ component
export function loadFaq() {
    const faqSection = document.getElementById('faq-section');
    
    faqSection.innerHTML = `
    <section class="faq-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Preguntas que siempre me hacéis</h2>
                <p>Respuestas directas a las dudas más comunes</p>
            </div>
            <div class="faq">
                <details class="fade-in">
                    <summary>¿Qué hace un domador de caballos profesional como tú?</summary>
                    <div class="faq-answer">
                        <p>Un domador profesional no solo monta caballos. Mi trabajo consiste en ayudar al animal a entender, confiar y cooperar. Corrijo resabios, enseño desde cero o intervengo cuando el binomio caballo-jinete está roto. No sigo modas ni métodos vacíos: me baso en resultados, experiencia y sentido común.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Puedes trabajar con mi caballo aunque no viva en Segovia?</summary>
                    <div class="faq-answer">
                        <p>Sí. Puedes traer tu caballo a mi finca o puedo desplazarme a provincias cercanas como Madrid, Ávila o Salamanca. También ofrezco asesoramiento online si el caso lo permite.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿En cuánto tiempo se puede domar un caballo?</summary>
                    <div class="faq-answer">
                        <p>Depende del caso. Hay caballos que necesitan un mes, otros tres o más. No vendo humo ni prometo milagros. Cada caballo tiene su proceso y lo importante es hacerlo bien desde el principio.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Puedes ayudar si mi caballo tiene miedo, manías o resabios?</summary>
                    <div class="faq-answer">
                        <p>Sí, precisamente ahí es donde más ayudo. Estoy especializado en corregir conductas problemáticas y enseñar a los propietarios cómo entender y manejar mejor a su caballo. No se trata solo de montar, sino de reconstruir la confianza.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Ofreces clases o formación para propietarios?</summary>
                    <div class="faq-answer">
                        <p>Sí, doy clases personalizadas solo a quien tiene su caballo en mi finca o necesita una intervención. También estoy desarrollando contenidos online para quienes buscan formarse de forma seria y práctica, sin perder tiempo en tonterías de redes sociales.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Cómo empiezo si nunca he domado un caballo?</summary>
                    <div class="faq-answer">
                        <p>Mi consejo es empezar bien desde el principio. Puedo ayudarte a elegir caballo, preparar el entorno y enseñarte todo lo necesario para que no cometas errores típicos. Si ya tienes uno, evaluamos juntos el punto de partida y trazamos un plan.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Me puedes ayudar a elegir y comprar un caballo?</summary>
                    <div class="faq-answer">
                        <p>Sí, ofrezco un servicio de asesoramiento para ayudarte a tomar una buena decisión. Evalúo contigo el tipo de caballo que necesitas, reviso opciones concretas si ya tienes alguna en mente y, si lo deseas, puedo acompañarte en el proceso para evitar errores caros o impulsivos.</p>
                    </div>
                </details>
                <details class="fade-in">
                    <summary>¿Qué incluye una consultoría 1:1 contigo?</summary>
                    <div class="faq-answer">
                        <p>En una consultoría individual analizamos tu caso concreto: caballo, entorno, objetivos o problemas específicos. Puede ser online o presencial si estás cerca. Te doy orientación clara, sin rodeos, para que sepas qué hacer y cómo avanzar con tu caballo desde ya.</p>
                    </div>
                </details>
            </div>
        </div>
    </section>
    `;
}