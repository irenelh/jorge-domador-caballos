export function loadClasesEquitacionBeneficios() {
    document.querySelector('main').innerHTML += `
    <section id="beneficios" class="beneficios-section">
        <div class="container">
            <div class="section-header fade-in">
                <h2>Por qué elegir mis clases</h2>
                <p>Beneficios que transformarán tu experiencia ecuestre</p>
            </div>
            <div class="beneficios-grid fade-in">
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="user-cog"></i>
                    </div>
                    <h3>Atención personalizada</h3>
                    <p>Cada jinete y caballo son únicos. Las clases se adaptan a tus necesidades específicas, nivel técnico y objetivos personales.</p>
                </div>
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="book-open"></i>
                    </div>
                    <h3>Formación integral</h3>
                    <p>No solo técnica de monta, sino comprensión del comportamiento equino, manejo en tierra y resolución de problemas cotidianos.</p>
                </div>
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="calendar"></i>
                    </div>
                    <h3>Flexibilidad horaria</h3>
                    <p>Sesiones presenciales adaptadas a tu disponibilidad y clases online que puedes tomar desde cualquier lugar.</p>
                </div>
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="video"></i>
                    </div>
                    <h3>Seguimiento digital</h3>
                    <p>Grabación de las sesiones para que puedas revisar los ejercicios y consejos en cualquier momento.</p>
                </div>
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="users"></i>
                    </div>
                    <h3>Comunidad de apoyo</h3>
                    <p>Acceso a grupo privado donde compartir experiencias con otros jinetes y recibir soporte continuo.</p>
                </div>
                <div class="beneficio-card">
                    <div class="beneficio-icon">
                        <i data-lucide="line-chart"></i>
                    </div>
                    <h3>Progresión medible</h3>
                    <p>Evaluación periódica de avances con objetivos claros y ajuste del plan según tu evolución.</p>
                </div>
            </div>
        </div>
    </section>
    `;
}

