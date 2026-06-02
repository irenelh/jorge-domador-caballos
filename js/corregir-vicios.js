// Main JavaScript file for corregir-vicios.html
import { loadNavigation } from './components/navigation.js';
import { loadFooter } from './components/footer.js';
import { loadCorregirViciosPage } from './components/corregir-vicios.js';

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadNavigation();
    
    // Create main container for all sections
    const mainElement = document.createElement('main');
    document.body.appendChild(mainElement);
    
    // Create footer container
    const footerElement = document.createElement('footer');
    footerElement.id = 'footer';
    document.body.appendChild(footerElement);
    
    // Load all corregir-vicios page sections
    loadCorregirViciosPage();
    
    // Load footer
    loadFooter();
    
    // Add WhatsApp button
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = "https://wa.me/34XXXXXXXXX";
    whatsappBtn.className = "whatsapp-btn";
    whatsappBtn.id = "whatsapp-btn";
    whatsappBtn.innerHTML = `
        <span class="whatsapp-text">Consulta sin compromiso</span>
        <img src="assets/images/ui/whatsapp.png" alt="WhatsApp" width="30">
    `;
    document.body.appendChild(whatsappBtn);
});