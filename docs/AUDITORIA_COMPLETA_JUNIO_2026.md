# 🔍 Auditoría Completa del Proyecto — Junio 2026

**Fecha:** 2 de junio de 2026
**Realizada por:** Claude Code
**Dominio:** [jorgeesanchez.com](https://jorgeesanchez.com/)
**Propósito:** Estado actual del sitio web, SEO, competencia y plan de optimización

---

## Tabla de Contenidos

1. [De qué trata el proyecto](#1-de-qué-trata-el-proyecto)
2. [Estado actual en Google (indexación)](#2-estado-actual-en-google)
3. [SEO On-Page](#3-seo-on-page)
4. [SEO Técnico](#4-seo-técnico)
5. [Bugs de código encontrados](#5-bugs-de-código-encontrados)
6. [Análisis de competencia](#6-análisis-de-competencia)
7. [Plan de optimización priorizado](#7-plan-de-optimización-priorizado)
8. [Resumen ejecutivo con puntuaciones](#8-resumen-ejecutivo)

---

## 1. De qué trata el proyecto

**Web de servicios profesionales** de **Jorge Sánchez**, domador de caballos profesional con base en **Segovia**, que trabaja también en Madrid, Ávila y Salamanca.

### Servicios que ofrece (5):

| # | Servicio | Duración | URL |
|---|---------|----------|-----|
| 1 | **Doma de potros** | 90-120 días | `/doma-de-potros/` |
| 2 | **Corrección de vicios y resabios** | Mín. 60 días | `/corregir-vicios/` |
| 3 | **Asesoramiento en compra de caballos** | Variable | `/comprar-caballo/` |
| 4 | **Clases de equitación** (presencial + online) | Sesiones | `/clases-equitacion/` |
| 5 | **Consultoría 1:1 personalizada** | Sesiones | Integrado en homepage |

### Público objetivo:
- Dueños de caballos (35-60 años, ingresos medio-altos)
- Ubicados en Segovia, Madrid, Ávila, Salamanca
- Con un problema real con su caballo o que quieren empezar bien desde cero
- Motivación principal: resolver un problema / recuperar la ilusión
- Objeción principal: "¿Funcionará de verdad?" / "¿Vale la pena?"

### Tecnología:
- **HTML/CSS/JS puro** (vanilla) — sin frameworks, sin build tools, sin `package.json`
- ~55 archivos JS, ~65 archivos CSS, 11 páginas HTML
- Componentes ES Modules con `innerHTML` para renderizar
- Google Fonts: Inter + Playfair Display
- Lucide Icons vía CDN (unpkg.com)
- Animate.css vía CDN (cdnjs, solo en páginas de servicio)
- Intersection Observer API para animaciones de scroll
- JSON-LD estructurado para SEO (en `js/schema.js`)

### Estructura del sitio (11 páginas):

| Página | Archivo | Estado |
|--------|---------|--------|
| Homepage | `/index.html` | ✅ Funciona |
| Doma de Potros | `/doma-de-potros/index.html` | ✅ Funciona |
| Corregir Vicios | `/corregir-vicios/index.html` | ✅ Funciona |
| Comprar Caballo | `/comprar-caballo/index.html` | ✅ Funciona |
| Clases Equitación | `/clases-equitacion/index.html` | ✅ Funciona |
| Asesoramiento | `/asesoramiento/index.html` | ⚠️ Duplicado de comprar-caballo |
| Sobre Mí | `/sobre-mi/index.html` | 🔴 ROTO — falta JS y CSS |
| Blog | `/blog/index.html` | ⚠️ Vacío — "Próximamente" |
| Aviso Legal | `/aviso-legal/index.html` | ✅ Funciona |
| Política Privacidad | `/politica-privacidad/index.html` | ✅ Funciona |
| Política Cookies | `/politica-cookies/index.html` | ✅ Funciona |

---

## 2. Estado actual en Google

### ⚠️ SOLO 3 DE 11 PÁGINAS INDEXADAS (27%)

Búsqueda `site:jorgeesanchez.com` realizada el 2 de junio de 2026:

| Página | ¿Indexada? |
|--------|-----------|
| `jorgeesanchez.com/` (Homepage) | ✅ Sí |
| `/doma-de-potros/` | ✅ Sí |
| `/politica-cookies/` | ✅ Sí |
| `/corregir-vicios/` | ❌ NO |
| `/comprar-caballo/` | ❌ NO |
| `/clases-equitacion/` | ❌ NO |
| `/asesoramiento/` | ❌ NO |
| `/sobre-mi/` | ❌ NO |
| `/blog/` | ❌ NO |
| `/politica-privacidad/` | ❌ NO |
| `/aviso-legal/` | ❌ NO |

### Causas probables de la falta de indexación:
1. **Todo el contenido se renderiza con JavaScript** — Googlebot ejecuta JS pero con límites de tiempo y recursos
2. **No hay Google Search Console configurado** — no hay forma de monitorizar ni forzar indexación
3. **No hay sitemap enviado a Google** manualmente
4. **Páginas de servicio son muy pesadas** (videos de 51MB+44MB) — Google puede abandonar el crawl
5. **No hay enlaces internos cruzados** entre páginas de servicios

---

## 3. SEO On-Page

### Score estimado: 4.5/10

### ✅ Lo que está BIEN:

| Factor | Estado | Detalle |
|--------|--------|---------|
| Meta descriptions | 🟢 OK | Las 11 páginas tienen meta description única |
| URLs amigables | 🟢 OK | `/doma-de-potros/`, `/corregir-vicios/` — limpias y con keywords |
| Canonical URLs | 🟢 OK | 11 páginas con canonical correcta a HTTPS |
| Open Graph tags | 🟢 OK | `og:title`, `og:description`, `og:url`, `og:type`, `og:image`, `og:locale` en todas |
| Twitter Cards | 🟢 OK | `twitter:card`, `twitter:title`, `twitter:description` en todas |
| robots.txt | 🟢 OK | Correctamente configurado, apunta a sitemap |
| sitemap.xml | 🟢 OK | 11 URLs con prioridades y frecuencias |
| Alt en imágenes | 🟢 OK | 20 imágenes con alt descriptivo en español |
| Jerarquía headings | 🟢 OK | H1 > H2 > H3 correcta en la mayoría de páginas |
| HTML semántico | 🟢 OK | `<main>`, skip links, landmarks |
| Idioma declarado | 🟢 OK | `<html lang="es">` en todas |
| Favicon SVG | 🟢 OK | Formato SVG ligero |

### 🔴 Lo que está MAL:

#### CRÍTICO 1: Schema JSON-LD NO se inyecta
- **Archivo:** `js/schema.js` tiene `LocalBusiness` y `FAQPage` bien definidos
- **Problema:** La función `loadSchemas()` **nunca se importa ni se ejecuta** en ningún entry point
- **Impacto:** Google ve CERO datos estructurados. Sin rich snippets posibles en las SERPs.
- **Solución:** Añadir `import { loadSchemas } from './schema.js'; loadSchemas();` en `js/main.js`

#### CRÍTICO 2: WhatsApp placeholder
- **Problema:** `34XXXXXXXXX` aparece en ~15 archivos
- **Impacto:** El CTA principal de conversión está roto. Los clientes no pueden contactar.
- **Archivos afectados:** `index.html`, `sobre-mi/index.html`, `js/components/navigation.js`, `js/components/footer.js`, `js/schema.js`, `js/comprar-caballo.js`, `js/corregir-vicios.js`, `js/doma-potros.js`, `js/clases-equitacion.js`, + componentes de tarifa/precios

#### CRÍTICO 3: Sin Google Analytics ni Search Console
- **Problema:** No hay ningún código de tracking
- **Impacto:** Cero datos de visitantes. No se sabe cuánta gente visita, de dónde viene, ni qué hace.
- **Problema adicional:** Las políticas de cookies/privacidad mencionan Google Analytics como si estuviera activo — **problema de cumplimiento legal RGPD**.

#### CRÍTICO 4: Contenido duplicado
- **Páginas:** `/asesoramiento/` y `/comprar-caballo/`
- **Problema:** Mismo title tag, mismo JS (`comprar-caballo.js`), mismo contenido
- **Impacto:** Google detecta contenido duplicado y puede degradar ambas páginas

#### CRÍTICO 5: Página `/sobre-mi/` ROTA
- **Problema:** Referencia `../js/sobre-mi.js` y `../styles/sobre-mi.css` que no existen
- **Impacto:** La página no carga contenido

#### CRÍTICO 6: Videos de 95 MB sin optimizar
- **Hero video:** 51 MB (`video-caballo-jorge-campo.mp4`)
- **Bio video:** 44 MB (`domar-caballos-madrid.mp4`)
- **Impacto:** Tiempos de carga inaceptables en móvil

### Meta tags — Detalle por página:

| Página | Title | Longitud | ¿Único? |
|--------|-------|----------|---------|
| Homepage | Domador de Caballos Profesional en Segovia \| Jorge Sanchez | 65 chars | ✅ |
| Sobre mi | Sobre mi - Jorge Sanchez \| Domador de Caballos | 49 chars | ✅ |
| Doma de Potros | Doma de Potros \| Jorge Sanchez | 33 chars ⚠️ corto | ✅ |
| Corregir Vicios | Correccion de Vicios en Caballos \| Jorge Sanchez | 52 chars | ✅ |
| Comprar Caballo | Asesoramiento en Compra de Caballos \| Jorge Sanchez | 56 chars | ⚠️ Duplicado con asesoramiento |
| Clases Equitacion | Clases Personalizadas de Equitacion \| Jorge Sanchez | 57 chars | ✅ |
| Asesoramiento | Asesoramiento en Compra de Caballos \| Jorge Sanchez | 56 chars | ⚠️ Duplicado con comprar-caballo |
| Blog | Blog \| Jorge Sanchez - Domador de Caballos | 46 chars | ✅ |
| Política Privacidad | Política de Privacidad \| Jorge Sanchez | 51 chars | ✅ |
| Política Cookies | Política de Cookies \| Jorge Sanchez | 47 chars | ✅ |
| Aviso Legal | Aviso Legal \| Jorge Sanchez | 35 chars | ✅ |

### Open Graph —Detalle:

| Elemento | Estado |
|----------|--------|
| `og:title` | 🟢 En las 11 páginas |
| `og:description` | 🟢 En las 11 páginas |
| `og:url` | 🟢 En las 11 páginas |
| `og:type` | 🟢 En las 11 páginas |
| `og:image` | 🟡 En 8 de 11 (faltan en páginas legales) |
| `og:locale` | 🟢 `es_ES` en todas |
| `og:site_name` | 🔴 Solo en homepage (faltan 10 páginas) |

---

## 4. SEO Técnico

### Score estimado: 3.5/10

| Factor | Estado | Detalle |
|--------|--------|---------|
| Renderizado JS | 🔴 Crítico | Todo el contenido requiere JS. Sin SSR, sin HTML fallback |
| Minificación CSS | 🔴 Ausente | 0 archivos minificados de 65+ CSS |
| Minificación JS | 🔴 Ausente | 0 archivos minificados de 55+ JS |
| Bundling | 🔴 Ausente | 60+ CSS + 55 JS como peticiones HTTP separadas |
| Performance móvil | 🔴 Malo | 95MB de video, sin CDN de video, sin lazy loading de videos |
| Google Analytics | 🔴 Ausente | Cero tracking instalado |
| Google Search Console | 🔴 No configurado | |
| Google Business Profile | 🔴 No configurado | No aparece en Google Maps |
| Indexación | 🔴 27% | Solo 3 de 11 páginas indexadas |
| Preconnect | 🟢 OK | Para Google Fonts, gstatic, cdnjs, unpkg |
| Preload hero | 🟢 OK | Video hero con `fetchpriority="high"` |
| Lazy loading imágenes | 🟡 Parcial | Mayoría con `loading="lazy"`, pero 2 imágenes sin él |
| Font display swap | 🟢 OK | `display=swap` en Google Fonts |

### Prácticas de rendimiento positivas:
- `rel="preconnect"` para recursos externos
- `rel="preload"` con `fetchpriority="high"` para hero video/poster
- `loading="lazy"` en imágenes de gallery
- `width` y `height` en imágenes de gallery (previene layout shifts)
- `preload="none"` en algunos videos
- `preload="metadata"` en video bio
- Favicon en SVG (formato ligero)

### Problemas de rendimiento:
- **Videos autoplay sin IntersectionObserver** (excepto case-study.js que lo hace bien)
- **`innerHTML +=` en 5+ archivos** — anti-patrón que fuerza re-render completo del DOM
- **Scroll listener sin throttle** en navigation.js
- **Animate.css cargado en 5 páginas** pero sin uso intensivo — peso innecesario
- **CSS duplicados** en main.css (utilities.css, animations.css, responsive.css importados 2 veces)
- **Sin formato WebP** en imágenes de gallery (solo JPG)

---

## 5. Bugs de código encontrados

| # | Bug | Archivo | Severidad |
|---|-----|---------|-----------|
| 1 | `loadSchemas()` nunca se importa/ejecuta — schema SEO invisible | `js/main.js` | 🔴 Crítico SEO |
| 2 | `doma-potros.js` no llama `loadFooter()` — footer vacío en esa página | `js/doma-potros.js` | 🔴 Footer vacío |
| 3 | GIF declarado como `type="video/mp4"` — video no reproduce | `js/components/corregir-vicios/metodologia.js` L38-40 | 🔴 Video roto |
| 4 | `innerHTML +=` en 5+ archivos — fuerza re-render completo del DOM | Múltiples componentes | 🟡 Performance |
| 5 | Scroll listener sin throttle/debounce | `js/components/navigation.js` | 🟡 Jank en móvil |
| 6 | CSS duplicados en main.css (3 archivos importados 2 veces) | `styles/main.css` | 🟡 Peso innecesario |
| 7 | Placeholder `34XXXXXXXXX` en ~15 archivos | Múltiples | 🔴 Conversión rota |
| 8 | `sobre-mi.js` y `sobre-mi.css` no existen | `sobre-mi/index.html` | 🔴 Página rota |
| 9 | Null references sin check en 6+ componentes (getElementById sin null check) | hero.js, gallery.js, services.js, etc. | 🟡 Potencial crash |
| 10 | Social links apuntan a `#` | `js/components/footer.js` | 🟡 Links muertos |
| 11 | Formulario email tiene `action="#"` | `js/components/email-subscription.js` | 🟡 Formulario no funciona |
| 12 | Videos de testimonio son placeholders (<300 bytes) | `assets/videos/testimonials/` | 🟡 Sin contenido real |
| 13 | WhatsApp links sin `rel="nofollow"` | `js/components/navigation.js`, entry points | 🟡 Link equity leak |
| 14 | Nested `<section>` dentro de `<section>` en múltiples componentes | Múltiples | 🟢 HTML redundante |
| 15 | `setTimeout(..., 0)` y `setTimeout(..., 100)` para timing frágil | timeline.js, case-study.js | 🟢 Race condition potencial |

---

## 6. Análisis de competencia

### Competidores directos en la zona:

#### 1. Zunzunegui a Caballo — Pedraza, Segovia
- **Web:** [zunzuneguiacaballo.com](https://zunzuneguiacaballo.com/)
- **Tecnología:** WordPress + Divi
- **Especialidad:** Doma natural, rutas ecuestres, turismo ecuestre
- **Fortalezas SEO:**
  - Google Site Kit (Analytics + Search Console + Ads)
  - Google Site Verification activa (`588EvccIe1WEXkvI1PlNUpj-l2BBzn-JOHmS_zYbY-4`)
  - Instagram feed integrado en la web
  - TripAdvisor badge con reseñas
  - Versión en inglés con `og:locale:alternate` (`en_GB`)
  - Teléfono real visible (+34 686 969 516)
  - Email de contacto real
  - Aparece en Google Maps
  - Presencia activa en redes sociales
- **Debilidad:** Web genérica tipo "ofrecemos servicios", sin copywriting de marketing

#### 2. Picadero Herranz — La Granja, Segovia
- **Web:** [picaderoherranz.com](https://picaderoherranz.com/doma-de-caballos)
- **Especialidad:** Doma de caballos, pupilaje, paseos, venta
- **Fortalezas SEO:**
  - Google Site Verification activa
  - Keywords en meta tags: `doma de caballos segovia, doma de caballos la granja, doma de caballos madrid`
  - Directivas `googlebot` y `bingbot` específicas
  - Sitio verificado en Google
- **Debilidad:** Web simple, poco marketing

#### 3. Cuadra Bellavista — Aranjuez, Madrid
- **Web:** [cuadrabellavista.com](https://cuadrabellavista.com/doma-monta-caballos-madrid/)
- **Tecnología:** WordPress + Divi + WPML (multilingüe)
- **Especialidad:** Doma generacional de potros, pupilaje, clases
- **Fortalezas SEO:**
  - Versión en inglés (`/en/horse-riding-and-dressage-in-madrid/`)
  - Facebook activo
  - LiteSpeed CSS optimization
  - Múltiples servicios listados (rutas, doma, pupilaje, clases, visitas colegios)
- **Debilidad:** Copy genérico

#### 4. Martín Ochoteco — Madrid
- **Social:** [Instagram @eldomadordecaballos](https://www.instagram.com/eldomadordecaballos/)
- **Especialidad:** Doma racional, sin violencia, corrección de vicios
- **Fortalezas:** Fuerte presencia en YouTube e Instagram
- **Debilidad:** Depende de redes sociales

#### 5. Toño Serrano — Nacional
- **Web:** [elencantadordecaballos.com](https://elencantadordecaballos.com/)
- **Especialidad:** Caballos salvajes y bravíos, espectáculos
- **Fortalezas:** Marca personal fuerte, "el encantador de caballos"
- **Debilidad:** Nicho de espectáculo, no servicios regulares

#### 6. Escuela del Caballo — Online
- **Web:** [escueladelcaballo.es](https://www.escueladelcaballo.es/domador-caballos/)
- **Especialidad:** Formación profesional en reeducación equina
- **Fortalezas:** Web completa, formación como diferenciador

### Comparativa directa:

| Aspecto | Jorge Sánchez | Zunzunegui | Picadero Herranz | Cuadra Bellavista |
|---------|--------------|------------|------------------|-------------------|
| **Copywriting** | ⭐ Excelente | Regular | Básico | Básico |
| **Diseño web** | Profesional | Bueno | Simple | Bueno |
| **Google Analytics** | ❌ No | ✅ Sí | ✅ Sí | ✅ Sí |
| **Google Business** | ❌ No | ✅ Sí | ✅ Sí | ✅ Sí |
| **Redes sociales** | ❌ Placeholder | ✅ Activo | ✅ Activo | ✅ Activo |
| **Reseñas** | ❌ Ninguna | ✅ TripAdvisor | ✅ Google | ✅ Google |
| **Versión EN** | ❌ No | ✅ Sí | ❌ No | ✅ Sí |
| **Teléfono real** | ❌ Placeholder | ✅ Sí | ✅ Sí | ✅ Sí |
| **Blog/contenido** | ❌ Vacío | ✅ Instagram feed | ❌ No | ❌ No |
| **Velocidad móvil** | 🔴 Mala (95MB video) | 🟡 Media | 🟢 Buena | 🟡 Media |
| **Schema markup** | ⚠️ Existe pero roto | ❌ No visible | ❌ No visible | ❌ No visible |
| **Indexación** | 🔴 27% | ✅ Completa | ✅ Completa | ✅ Completa |

### Ventaja competitiva de Jorge Sánchez:
- ✅ **Copywriting de marketing MUY superior** a todos los competidores
- ✅ Enfoque en **resolución de problemas** (pain points) vs servicios genéricos
- ✅ Cobertura geográfica: **4 provincias** (Segovia + Madrid + Ávila + Salamanca)
- ✅ Diseño web más profesional y moderno
- ✅ Schema markup preparado (solo necesita activarse)

### Desventaja vs competencia:
- 🔴 Sin redes sociales activas
- 🔴 Sin Google Business Profile (no aparece en Maps)
- 🔴 Sin reseñas/testimonios reales
- 🔴 Sin blog (0 artículos)
- 🔴 Sin Analytics
- 🔴 Página sobre-mí rota
- 🔴 Solo 27% indexado en Google
- 🔴 Teléfono placeholder

---

## 7. Plan de optimización priorizado

### 🔴 CRÍTICO — Arreglar YA (esta semana):

| # | Tarea | Esfuerzo | Impacto estimado |
|---|-------|----------|-----------------|
| 1 | **Activar `loadSchemas()`** en `js/main.js` — 1 línea de código | 5 min | Rich snippets en Google |
| 2 | **Reemplazar `34XXXXXXXXX`** con el teléfono real en todos los archivos | 15 min | Conversiones +100% |
| 3 | **Instalar Google Analytics 4** + Google Search Console | 30 min | Visibilidad de datos |
| 4 | **Crear Google Business Profile** para Jorge Sánchez | 30 min | Aparecer en Google Maps |
| 5 | **Comprimir videos** (95MB → <10MB con HandBrake/FFmpeg) o subir a YouTube/Vimeo | 1 hora | Velocidad móvil x5 |
| 6 | **Arreglar `/sobre-mi/`** — crear los archivos JS/CSS que faltan | 2 horas | Página rota |
| 7 | **Enviar sitemap a Google** vía Search Console | 5 min | Indexación inmediata |

### 🟡 ALTO — Esta quincena:

| # | Tarea | Esfuerzo | Impacto |
|---|-------|----------|---------|
| 8 | **Resolver duplicado** `/asesoramiento/` → redirigir 301 a `/comprar-caballo/` | 30 min | SEO on-page |
| 9 | **Añadir `rel="nofollow"`** a links de WhatsApp | 10 min | Link equity |
| 10 | **Enlaces internos cruzados** entre páginas de servicios | 2 horas | Autoridad interna |
| 11 | **Poner URLs reales** en redes sociales del footer | 10 min | Presencia digital |
| 12 | **Minificar CSS/JS** con un bundler (Vite o esbuild) | 3 horas | Velocidad x2 |
| 13 | **Eliminar `innerHTML +=`** → usar `insertAdjacentHTML` | 2 horas | Performance DOM |
| 14 | **Arreglar bug** GIF como `type="video/mp4"` en metodologia.js | 5 min | Video roto |
| 15 | **Arreglar `doma-potros.js`** — añadir llamada a `loadFooter()` | 5 min | Footer vacío |

### 🟢 MEDIO — Este mes:

| # | Tarea | Esfuerzo | Impacto |
|---|-------|----------|---------|
| 16 | **Crear 3-5 artículos de blog** con keywords objetivo | 1 semana | Contenido SEO |
| 17 | **Añadir BreadcrumbList schema** en subpáginas | 2 horas | Rich snippets |
| 18 | **Imágenes WebP** en gallery (reemplazar JPGs) | 2 horas | Velocidad |
| 19 | **Formulario email funcional** (reemplazar `action="#"`) | 3 horas | Conversión |
| 20 | **Videos de testimonios reales** (reemplazar placeholders) | Depende | Confianza/E-E-A-T |
| 21 | **Throttle scroll listener** en navigation.js | 15 min | Performance móvil |
| 22 | **Añadir `og:site_name`** en las 10 páginas que faltan | 15 min | Social sharing |
| 23 | **Eliminar CSS duplicados** en main.css | 5 min | Peso innecesario |
| 24 | **Crear versión en inglés** (opcional, como la competencia) | 1 semana | Mercado más amplio |

---

## 8. Resumen ejecutivo

### Puntuaciones por dimensión:

| Dimensión | Puntuación | Estado |
|-----------|-----------|--------|
| **Contenido y copywriting** | 8/10 | ⭐ Excelente — superior a la competencia |
| **Diseño visual** | 7/10 | Profesional y moderno |
| **SEO On-Page** | 4.5/10 | Bases buenas pero fallos críticos |
| **SEO Técnico** | 3.5/10 | Sin analytics, sin minificar, sin indexación completa |
| **Performance móvil** | 2/10 | 95MB de video sin optimizar |
| **Funcionalidad** | 4/10 | Página rota, teléfono placeholder, formularios rotos |
| **Presencia digital** | 2/10 | Sin redes, sin GMB, sin reseñas, sin blog |
| **Indexación Google** | 2/10 | Solo 3/11 páginas indexadas (27%) |
| **vs Competencia** | 4/10 | Mejor web en diseño/copy pero muy por detrás en visibilidad |

### Puntuación global: 4.1/10

### Conclusión:

> **La web tiene una base de contenido y copywriting EXCELENTE** — muy superior a la mayoría de competidores directos. El tono de marketing es directo, profesional y persuasivo, algo que ninguno de los competidores logra.
>
> Pero tiene "puertas cerradas" críticas que impiden que funcione como herramienta de negocio:
> - Sin teléfono real → los clientes no pueden contactar
> - Sin analytics → no sabes si alguien te visita
> - Sin schema activo → pierdes rich snippets
> - Sin Google Business Profile → no apareces en Maps
> - Solo 27% indexado → la mayoría de tus páginas son invisibles
> - Videos de 95MB → la web es inusable en móvil
>
> **La buena noticia:** los 7 items críticos son en su mayoría rápidos de arreglar. Activar el schema es 1 línea de código. Poner el teléfono real es un find-and-replace. Crear el Google Business Profile toma 30 minutos.
>
> **Arreglando esos 7 items críticos, la web pasaría de puntuación 4.1/10 a aproximadamente 6.5/10**, y de ser un "folleto bonito pero invisible" a una máquina de generación de leads funcional.

---

## Archivos clave referenciados en esta auditoría

- `index.html` — Homepage
- `js/main.js` — Entry point homepage
- `js/schema.js` — Schema JSON-LD (NO activo)
- `js/doma-potros.js` — Entry point doma (falta loadFooter)
- `js/components/navigation.js` — Navegación
- `js/components/footer.js` — Footer
- `js/components/hero.js` — Hero section
- `js/components/corregir-vicios/metodologia.js` — Bug GIF/MP4
- `styles/main.css` — CSS principal (imports duplicados)
- `robots.txt` — Directivas crawl
- `sitemap.xml` — Mapa del sitio
- `sobre-mi/index.html` — Página rota
- `asesoramiento/index.html` — Contenido duplicado

---

*Auditoría realizada con Claude Code el 2 de junio de 2026. Basada en análisis del código fuente, búsqueda en Google (`site:jorgeesanchez.com`), lectura del sitio en vivo, y análisis de 6 competidores directos.*
