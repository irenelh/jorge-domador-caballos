# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Resumen del Proyecto

Sitio web estático de marketing para Jorge Sánchez, domador de caballos profesional en Segovia, España. Promociona servicios como doma de potros, corrección de vicios, asesoramiento en compra y clases de equitación.

## Arquitectura

### Estructura Basada en Componentes JavaScript

El sitio inyecta contenido HTML dinámicamente mediante módulos JavaScript. Cada página HTML es un shell mínimo que carga los componentes.

**Flujo de página:**
```
HTML shell → JS de página → Importar componentes → Inyección en DOM
```

### Directorios Principales

- `js/` - Archivos JS de entrada para cada página
- `js/components/` - Componentes reutilizables (navegación, hero, servicios, FAQ, footer, etc.)
- `js/components/{pagina}/` - Subcomponentes específicos de cada página
- `styles/` - CSS con imports modulares
- `styles/sections/` - Estilos de secciones
- `styles/sections/{pagina}/` - Estilos específicos de secciones de página

### Estructura de Página de Servicio

Cada página de servicio sigue este patrón:
- HTML de entrada: Shell mínimo con imports CSS/JS
- JS de entrada: `js/{pagina}.js` - Coordina la carga de componentes
- Componente de página: `js/components/{pagina}.js` - Agrega todos los subcomponentes
- Subcomponentes: `js/components/{pagina}/*.js` - Secciones individuales

### Variables CSS

Definidas en `styles/variables.css`:
- Colores principales: tonos verdes (`#164e36`, `#225d44`, `#0c3c26`)
- Fondo: crema cálido (`#f9f6f2`)
- Acento CTA: dorado (`#ac881f`)

## Desarrollo

### Servidor Local

Proyecto vanilla HTML/CSS/JS sin sistema de build:

```bash
# Python
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```

### Añadir Nueva Sección

1. Crear componente: `js/components/{pagina}/{seccion}.js`
2. Exportar función loader que inyecte HTML
3. Importar y llamar en el archivo componente principal de la página
4. Crear estilos: `styles/sections/{pagina}/{seccion}.css`
5. Importar CSS en `styles/main.css` o en el CSS específico de la página

### Sistema de Animaciones

Usa Intersection Observer API (`js/animations.js`). Añadir clase `fade-in` para animaciones al scroll:

```html
<div class="fade-in">Contenido que aparece al hacer scroll</div>
```

### Schema SEO

Datos estructurados JSON-LD en `js/schema.js`. Contiene schemas LocalBusiness y FAQPage.

## Notas de Contenido

- Idioma: Español (lang="es")
- Contacto: `jorgeesanchezji@gmail.com`
- WhatsApp: `https://wa.me/34XXXXXXXXX` (reemplazar XXXXXXXXX con número real)
- Ubicación: Segovia, España (atiende Madrid, Ávila, Salamanca)
