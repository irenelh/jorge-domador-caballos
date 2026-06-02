// Testimonio destacado component
export function loadTestimonioDestacado() {
    const testimonioDestacadoSection = document.getElementById('testimonio-destacado-section');
    
    testimonioDestacadoSection.innerHTML = `
    <section style="background:#164e36;padding:5rem 1rem;color:#ffffff;">
        <div style="max-width:800px;margin:0 auto;text-align:center;">
            <blockquote style="font-size:1.5rem;font-style:italic;margin-bottom:2rem;line-height:1.6;">
                "Ahora sí disfruto montando. Jorge me ayudó a entender a mi caballo. No fue magia, fue profesionalidad, paciencia y mucho criterio. Cambió todo para nosotros."
            </blockquote>
            <cite style="font-size:1.1rem;font-weight:600;opacity:0.9;">
                – Marta R.
            </cite>
        </div>
    </section>
    `;
}

