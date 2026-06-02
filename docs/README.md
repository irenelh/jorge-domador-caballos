# Domador de Caballos Profesional - Jorge Sánchez

Sitio web de marketing para Jorge Sánchez, domador de caballos profesional ubicado en Segovia, España.

## Descripción

Este sitio web promociona servicios profesionales de doma y entrenamiento equino:

- **Doma de potros** - Programa completo para caballos jóvenes
- **Corrección de vicios y resabios** - Reeducación de caballos con problemas de comportamiento
- **Asesoramiento en compra de caballos** - Acompañamiento en el proceso de adquisición
- **Clases de equitación online** - Formación personalizada a distancia
- **Consultoría 1:1** - Resolución de problemas específicos

## Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modulares con variables CSS
- **JavaScript ES6+** - Componentes con módulos nativos
- **Lucide Icons** - Iconografía (via CDN)
- **Google Fonts** - Tipografías Inter y Playfair Display

## Estructura del Proyecto

```
├── index.html              # Página principal
├── doma-potros.html        # Landing doma de potros
├── corregir-vicios.html    # Landing corrección de vicios
├── comprar-caballo.html    # Landing asesoramiento compra
├── clases-equitacion.html  # Landing clases online
├── blog.html               # Página del blog
├── sobre-mi.html           # Página sobre mí
├── aviso-legal.html        # Aviso legal
├── politica-privacidad.html
├── politica-cookies.html
├── js/
│   ├── main.js             # JS página principal
│   ├── doma-potros.js      # JS landing doma
│   ├── corregir-vicios.js  # JS landing vicios
│   ├── comprar-caballo.js  # JS landing compra
│   ├── clases-equitacion.js
│   ├── animations.js       # Sistema de animaciones
│   ├── schema.js           # JSON-LD para SEO
│   └── components/         # Componentes reutilizables
│       ├── navigation.js
│       ├── hero.js
│       ├── services.js
│       ├── faq.js
│       ├── footer.js
│       └── ...
├── styles/
│   ├── main.css            # CSS principal con imports
│   ├── variables.css       # Variables CSS globales
│   ├── reset.css           # Reset de estilos
│   ├── layout.css          # Estilos de layout
│   ├── components.css      # Estilos de componentes
│   ├── animations.css      # Animaciones CSS
│   ├── responsive.css      # Media queries
│   └── sections/           # Estilos por sección
│       └── ...
├── *.jpg, *.webp, *.mp4    # Recursos multimedia
└── whatsapp.png            # Icono WhatsApp
```

## Instalación y Uso

### Requisitos

No requiere instalación de dependencias. Es un proyecto estático vanilla.

### Servidor Local

Opciones para ejecutar el proyecto localmente:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve .

# Con PHP
php -S localhost:8000

# Con Live Server (VS Code)
# Click derecho en index.html → "Open with Live Server"
```

Abrir [http://localhost:8000](http://localhost:8000) en el navegador.

### Despliegue

El sitio puede desplegarse en cualquier servidor de archivos estáticos:

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting
- Servidor web tradicional (Apache, Nginx)

## Arquitectura

### Componentes JavaScript

El sitio utiliza una arquitectura basada en componentes donde cada sección de página se carga dinámicamente:

```javascript
// Ejemplo: js/main.js
import { loadHero } from './components/hero.js';
import { loadServices } from './components/services.js';

document.addEventListener('DOMContentLoaded', () => {
    loadHero();
    loadServices();
    // ...
});
```

### Sistema de Animaciones

Animaciones al scroll usando Intersection Observer:

```html
<div class="fade-in">Se anima al entrar en viewport</div>
```

### Schema SEO

Datos estructurados JSON-LD para rich snippets en Google:
- `LocalBusiness` - Información del negocio
- `FAQPage` - Preguntas frecuentes

## Personalización

### Colores

Editar `styles/variables.css`:

```css
:root {
    --primary: #164e36;        /* Verde principal */
    --primary-light: #225d44;
    --primary-dark: #0c3c26;
    --background: #f9f6f2;     /* Fondo crema */
    --cta: #ac881f;            /* Dorado para CTA */
}
```

### Contacto

Actualizar en los archivos correspondientes:
- Email: `jorgeesanchezji@gmail.com`
- WhatsApp: Reemplazar `34XXXXXXXXX` con el número real

## SEO

- Meta tags optimizados en cada página
- URLs amigables
- Schema markup para resultados enriquecidos
- Imágenes con alt text descriptivo
- Estructura semántica HTML5

## Licencia

Proyecto privado. Todos los derechos reservados.

## Contacto

**Jorge Sánchez**
- Email: jorgeesanchezji@gmail.com
- Ubicación: Segovia, España
- Zona de servicio: Segovia, Madrid, Ávila, Salamanca
