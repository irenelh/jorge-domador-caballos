// Main function to load the entire clases-equitacion page
import { loadClasesEquitacionHero } from './clases-equitacion/hero.js';
import { loadClasesEquitacionBeneficios } from './clases-equitacion/beneficios.js';
import { loadClasesEquitacionModalidades } from './clases-equitacion/modalidades.js';
import { loadClasesEquitacionProceso } from './clases-equitacion/proceso.js';
import { loadClasesEquitacionVideos } from './clases-equitacion/videos.js';
import { loadClasesEquitacionPrecios } from './clases-equitacion/precios.js';
import { loadClasesEquitacionFaq } from './clases-equitacion/faq.js';
import { initClasesEquitacionAnimations } from './clases-equitacion/animations.js';

export function loadClasesEquitacionPage() {
    // Load each section component
    loadClasesEquitacionHero();
    loadClasesEquitacionBeneficios();
    loadClasesEquitacionModalidades();
    loadClasesEquitacionProceso();
    loadClasesEquitacionVideos(); 
    loadClasesEquitacionPrecios();
    loadClasesEquitacionFaq();
    
    // Initialize animations and Lucide icons
    initClasesEquitacionAnimations();
}