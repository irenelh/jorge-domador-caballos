// Legal page component for shared legal functionality
export class LegalPage {
    static initNavigation() {
        // Handle back navigation
        const backLink = document.querySelector('.back-link');
        if (backLink) {
            backLink.addEventListener('click', (e) => {
                e.preventDefault();
                window.history.back();
            });
        }
    }

    static generateLegalContent(data) {
        return `
            <div class="legal-page">
                <a href="/" class="back-link">← Volver al inicio</a>
                
                <h1>${data.title}</h1>
                
                ${data.sections.map(section => `
                    <h2>${section.title}</h2>
                    ${section.content}
                `).join('')}
            </div>
        `;
    }
}

