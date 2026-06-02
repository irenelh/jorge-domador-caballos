// Navigation component
export function loadNavigation() {
    const navElement = document.createElement('nav');
    navElement.className = 'main-navigation';
    navElement.innerHTML = `
        <div class="container">
            <a href="/" class="logo">Jorge Sánchez</a>
            <div class="nav-links">
                <div class="nav-dropdown">
                    <a href="#" class="nav-dropdown-trigger">Servicios <i class="dropdown-arrow">▼</i></a>
                    <div class="nav-dropdown-menu">
                        <a href="/doma-de-potros/">Doma de Potros</a>
                        <a href="/corregir-vicios/">Corregir Vicios</a>
                        <a href="/clases-equitacion/">Clases de Equitación</a>
                        <a href="/asesoramiento/">Asesoramiento</a>
                    </div>
                </div>
                <a href="/sobre-mi/">Sobre mí</a>
                <a href="/blog/">Blog</a>
                <a href="/#ubicacion-section">Donde estoy</a>
                <a href="https://wa.me/34XXXXXXXXX" class="btn nav-cta">Contactar</a>
            </div>
            <button class="mobile-menu-toggle" aria-label="Abrir menú">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
        <div class="mobile-menu">
            <div class="mobile-menu-content">
                <div class="mobile-dropdown">
                    <div class="mobile-dropdown-trigger">Servicios</div>
                    <div class="mobile-dropdown-menu">
                        <a href="/doma-de-potros/">Doma de Potros</a>
                        <a href="/corregir-vicios/">Corregir Vicios</a>
                        <a href="/clases-equitacion/">Clases de Equitación</a>
                        <a href="/asesoramiento/">Asesoramiento</a>
                    </div>
                </div>
                <a href="/sobre-mi/">Sobre mí</a>
                <a href="/blog/">Blog</a>
                <a href="/#ubicacion-section">Donde estoy</a>
                <a href="https://wa.me/34XXXXXXXXX" class="btn nav-cta">Contactar</a>
            </div>
        </div>
    `;
    
    document.body.insertBefore(navElement, document.body.firstChild);
    
    // Add scroll effect for sticky navigation
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navElement.classList.add('scrolled');
        } else {
            navElement.classList.remove('scrolled');
        }
    });
    
    // Initialize mobile menu functionality
    const menuToggle = navElement.querySelector('.mobile-menu-toggle');
    const mobileMenu = navElement.querySelector('.mobile-menu');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close mobile menu when clicking on links (but not dropdown triggers)
    const mobileLinks = mobileMenu.querySelectorAll('a:not(.mobile-dropdown-trigger)');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Desktop dropdown functionality
    const dropdown = navElement.querySelector('.nav-dropdown');
    const dropdownTrigger = dropdown.querySelector('.nav-dropdown-trigger');
    const dropdownMenu = dropdown.querySelector('.nav-dropdown-menu');
    
    dropdownTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
    
    // Mobile dropdown functionality
    const mobileDropdown = navElement.querySelector('.mobile-dropdown');
    const mobileDropdownTrigger = mobileDropdown.querySelector('.mobile-dropdown-trigger');
    
    mobileDropdownTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        mobileDropdown.classList.toggle('active');
    });
    
    // Close mobile dropdown when clicking on dropdown links
    const mobileDropdownLinks = mobileDropdown.querySelectorAll('.mobile-dropdown-menu a');
    mobileDropdownLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}