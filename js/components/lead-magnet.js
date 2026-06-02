// Lead magnet component
export function loadLeadMagnet() {
    const leadMagnetSection = document.getElementById('lead-magnet-section');
    
    leadMagnetSection.innerHTML = `
    <section style="background:#f9f6f2;padding:5rem 1rem;">
        <div style="max-width:600px;margin:0 auto;text-align:center;">
            <h2 style="font-family:Inter,sans-serif;font-weight:700;font-size:2rem;color:#164e36;margin-bottom:1rem;">
                🎁 Descarga gratuita
            </h2>
            <p style="font-family:Inter,sans-serif;font-weight:400;font-size:1.1rem;color:#6b7280;margin-bottom:2rem;">
                Guía: "Los 5 errores más comunes al intentar domar tu propio caballo (y cómo evitarlos)"
            </p>
            
            <div style="background:#fff;border-radius:16px;box-shadow:6px 6px 12px #d0d0d0,-6px -6px 12px #ffffff;padding:3rem 2rem;max-width:400px;margin:0 auto;">
                <form action="#" method="POST" style="display:flex;flex-direction:column;gap:1rem;">
                    <input type="email" name="email" placeholder="Tu email" required style="padding:1rem;border:1px solid #e5e7eb;border-radius:8px;font-size:1rem;outline:none;transition:.3s ease;" onfocus="this.style.borderColor='#164e36'" onblur="this.style.borderColor='#e5e7eb'">
                    <button type="submit" style="background:#164e36;color:#fff;padding:1rem 2rem;border:none;border-radius:8px;font-weight:600;font-size:1rem;cursor:pointer;transition:.3s ease;" onmouseover="this.style.background='#0c3c26'" onmouseout="this.style.background='#164e36'">
                        Quiero la guía
                    </button>
                </form>
            </div>
        </div>
    </section>
    `;
}

