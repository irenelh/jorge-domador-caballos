// Footer component
export function loadFooter() {
    const footerElement = document.getElementById('footer');
    
    footerElement.innerHTML = `
    <footer class="footer-new">
        <div class="container">
            <div class="footer-columns">
                <div class="footer-column">
                    <h3>Servicios</h3>
                    <ul class="footer-links">
                        <li><a href="/doma-de-potros/">Doma de Potros</a></li>
                        <li><a href="/corregir-vicios/">Corrección de Vicios</a></li>
                        <li><a href="/clases-equitacion/">Clases de Equitación</a></li>
                        <li><a href="/asesoramiento/">Asesoramiento en Compra</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Contacto</h3>
                    <div class="footer-contact-info">
                        <div class="contact-item">
                            <i data-lucide="mail"></i>
                            <span>jorgeesanchezji@gmail.com</span>
                        </div>
                        <div class="contact-location">
                            <i data-lucide="map-pin"></i>
                            <span>Segovia, Castilla y León</span>
                        </div>
                    </div>
                    <div class="social-links">
                        <a href="#" class="social-link" aria-label="Instagram">
                            <i data-lucide="instagram"></i>
                        </a>
                        <a href="#" class="social-link" aria-label="Facebook">
                            <i data-lucide="facebook"></i>
                        </a>
                        <a href="#" class="social-link" aria-label="YouTube">
                            <i data-lucide="youtube"></i>
                        </a>
                    </div>
                </div>
                
                <div class="footer-column">
                    <h3>Sobre Jorge Sánchez</h3>
                    <p style="color: rgba(255, 255, 255, 0.7); margin-bottom: 20px;">Domador profesional con más de 18 años de experiencia ayudando a jinetes y propietarios a mejorar su relación con los caballos mediante métodos efectivos y respetuosos.</p>
                    <ul class="footer-links">
                        <li><a href="/blog/">Blog</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} Jorge Sánchez - Todos los derechos reservados</p>
                <div class="footer-bottom-links">
                    <a href="/politica-privacidad/">Política de Privacidad</a>
                    <a href="/politica-cookies/">Política de Cookies</a>
                    <a href="/aviso-legal/">Aviso Legal</a>
                </div>
            </div>
        </div>
    </footer>
    `;
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}