# Seguimiento SEO - Jorge Sánchez Domador de Caballos

**Inicio:** 28 de marzo de 2026
**Última actualización:** 28 de marzo de 2026

---

## Estado General

| Categoría | Estado | Progreso |
|-----------|--------|----------|
| SEO Técnico Crítico | ✅ Completado | 90% |
| SEO Técnico Alta Prioridad | ✅ Completado | 100% |
| Schema Markup | ✅ Completado | 100% |
| SEO Local/GBP | ⏳ Pendiente | 0% |
| Contenido E-E-A-T | ⏳ Pendiente | 0% |

> **Nota:** SEO Técnico Crítico al 90% porque falta corregir el número de WhatsApp (placeholder pendiente de dato real).

---

## Registro de Cambios

### Semana 1 - SEO Técnico Crítico

---

#### ✅ Commit 1: sitemap.xml + robots.txt
**Fecha:** 28/03/2026

**¿Qué se hizo?**
Se crearon dos archivos nuevos en la raíz del proyecto:
- `sitemap.xml` — Mapa del sitio XML con las 11 URLs del proyecto (home, 5 servicios, sobre-mi, blog, 3 legales). Cada URL lleva prioridad (1.0 para home, 0.9 servicios, 0.8 blog/sobre-mi, 0.3 legales) y frecuencia de cambio.
- `robots.txt` — Permite el acceso a todos los crawlers (`User-agent: * / Allow: /`) e incluye la directiva `Sitemap:` apuntando al sitemap.xml.

**¿Por qué es importante?**
Sin sitemap, Google tiene que descubrir las páginas por sí solo rastreando enlaces. Con el sitemap le damos un mapa completo del sitio para que indexe todas las páginas de forma eficiente. El robots.txt confirma a los bots que pueden rastrear todo y les dice dónde está el sitemap. Es lo primero que Google busca al llegar a un dominio.

**¿Qué efecto tiene en el posicionamiento?**
- Indexación más rápida y completa de todas las páginas
- Google conoce la estructura del sitio desde el primer rastreo
- Las prioridades orientan a Google sobre qué páginas son más importantes

---

#### ✅ Commit 2: Favicon + H1s
**Fecha:** 28/03/2026

