// Main function to load the entire corregir-vicios page
import { loadCorregirViciosHero } from './corregir-vicios/hero.js';
import { loadCorregirViciosDolor } from './corregir-vicios/dolor.js';
import { loadCorregirViciosCausas } from './corregir-vicios/causas.js';
import { loadCorregirViciosMetodologia } from './corregir-vicios/metodologia.js';
import { loadCorregirViciosCasoExito } from './corregir-vicios/caso-exito.js';
import { loadCorregirViciosQueIncluye } from './corregir-vicios/que-incluye.js';
import { loadCorregirViciosTarifa } from './corregir-vicios/tarifa.js';
import { loadCorregirViciosFaq } from './corregir-vicios/faq.js';
import { initCorregirViciosAnimations } from './corregir-vicios/animations.js';
import { loadCorregirViciosRolPropietario } from './corregir-vicios/rol-propietario.js';

export function loadCorregirViciosPage() {
    // Load each section component
    loadCorregirViciosHero();
    loadCorregirViciosDolor();
    loadCorregirViciosCausas();
    loadCorregirViciosMetodologia();
    loadCorregirViciosRolPropietario();
    loadCorregirViciosCasoExito();
    loadCorregirViciosQueIncluye();
    loadCorregirViciosTarifa();
    loadCorregirViciosFaq();
    
    // Initialize animations and Lucide icons
    initCorregirViciosAnimations();
}