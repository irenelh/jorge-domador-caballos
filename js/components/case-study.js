// Case Study component
export function loadCaseStudy() {
    const caseStudySection = document.getElementById('case-study-section');
    
    caseStudySection.innerHTML = `
    <section class="case-study">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Un poco de mí</h2>
                <p>18 años de experiencia transformando la relación entre jinetes y caballos</p>
            </div>
            <div class="case-video fade-in">
                <video id="case-study-video" autoplay muted loop playsinline preload="metadata" poster="assets/images/heroes/poster.webp" style="aspect-ratio: 1/1; max-width: 600px; margin: 0 auto;">
                    <source src="assets/videos/content/domar-caballos-madrid.mp4" type="video/mp4">
                    <track srclang="es" kind="captions" src="captions-trueno.vtt">
                </video>
            </div>
        </div>
    </section>
    `;
    
    // Enhanced autoplay functionality when section comes into view
    setTimeout(() => {
        const video = document.getElementById('case-study-video');
        if (video) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        video.play().catch(e => {
                            console.log('Autoplay prevented:', e);
                        });
                    } else {
                        video.pause();
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(video);
        }
    }, 100);
}