**¿Qué se hizo?**
- Se creó `favicon.svg` — Icono SVG con la letra "J" en blanco sobre fondo verde corporativo (#164e36). Es el icono que aparece en la pestaña del navegador.
- Se añadió `<link rel="icon" href="favicon.svg" type="image/svg+xml">` en las 11 páginas HTML del sitio.
- Se verificó que todas las páginas ya tenían H1 correctos (inyectados por los componentes JavaScript en las páginas de servicio y escritos directamente en el HTML de blog y legales). No fue necesario crear H1s nuevos.

**¿Por qué es importante?**
- **Favicon**: Aparece en la pestaña del navegador, en los marcadores y en los resultados de Google (mobile). Da profesionalidad y mejora el CTR (porcentaje de clics) en las SERPs porque el usuario reconoce visualmente la marca.
- **H1**: Es la etiqueta de encabezado principal. Google la usa para entender el tema central de cada página. Cada página debe tener exactamente un H1 con la keyword principal. Ya estaban correctos.

**¿Qué efecto tiene en el posicionamiento?**
- El favicon aparece junto al nombre del sitio en Google mobile → mayor reconocimiento de marca
- Los H1 bien definidos ayudan a Google a entender la relevancia de cada página para sus keywords objetivo

---

#### ✅ Commit 3: Canonical URLs + Open Graph + Twitter Cards
**Fecha:** 28/03/2026

**¿Qué se hizo?**
Se añadieron tres bloques de meta tags en las 11 páginas:

1. **Canonical URL** (`<link rel="canonical" href="...">`) — Cada página declara su URL canónica (ej: `https://jorgeesanchez.com/doma-de-potros/`).

2. **Open Graph** — Meta tags para controlar cómo se ve la página al compartirse en redes sociales:
   - `og:title` — Título que aparece en la vista previa
   - `og:description` — Descripción corta
   - `og:url` — URL de la página
   - `og:type` — Tipo de contenido (website)
   - `og:image` — Imagen de vista previa (poster.webp para servicios, sin imagen para legales)
   - `og:locale` — Idioma (es_ES)

3. **Twitter Cards** — Para vista previa en Twitter/X:
   - Páginas de servicio → `summary_large_image` (imagen grande)
   - Páginas legales → `summary` (sin imagen, más discreto)

**¿Por qué es importante?**
- **Canonical**: Evita problemas de contenido duplicado. Si Google encuentra la misma página con diferentes URLs (con/sin www, con/sin barra final), el canonical le dice cuál es la "oficial". Sin canonical, Google puede repartir la autoridad entre varias versiones de la misma página.
- **Open Graph**: Cuando alguien comparte un enlace en Facebook, WhatsApp o LinkedIn, estos tags controlan el título, descripción e imagen que aparecen. Sin OG, la red social extrae lo que puede y suele quedar mal.
- **Twitter Cards**: Igual que OG pero específico para Twitter/X.

**¿Qué efecto tiene en el posicionamiento?**
- Canonical evita dilución de autoridad por URLs duplicadas
- OG y Twitter Cards no posicionan directamente, pero mejoran el CTR social → más tráfico → más señales de usuario → mejor posicionamiento indirecto

---

#### ✅ Commit 4: Preconnect CDNs
**Fecha:** 28/03/2026

**¿Qué se hizo?**
Se añadieron directivas `<link rel="preconnect">` en las 11 páginas para establecer conexiones anticipadas con los servidores externos que usa el sitio:
- `fonts.googleapis.com` — Para la solicitud de Google Fonts
- `fonts.gstatic.com` — Para la descarga de los archivos de fuente (con `crossorigin`)
- `cdnjs.cloudflare.com` — Para Animate.css (solo en páginas de servicio que lo usan)
- `unpkg.com` — Para Lucide Icons

**Nota:** El WhatsApp sigue con el placeholder `34XXXXXXXXX` pendiente de recibir el número real.

**¿Por qué es importante?**
Cada vez que el navegador necesita un recurso de un servidor externo, tiene que hacer 3 pasos antes de descargar nada: resolución DNS → conexión TCP → negociación TLS (HTTPS). Esto puede tardar 100-300ms por servidor. Con preconnect, el navegador hace estos 3 pasos en cuanto carga la página, antes de necesitar los recursos. Cuando llega el momento de descargar la fuente o el icono, la conexión ya está lista.

**¿Qué efecto tiene en el posicionamiento?**
- Reduce el tiempo de carga percibido (especialmente en móvil)
- Mejora Core Web Vitals (LCP, FCP) → factor de ranking directo en Google
- Google premia las páginas rápidas con mejor posicionamiento

---

#### ✅ Commit 5: Accesibilidad + Schema LocalBusiness
**Fecha:** 28/03/2026

**¿Qué se hizo?**

**Accesibilidad (en home, páginas de servicio y blog — NO en legales):**
- Se envolvió el contenido principal en `<main id="contenido-principal">` — El landmark semántico que indica a lectores de pantalla y a Google dónde está el contenido principal de la página.
- Se añadió un "skip link" (`<a href="#contenido-principal" class="skip-link">Saltar al contenido</a>`) — Un enlace invisible que solo aparece cuando un usuario de teclado pulsa Tab. Permite saltar directamente al contenido sin tener que pasar por toda la navegación.
- Se añadió el CSS del skip link en `styles/components.css` — Oculto por defecto (position: absolute; top: -100%), visible solo con foco de teclado (:focus → top: 16px).

**Schema LocalBusiness (en `js/schema.js`):**
Se corrigió el schema JSON-LD existente con datos reales:
- **Antes:** URL genérica (`tu-dominio.com`), imagen placeholder, sin dirección completa
- **Ahora:**
  - `url`: `https://jorgeesanchez.com`
  - `image`: `https://jorgeesanchez.com/assets/images/heroes/poster.webp`
  - `description`: Descripción real del negocio
  - `address`: Segovia, Castilla y León, ES
  - `areaServed`: Segovia, Madrid, Ávila, Salamanca
  - `email`: jorgeesanchezji@gmail.com
  - `telephone`: Pendiente de número real

El schema ya incluía el catálogo de servicios (doma, corrección, asesoramiento, clases) y un FAQPage con 8 preguntas frecuentes.

**¿Por qué es importante?**
- **`<main>`**: Google usa los landmarks HTML5 para entender la estructura de la página. El contenido dentro de `<main>` se considera el contenido principal, separado de navegación y pie de página.
- **Skip link**: Es un requisito de accesibilidad WCAG 2.1 (criterio 2.4.1). Google valora la accesibilidad como señal de calidad.
- **Schema LocalBusiness**: Son datos estructurados que Google lee directamente para entender que se trata de un negocio local. Con estos datos, Google puede mostrar "rich results" (resultados enriquecidos): mapa, horarios, teléfono, servicios, etc. Es fundamental para SEO local.

**¿Qué efecto tiene en el posicionamiento?**
- Schema LocalBusiness → posibilidad de aparecer en el Knowledge Panel de Google y en el Pack Local (mapa con 3 resultados)
- FAQPage schema → posibilidad de que las preguntas frecuentes aparezcan directamente en los resultados de búsqueda (desplegables)
- Accesibilidad → señal de calidad para Google, mejora experiencia de usuario

---

## Checklist de Tareas

### 🔴 Crítico (Esta semana)
- [x] Crear sitemap.xml
- [x] Crear robots.txt
- [x] Añadir favicon
- [x] Añadir H1 a todas las páginas (ya existían en JS)
- [ ] Corregir WhatsApp (pendiente de número real)
- [x] Añadir canonical URLs

### 🟠 Alta Prioridad (Semana 2)
- [x] Open Graph tags
- [x] Twitter Cards
- [x] Preconnect CDNs
- [x] Landmark main
- [x] Skip link

### 🟡 Media Prioridad (Semana 3-4)
- [x] Schema LocalBusiness
- [x] Schema FAQPage (ya existía en schema.js)
- [ ] Ampliar meta descriptions
- [ ] Optimizar imágenes

### 🟢 Baja Prioridad (Mes 2)
- [ ] Lazy loading imágenes
- [ ] Cache headers (configuración servidor)
- [ ] Compresión imágenes WebP

---

## Métricas de Seguimiento

| Métrica | Inicio | Semana 1 | Semana 2 | Semana 4 | Mes 3 |
|---------|--------|----------|----------|----------|-------|
| Puntuación Auditoría | 30/100 | pendiente re-audit | - | - | - |
| sitemap.xml | ❌ | ✅ | - | - | - |
| robots.txt | ❌ | ✅ | - | - | - |
| H1 en todas las páginas | ❌ | ✅ | - | - | - |
| Canonical URLs | ❌ | ✅ | - | - | - |
| Open Graph | ❌ | ✅ | - | - | - |
| Schema LocalBusiness | ❌ | ✅ | - | - | - |
| WhatsApp correcto | ❌ | ⏳ | - | - | - |

---

## Notas y Observaciones

### 28/03/2026
- Auditoría inicial completada con SquirrelScan
- Puntuación global: 30/100 (Grade F)
- Principales problemas detectados: sin sitemap, sin H1 (para crawlers estáticos), sin canonical, sin OG tags
- Contenido cargado vía JS (el crawler estático no detecta H1s ni contenido, pero funciona bien en navegador real y Googlebot sí ejecuta JS)
- **Sesión de implementación:** 5 commits realizados cubriendo SEO técnico crítico + alta prioridad + schema
- **Pendiente:** número real de WhatsApp para reemplazar placeholder en ~15 archivos (index.html, sobre-mi, navigation.js, footer.js, schema.js, 4 JS de página, componentes de tarifa y precios)

---

*Actualizar este archivo después de cada commit*
