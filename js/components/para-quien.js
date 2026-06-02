// Quien soy component (previously para-quien)
export function loadQuienSoy() {
    const quienSoySection = document.getElementById('para-quien-section');
    
    quienSoySection.innerHTML = `
    <section style="background:#f9f6f2;padding:5rem 1rem;">
        <div style="max-width:800px;margin:0 auto;text-align:center;">
            <h2 style="font-family:Inter,sans-serif;font-weight:700;font-size:2rem;color:#164e36;margin-bottom:2rem;">
                Sobre mí
            </h2>
            
            <div style="background:#fff;border-radius:16px;box-shadow:6px 6px 12px #d0d0d0,-6px -6px 12px #ffffff;padding:3rem 2rem;">
                <p style="font-family:Inter,sans-serif;font-weight:400;font-size:1.1rem;color:#4b5563;line-height:1.6;margin-bottom:1.5rem;">
                    Me llamo Jorge Sánchez. Soy domador de caballos profesional. Llevo más de 18 años trabajando con caballos de todo tipo: doma clásica, vaquera, salto, raid, potros, caballos resabiados...
                </p>
                
                <p style="font-family:Inter,sans-serif;font-weight:400;font-size:1.1rem;color:#4b5563;line-height:1.6;margin-bottom:2rem;">
                    No soy un influencer. No hago postureo. Trabajo desde el terreno, con cada caballo y cada jinete. Mi misión es ayudarte a ti a tener una relación sana, clara y funcional con tu caballo.
                </p>
                
                <a href="#" style="display:inline-block;background:#164e36;color:#fff;padding:1rem 2rem;border-radius:8px;font-weight:600;text-decoration:none;transition:.3s ease;" onmouseover="this.style.background='#0c3c26'" onmouseout="this.style.background='#164e36'">
                    Conoce mi historia
                </a>
            </div>
        </div>
    </section>
    `;
}

// Update the export name for consistency
export { loadQuienSoy as loadParaQuien };