# Home V2 — PROGRESS

Rama: `feat/home-v2`. No se hace merge a main ni se despliega a producción desde esta rama.

## Hecho
- Datos: `src/data/projects.ts` contiene el inventario tipado. Solo se publican proyectos con evidencia: ConectaPlay, Fuera del Molde, Upsteppers y La Locura Bar. Un guard de build impide publicar Pley y ConectaPlay a la vez, y Duarte's queda marcado como audiovisual y sin publicar.
- Copy ES/EN: `src/i18n/home.ts`, tomado del blueprint.
- Estilos V2: `src/styles/home.css`, con Inter Tight e Instrument Serif vía fontsource.
- Componentes en `src/components/home/`: SiteHeader (nav nueva, menú móvil en `<dialog>`, ES/EN), Hero, Projects (carrusel con scroll-snap), Manifesto, Services (4 filas), Signature (#experiencia, estático y con una captura real), Method (timeline), About, Faq (acordeón accesible), Contact y Footer.
- Las páginas `/` y `/en/` están recompuestas. Se mantienen el SEO, el JSON-LD (el FAQ ahora sale del copy), el GTM diferido, `data-event` y el CTA de WhatsApp del hero (`data-event-location="hero"`).
- Extras: `src/pages/404.astro` (noindex) y `@astrojs/sitemap` con alternates hreflang. El 404 se excluye del sitemap, se eliminó `public/sitemap.xml` y `robots.txt` ahora apunta a `sitemap-index.xml`.
- Verificación:
  - El build pasa y no hay overflow horizontal en 390, 768 ni 1536 px.
  - No hay enlaces internos rotos.
  - Lighthouse local (ES): móvil 95–100 / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100.
  - El header es transparente sobre el hero y se vuelve sólido al pasar el hero.

- Copy alineado con `plan-v2.md` (plan de Marketing), revisión del 4 nov 2026:
  - Cambian el title y la meta de `/` y `/en/`, la bajada del hero, las descripciones de los 4 proyectos, los servicios (tiendas, apps, plataformas), las respuestas de FAQ sobre costo y plazos ("desde COP 600.000 / USD 200", 2–4 y 6–12 semanas) y la ubicación de "Sobre mí", que ahora dice Villavicencio.
  - Upsteppers queda como pedidos por WhatsApp con pago por transferencia (Nequi, Daviplata, Bancolombia), sin pasarela. Se ajustaron `projects.ts`, `es.ts`, `en.ts`, `llms.txt` y `llms-full.txt`. Ya no se dice "integración de pasarelas de pago": el texto pasa a "Pedidos por WhatsApp o pagos en línea". También se quitó la "pasarela integrada" de Fuera del Molde, que no está confirmada.
  - Precio de Duarte's: se revisaron el repo (src, public, docs, historial git) y el build, y no aparece. No se debe publicar.

## Pendiente
- Retrato real de Oscar para el Hero y Sobre mí; ahora hay un placeholder punteado.
- Páginas `/proyectos/{slug}`. Por ahora las tarjetas enlazan al sitio externo y "Ver todos" ancla a #proyectos.
- Más capturas reales de ConectaPlay para convertir la sección #experiencia en tabs.
- Borrar los componentes V1 que ya no se usan (`src/components/*.astro`: Nav, Hero, CaseStudies, etc.) tras confirmarlo.
- Preview de Cloudflare Pages: verificar que la rama genera un deploy de preview.

## Decisiones
- Superficies según los mockups de escritorio. Hero en naranja; proyectos, firma y footer en oscuro; el resto en paper o ivory.
- Se eliminaron elementos de los mockups sin respaldo: métricas falsas, teléfonos inventados, el icono de YouTube y la foto de laptop. Statum, Pley y Óptica Alemania no aparecen porque están sin publicar.
- #experiencia es estática con la captura real de ConectaPlay, sin pestañas falsas.
- Los botones de servicios abren WhatsApp con `data-event=services_{id}`.

- Se mantiene el H1 de los mockups ("Ideas que funcionan."). El H1 SEO de plan-v2 ("Webs y plataformas a medida para negocios que quieren crecer") se usa como base de la bajada; queda pendiente de decisión.

## Dudas abiertas
- ¿H1 del mockup o el de plan-v2?
- Duarte's: plan-v2 lo trata como landing web en Bay Area, pero el inventario lo da como trabajo audiovisual. Sigue sin publicar hasta aclararlo.
- ConectaPlay: plan-v2 lo describe como reservas para complejos deportivos, y #experiencia muestra el flujo del jugador (la captura real disponible).
- ¿Hay foto/retrato profesional para el hero?
- ¿Se puede publicar Statum u Óptica Alemania (demo)? ¿Hay evidencia?
- ¿Pley o ConectaPlay? Hoy está ConectaPlay como producto propio.
- ¿Deseas páginas de caso por proyecto?

## Fase 2 (2026-11-04)

### Hecho
- H1 nuevo «Webs y plataformas a medida para negocios que quieren crecer» + tagline «Ideas que funcionan.» (ES/EN).
- Componente `Portrait` (placeholder elegante; pasar `src` para foto real).
- Páginas: /proyectos/ (Clientes / Productos propios / Conceptos), casos /proyectos/[slug]/ (ES/EN), /precios/, /diseno-web-villavicencio/, /paginas-web-negocios-latinos-usa/ y equivalentes EN.
- Duarte's publicado como cliente web (marketing/contenido con aliado), sin precio.
- Email hola@oscardev.co; sitemap con hreflang es-CO/en/x-default; schema por página (CreativeWork, OfferCatalog, Service, BreadcrumbList, FAQPage).
- Eliminados componentes V1 y src/i18n/es.ts, en.ts.
- Preload de fuentes woff2 (CLS móvil en casos 0.23 → 0).
- Lighthouse móvil: home 100/100/100/100, caso Óptica 96/100/100/100, caso Duarte's 97/100/100/100; resto 100s.

### Pendiente
- Foto real de Oscar (Portrait `src`).
- Merge a main / producción (lo decide Oscar).

### Decisiones
- Sin métricas ni testimonios inventados; conceptos con badge «Concepto» y rel=nofollow.
- Abogados: dominio correcto abogadosbucaramanga.com (abogadoslobo.com es el sitio viejo del cliente).

### Dudas abiertas




> Dudas de Fase 2 resueltas en Fase 3: rol del hermano en ConectaPlay, condiciones de pago, La Locura y Fuera del Molde.

## Fase 3: auditoría de Marketing (rama feat/home-v2)

### Hecho
- Schema ProfessionalService:
  - horario lunes a sábado 8:00–18:00 y `telephone` +57 318 020 9851;
  - areaServed: Villavicencio, Colombia y EE. UU.;
  - `founder` y `knowsLanguage` en lugar de `provider` e `inLanguage`.
- sameAs y footer con Instagram, TikTok, Facebook, LinkedIn y GitHub.
- Footer con NAP: WhatsApp, horario y ciudad.
- Marca unificada como «OscarDev».
- hreflang `es` en lugar de `es-CO`, también en el sitemap.
- Concepto lume con ciudad (Bogotá).
- Nuevas páginas con SEO por página, en el sitemap con hreflang:
  - /servicios/ y 6 páginas de servicio, en ES y EN (/en/services/…);
  - /contacto/ y /en/contact/.
- Header, footer y servicios de la home enlazan a las nuevas páginas.
- «Desde 2020 / más de 5 años», también en llms.txt y llms-full.txt.
- llms.txt y llms-full.txt reescritos: NAP, servicios, casos (URL del caso → sitio del cliente), productos propios y conceptos.
- ConectaPlay: Oscar es el desarrollador e hizo toda la programación; su hermano es socio del proyecto.
- Fuera del Molde eliminado por completo: datos, imagen, borrador del caso, sitemap y llms. En Sobre mí solo aparece «Frontend & Mobile en Grupo Tecnológico CATO (2020-2025)», en ES y EN.
- La Locura Bar: caso ampliado con lo visible en lalocurabar.com.co:
  - horario y planes;
  - carta con precios y calculadora de cuenta;
  - reservas por WhatsApp;
  - versión en inglés.
  No incluye métricas.
- /precios: bloque «Pagas cuando ves tu web terminada» (pago al entregar; en algunos proyectos, en dos partes a 1–2 meses). Se añadió a la FAQ en ES y EN. No se indican rondas de revisión.
- Lighthouse (móvil y escritorio) en servicios, contacto y sus versiones EN: 100/100/100/100.

### Decisiones
- 6 servicios según plan-v2.
- La página de contacto no tiene formulario porque no hay backend y no promete tiempo de respuesta.
- H1 de la home: la auditoría no propone otro; ya coincide con plan-v2.

## Fase 4: ajustes previos a producción (aprobado por Oscar: publicar sin foto)

### Hecho
- /contacto sin formulario: solo WhatsApp y hola@oscardev.co. Respondo el mismo día hábil (ES, EN y llms).
- Nuevos H1 y subtítulo del Home en ES y EN; se redujo el tamaño del H1 para que los CTA queden en el primer pantallazo.
- Solo «desde 2020»: se quitó «más de 5 años» del sitio y de los llms.
- Plazos reales: 2–4 semanas (landing y web) y 6–12 semanas (apps y plataformas). Una app tipo Uber o un marketplace se cotiza aparte.
- «Pagas cuando ves tu web terminada. No te pido anticipo» solo en landing pages. En apps y plataformas: «Forma de pago: la acordamos por escrito antes de empezar».
- Medios de pago: Nequi, Daviplata, Bancolombia, Nu y Bre-B, en el schema y en el copy. Se quitaron «Wire transfer» y las comisiones de pasarela genéricas.
- ConectaPlay sin torneos (no existe esa función): solo reservas, pagos y panel. El hermano aparece solo como socio.
- Enlaces internos: Villavicencio → /servicios/diseno-web-pymes/; precios y latinos-usa → /servicios/landing-pages/. El H2 de landing-pages ahora es «Caso Duarte's…».
- Se mantiene la línea de CATO en Sobre mí y en llms-full.
- Merge de feat/home-v2 a main y deploy de producción.

## Publicación en producción (2026-11-05)

- Merge normal (`--no-ff`, sin force push ni PR) de `feat/home-v2` a `main`:
  - `f65c8a2`: rediseño completo. Cloudflare Pages desplegó bien, pero el CI de GitHub (`astro check`) falló por un parámetro `url` sin tipo en `astro.config.mjs`.
  - `35aec14` (rama): arreglo del CI con un tipo JSDoc (`/** @param {string} url */`).
  - `39bf9aa`: segundo merge con el arreglo. Cloudflare Pages y el CI (`validate`) en verde.
- Verificación en vivo en https://oscardev.co:
  - Sin `x-robots-tag` y con meta robots `index, follow`. El noindex queda solo en la 404.
  - 200 en `/`, `/en/`, `/servicios/`, `/proyectos/`, `/precios/` y `/contacto/`. Una ruta inexistente devuelve un 404 real.
  - `sitemap-index.xml` (38 URLs), `llms.txt` y `llms-full.txt` responden bien.
  - El H1 nuevo está en vivo en ES y EN, con todas las correcciones de la Fase 4: no aparece «torneos», hay pago sin anticipo solo en landings, plazos reales, la línea de CATO, ConectaPlay con el hermano como socio, los medios de pago y la respuesta el mismo día hábil.
- Lighthouse de la Home en producción: 100/100/100/100 en móvil (LCP 0,9 s) y en escritorio (LCP 0,3 s), CLS 0.
- Capturas de producción en `/workspace/home-v2-compare/prod/` (fuera del repo).

### Pendiente
- `www.oscardev.co` no existe (NXDOMAIN). Hay que decidir si se crea el registro con un redirect 301 a `https://oscardev.co`.
- Falta la foto real de Oscar.
- Falta el perfil de Google Business.

## Hotfix SEO (2026-11-05)

- `robots.txt` ya apuntaba a `https://oscardev.co/sitemap-index.xml`. No hay `sitemap.xml` en `public` ni en el build, pero en vivo `/sitemap.xml` seguía sirviendo el sitemap viejo. Se agregó `public/_redirects` con `/sitemap.xml /sitemap-index.xml 301`.
- Apps móviles en EN (`/en/services/mobile-apps/`) decía «2–4 weeks» y «no upfront deposit». Se cambió a «Typical delivery: 6–12 weeks. Payment terms: agreed in writing before we start.», igual que en ES (que ya decía 6–12 semanas). Los demás plazos no se tocaron.
- Se quitaron de este archivo las listas de pendientes duplicadas. La lista vigente es la de «Publicación en producción».

## fix/og-y-seo-por-pagina (2026-11-28, aprobado por Oscar vía NEXUS: rama + preview, sin merge)

### Hecho
- `og:image` y `og:image:alt` por página:
  - `BaseLayout` acepta `ogImage` y la nueva prop `ogImageAlt` (por defecto, la imagen y el alt de marca de siempre); `PageShell` las pasa.
  - Los casos (`CasePage`) usan su propia portada real (ya en el repo), recortada en el build a 1200×630 con `getImage` (jpeg, `position: top`), y su `coverAlt` como alt. No se añadió ningún archivo de imagen al repo.
  - Casos con imagen propia: Óptica Alemania, Abogados Lobo, Duarte's, Upsteppers y La Locura (ES y EN).
  - **ConectaPlay conserva la imagen por defecto**: su única captura real es un mapa casi vacío con «Saltar» (se vio en la prueba). La prop está cableada; `ogFromCover: false` en `projects.ts` marca la excepción. Cuando haya mejores capturas, basta quitar ese flag.
  - Home, servicios, precios, contacto, landings locales y /proyectos/ siguen con `/og-image.png` (no hay imagen específica adecuada; la prop ya está disponible vía `PageShell`/`BaseLayout`).
  - El `image` del schema ProfessionalService sigue siendo la imagen de marca (no cambia por página).
- Sitemap: `lastmod` en las 38 URLs = fecha del último commit del build (`git log -1`), con `SITEMAP_LASTMOD` como override y fecha de build si no hay git. Es el mismo valor para todas las URLs: no es la fecha de edición de cada página.
- HTML público sin comentarios: se quitaron los de desarrollo («Real photo: pass src…» en Hero y About, el bloque «Vendor-neutral event layer» de Analytics) y los de Google Tag Manager (pasan a comentarios de Astro; el script y el noscript no cambian).
- Test nuevo `pnpm test:dist` (`scripts/check-seo-dist.mjs`, se ejecuta tras el build y ahora forma parte de `pnpm validate`/CI): sin comentarios HTML en ningún `.html`, og:image absoluta y existente en `dist`, alt presente, casos con imagen propia (salvo los marcados), `lastmod` válido en todas las URLs del sitemap.
- Verificación local: `astro check` 0 errores; build OK (39 páginas); `test:dist` OK.

### Pendiente
- og:image específica para home, servicios, precios, contacto y landings (hace falta una imagen real adecuada; hoy se mantiene la de marca).
- Mejor imagen social para ConectaPlay (capturas reales, a la espera de Oscar).
- Decidir si el og-image de marca (muestra una persona con estética de render) se reemplaza por foto real cuando exista.
- `lastmod` por página (hoy global).

### Decisiones
- Recorte en build a 1200×630 de portadas existentes en vez de usar las 1440×900 sin recorte, para que coincida con `og:image:width/height`.
- El `lastmod` global refleja el despliegue, no la edición de cada página.

### Dudas abiertas
- ¿Se acepta usar las portadas de los clientes como tarjeta social? (son las mismas imágenes que ya se muestran en el sitio.)

## fix/medicion-cta (2026-11-28, aprobado por Oscar vía NEXUS: rama + preview, sin merge)

### Hecho
- El evento `portfolio_cta_click` ya no envía el correo completo.
  - Antes (producción, probado con clics reales): `label: "hola@oscardev.co"`, `destination: "mailto:hola@oscardev.co"`.
  - Ahora: `label: "[email]"` (si el texto visible es el correo; los botones con texto normal, como «Enviar un correo», conservan su texto), `destination: "mailto:@oscardev.co"` (solo dominio) y campo nuevo `destination_type: "email"`.
  - Un teléfono (`tel:`) enviaría `destination: "tel:"` y el número del texto visible como `[phone]`.
  - WhatsApp: `destination` = enlace de negocio sin query ni hash (`https://wa.me/message/…`; el texto prellenado ya no viaja) y `destination_type: "whatsapp"`.
  - Si el clic ocurre antes de que Cloudflare decodifique el correo (href `/cdn-cgi/l/email-protection#<hex>`), se detecta y no se reenvía el hex.
  - Otros destinos: `internal` / `external` (externos sin query).
  - Se mantienen `event`, `cta_type`, `location`, `label` y `destination` (los triggers y variables de GTM existentes siguen valiendo).
- La lógica vive en `src/scripts/cta-event.js` (función pura). `Analytics.astro` la inserta en línea (sin cargar un archivo extra; se quitan los `export` al incrustarla) y el evento personalizado `oscar-dev:event` y Plausible usan el mismo payload ya limpio.
- Pruebas:
  - `pnpm test` (`tests/cta-event.test.mjs`, 9 casos con `node:test`; entra en `pnpm validate`/CI).
  - `pnpm test:cta-e2e [baseUrl]` (Playwright, clic real en correo y WhatsApp en `/contacto/` y `/`, falla si aparece una dirección de correo en el payload). Pasó en local; ver URL de preview en el reporte.
- No se tocó Cloudflare ni la ofuscación de correo (decisión de Oscar: se queda).

### Pendiente
- Confirmar en GTM/GA4 que `portfolio_cta_click` llega y que no hay variables que dependan del correo en `label`/`destination` (requiere sesión de Google).
- Registrar `destination_type` como dimensión en GA4 si se quiere reportar por tipo.

### Decisiones
- Se envía el dominio del correo (no el usuario) para poder distinguir el canal sin datos personales.

### Dudas abiertas
- ¿Se quiere quitar también el texto prellenado de WhatsApp del `destination` (ya hecho) o enviarlo como parámetro aparte? Hoy se omite.

## fix/hero-contraste (2026-11-28, aprobado por Oscar vía NEXUS: rama + preview, sin merge)

### Hecho
- La segunda línea del H1 del hero («Villavicencio, Colombia y EE. UU.», cursiva serif) pasa de `#FFF3E2` a `#5A2800` sobre el naranja `#F29A2E`.
  - Contraste antes: **2,03:1** (falla el mínimo de 3:1 de WCAG para texto grande; el `text-shadow` oscuro que lo compensaba no cuenta para la métrica).
  - Contraste después: **5,43:1** (cumple AA también para texto normal, 4,5:1).
  - Se retiró el `text-shadow` (era un parche para el texto claro).
  - El H1 y su texto no cambian (mismo markup y copy en ES y EN). Medido con Playwright en 390 y 1280 px.
  - Los demás textos del hero (eyebrow, línea 1, tagline, descripción, botón) ya estaban en `#121214`: 8,41:1.
- El color queda en el token `--hero-accent` dentro de `.hero` (`src/styles/home.css`).
- Test `tests/contrast.test.mjs` (`pnpm test`, ahora dentro de `pnpm validate`/CI): falla si el contraste del token con `--orange` baja de 4,5:1 o si la regla vuelve a un color fijo o a `text-shadow`. Se comprobó que falla con el color anterior.

### Pendiente
- Si se rehace el hero (V2/V3, retrato real), conservar el requisito de ≥ 4,5:1 para cualquier cursiva sobre naranja.
- Contacto: el mockup lo muestra naranja con «en mente?» crema (falla igual); en producción es marfil con cursiva marrón y no se toca.

### Decisiones
- Marrón oscuro `#5A2800` (mantiene el carácter cálido de la cursiva) en vez de negro `#121214`, que habría igualado la línea 1 y perdido el contraste tipográfico.

### Dudas abiertas
- ¿Prefiere negro puro (8,41:1) en vez de marrón (5,43:1)? Es un cambio de una variable.

## feat/404-v2 (2026-11-28, aprobado por Oscar vía NEXUS: rama + preview, sin merge)

### Hecho
- 404 nueva según el mockup `oscar_dev_fuera_de_ruta_404.png`: fondo oscuro, «ERROR / 404», «Parece que nos salimos **de la ruta.**», párrafo del mockup, «404.» gigante en naranja con arco y cruz, botones «Volver al inicio» y «Explorar proyectos», y pie con «Oscar Dev.» + «Diseño, desarrollo y contenido digital.» + redes.
  - Se usan las fuentes y tokens del sitio (Inter Tight / Instrument Serif, `--ink`, `--orange`, `--ivory`) y el `SiteHeader` existente (nav, cambio de idioma y menú móvil).
  - Las redes son las del sitio (Instagram, TikTok, Facebook, LinkedIn, GitHub, WhatsApp). **Sin YouTube**: el mockup lo trae pero no hay canal.
  - El WhatsApp del 404 anterior pasa al icono del pie (conserva `data-event`).
- Versión EN en `src/pages/en/404.astro` («Looks like we went **off the route.**», «Back to home», «Explore projects»). Ambas páginas comparten `src/components/pages/NotFound.astro`.
  - El texto EN es una traducción mía del mockup; conviene que Oscar la apruebe.
- **/en/xx muestra la 404 EN**: Cloudflare Pages sirve el `404.html` más cercano subiendo por el árbol de directorios (doc oficial «Serving Pages › Not Found behavior»). Astro emite `en/404/index.html`, y Pages solo reconoce un archivo llamado `404.html`, así que una mini-integración en `astro.config.mjs` (hook `astro:build:done`) lo mueve a `dist/en/404.html` y elimina `dist/en/404/`. Verificado en el preview: `/en/no-existe-xyz` y `/en/projects/xx/` responden 404 real con la página EN; las rutas no `/en/` responden 404 con la ES. La URL literal `/en/404` responde 200 (con noindex), igual que `/404` hoy en producción.
- Se mantiene 404 real (HTTP 404, lo sirve Pages para rutas inexistentes), `noindex, follow` y fuera del sitemap (el filtro existente `!page.includes('/404')`).
- Test `pnpm test:404` (`scripts/check-404-dist.mjs`; entra en `pnpm validate`/CI): existen `404.html` y `en/404.html`, `lang` correcto, noindex, un solo `<h1>`, landmark main, sin enlaces a YouTube, no existe `en/404/index.html` (queda `en/404.html`), el sitemap no contiene /404.
- `astro check` 0 errores; build OK.

### Pendiente
- Nada técnico; falta la revisión visual de Oscar.
- `/404` (la URL literal) sigue respondiendo 200 con noindex, como hoy; no es una ruta enlazada ni está en el sitemap. No se fuerza para no depender de reglas del hosting.

### Decisiones
- Un solo componente para ES y EN en vez de detección de idioma por JavaScript: el HTML ya sale en el idioma correcto y funciona sin JS.
- Se conservan las fuentes del sitio en vez de la tipografía geométrica del mockup.

### Dudas abiertas
- ¿Se aprueba la traducción EN del mockup?
- ¿Se quiere un botón de WhatsApp visible (como en la 404 anterior) además de los dos del mockup?

## feat/404-ajustes — rama 15 del brief (2026-11-28, sin merge)

Sale de `feat/404-v2` (9fa3d42); no modifica esa rama. Referencias: #86 (desktop), #103 (móvil).

### Hecho
- «404.» más grande (móvil hasta ~33vw; desktop ~19vw, máx. 16rem, sin cortar el punto) con dos círculos concéntricos y líneas finas horizontal/vertical tipo retícula + la cruz «+», como #86/#103.
- Móvil: botones «Volver al inicio» y «Explorar proyectos» a ancho completo y apilados (#103); pie apilado.
- Pie: el wordmark de texto «Oscar Dev.» pasa a ser el **logo actual** (`logo-oscar-dev.webp`, decisión de Oscar: mantener el logo) y el lema queda «Diseño y desarrollo digital.» / «Digital design and development.» (se quita «contenido digital», que no es un servicio publicado). Sin YouTube.
- `scripts/check-404-dist.mjs` también falla si aparece «contenido digital».
- Se mantienen 404 real, noindex, ES/EN y el icono de WhatsApp del pie.

### Dudas (siguen abiertas de feat/404-v2)
- Aprobación de la traducción EN y si se quiere un botón de WhatsApp visible.

### Conflictos esperados
- Ninguno con la cadena de la home (toca solo `NotFound.astro` y el script de 404). Fusionar después de `feat/404-v2` (es su continuación directa).

### Respuestas de Oscar (28 nov 2026, 9:35 pm) aplicadas aquí
- **Texto EN de la 404: aprobado** tal cual («Looks like we went off the route.»).
- **Botón de WhatsApp visible** en ES («Escríbeme por WhatsApp») y EN («Message me on WhatsApp»), junto a los otros dos CTA, con el enlace corto de siempre (`whatsappUrl`) y medido: `data-event="whatsapp_click" data-event-location="404_cta"` (el icono del pie sigue midiendo con `location=404`). Copys reutilizados de la página de contacto, no inventados. `scripts/check-404-dist.mjs` exige ahora el CTA medido en las dos 404.

## fix/integracion-lanzamiento (29 nov 2026, 12:55 am, opción B aprobada por Oscar vía NEXUS: solo vista previa, sin merge a main)
Rama creada desde main 714d664. Integra, en este orden, fix/og-y-seo-por-pagina 3269ac6 (fast-forward), fix/medicion-cta d2894fa, fix/hero-contraste 89b3e11 y feat/404-ajustes 11db968 (que contiene feat/404-v2). Cada conflicto se resolvió combinando los dos lados, sin quitar nada:
- `package.json`: `validate` = `pnpm check && pnpm test && pnpm build && pnpm test:dist && pnpm test:404`. Se conservan `test` (cta y hero), `test:cta-e2e` (cta), `test:dist` (og) y `test:404` (404).
- `src/components/Analytics.astro`: se mantiene la lógica de cta (`cta-event.js?raw` incrustado; payload sin correo, con `destination_type`) y el comentario de og dentro del frontmatter, para que el HTML no lleve comentarios.
- `astro.config.mjs`: se unen los imports (`execSync` de og; `cpSync`, `rmSync`, `existsSync` y `fileURLToPath` de la 404). Quedan juntos `lastmod` (og) y la integración `nested-404-html` para `en/404.html`.
- `docs/PROGRESS.md`: se conservan todas las secciones de las 4 ramas.
- Validate completo en verde: astro check 0 errores, tests 11/11, build de 40 páginas, check-seo-dist y check-404-dist.
- Sin corregir en esta rama (van en el pulido, todavía no aprobado): el canonical de la 404 apunta a /404/ y /en/404/.
