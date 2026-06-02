// Main JavaScript file for clases-equitacion.html
import { loadNavigation } from './components/navigation.js';
import { loadFooter } from './components/footer.js';
import { loadClasesEquitacionPage } from './components/clases-equitacion.js';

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
    
    // Load all clases-equitacion page sections
    loadClasesEquitacionPage();
    
    // Load footer
    loadFooter();
    
    // Add WhatsApp button
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = "https://wa.me/34XXXXXXXXX";
    whatsappBtn.className = "whatsapp-btn";
    whatsappBtn.id = "whatsapp-btn";
    whatsappBtn.innerHTML = `
        <span class="whatsapp-text">Reserva tu clase</span>
        <img src="assets/images/ui/whatsapp.png" alt="WhatsApp" width="30">
    `;
    document.body.appendChild(whatsappBtn);
});