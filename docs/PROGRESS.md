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
- Falta la foto real de Oscar.
- Falta el perfil de Google Business.
- Search Console (propiedad oscardev.co + sitemap) y confirmación de recepción en GA4 (G-4GJ9T2SLLQ / GTM-5L5Z4KV6): pendientes de sesión de navegador con Google.

### Cloudflare www (2026-11-06, verificado en vivo)
- CNAME `www` → `oscardev.co` proxied; redirección 301 `https://www.oscardev.co/` → `https://oscardev.co/` (conserva ruta/query); Always Use HTTPS; apex 200.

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

## feat/home-ritmo-fondos — rama 1 del brief de mockups (2026-11-28, Oscar vía NEXUS: rama + preview, sin merge)

Referencia: `BRIEF_DEV_MOCKUPS.md` §3.1 y la maqueta maestra #5 (`Oscar_Dev_Home_Desktop_Vista_Continua_V1.png`). Sale de `origin/main`.

### Hecho
- Ritmo de fondos de la home como en #5: 04 Servicios pasa a **oscuro**, 05 «Una idea en acción» pasa a **claro** y 06 Método pasa a **oscuro con brillo cálido** (degradados radiales naranja/marrón sobre `--ink`). 03 Filosofía, 07 Sobre mí y 08 FAQ siguen claros. El CTA final (09) se cambia en la rama 2 (`feat/cta-final-footer`).
- Colores de cada sección reajustados para su fondo nuevo (filas de servicios, pasos del recorrido, línea de tiempo del método, «Resultado» en naranja como en #5).
- Líneas de cierre al pie de sección (componente `SectionClose.astro`, decorativo, `aria-hidden`): Filosofía «Soluciones digitales con propósito ——— Oscar Dev» y Método «Oscar Dev / Diseño y desarrollo independiente ··· Decisiones claras · Soluciones bien construidas» (textos de #5; EN traducido por mí).
- Círculos concéntricos tenues de textura en Servicios y Método (`.rings`).
- Test `tests/home-rhythm.test.mjs` (`pnpm test`, entra en `pnpm validate`): fondos por sección y contraste AA de los pares de color usados (ivory/muted-dark/orange sobre ink; ink/muted-light/orange-ink/#3b3631 sobre paper).
- Auditoría de contraste con Playwright de todos los textos de la home: las secciones cambiadas pasan AA. Los únicos fallos son los mismos que en producción (cursiva del H1 en el hero, que arregla `fix/hero-contraste`, y el placeholder «OG» del retrato, que se va con la foto).

### Pendiente
- El solape redondeado de la franja de proyectos sobre el hero se hace con el hero V3 (rama 8), para no tocar el hero aquí.
- Detalles de Servicios (micro-etiquetas, pie con CTA) → rama 4; Método en lista vertical → rama 5.

### Decisiones
- «Seguir los mockups» = seguir el ritmo de #5 (decisión 12 del brief).
- Copy sin cambios: solo piel.

### Conflictos esperados
- `package.json` (script `test`) choca de forma trivial con `fix/medicion-cta` y `feat/404-v2`, que también añaden scripts. `docs/PROGRESS.md`: cada rama añade su sección al final.

## feat/home-servicios-oscuro — rama 4 del brief (2026-11-28, sin merge)

Sale de `feat/home-ritmo-fondos` (rama 1), porque 04 Servicios ya es oscuro allí. Referencias: #71 (desktop), #8/#101 (móvil).

### Hecho
- Titular partido como en el mockup: «Lo que puedo construir *contigo.*» (mismo texto; antes la cursiva era «construir contigo.»). EN: «What I can build *with you.*».
- Filas: «01 /» en sans naranja, título con la segunda parte en cursiva naranja y punto final («Sitios web *profesionales.*», «Tiendas *online.*», «Aplicaciones *web y móviles.*», «Plataformas *a medida.*»; en desktop la cursiva baja a una segunda línea como en #71), línea vertical entre título y descripción y micro-etiqueta en mayúsculas espaciadas.
- Micro-etiquetas = las de la maqueta maestra #5 (Presencia digital · Comercio electrónico · Productos digitales · Gestión y operación). **No** se usan las de #71 («SEO», «PWA», «Integraciones», «Automatizaciones») porque no son servicios publicados.
- Intro a la derecha con raya naranja (#71). La columna «Soluciones / Estrategia / Resultados» deja de mostrarse en esta sección (no está en el mockup; el texto sigue en `home.ts`).
- Pie de sección «Diseño y desarrollo digital · Oscar Dev» + enlace «Hablemos de tu proyecto ↗» a WhatsApp (`data-event="whatsapp_click"`, `data-event-location="services_footer"`).
- Descripciones: se mantienen las de producción (más concretas que las del mockup).
- Test ampliado (`tests/home-rhythm.test.mjs`); auditoría de contraste con Playwright de la sección: 0 textos bajo AA en 390 y 1280.

### Dudas
- ¿Se quiere medir el nuevo enlace del pie (`services_footer`) como un CTA más en GA4? Ya lleva `data-event`.

## feat/home-metodo-oscuro — rama 5 del brief (2026-11-28, sin merge)

Sale de `feat/home-servicios-oscuro` (rama 4). Referencias: #5/#83 (desktop) y #63 (móvil, versión izquierda).

### Hecho
- 06 Método pasa de 4 columnas con círculos a **lista vertical** sobre el fondo oscuro cálido de la rama 1: título a la izquierda («De una conversación a una *solución real.*»), raya naranja, intro y nota al pie «Menos incertidumbre. / Más claridad en cada paso.» (texto de #5; EN traducido por mí). Arriba a la derecha «De principio a fin» (#5).
- Cada paso: número grande en cursiva serif (01 naranja, el resto gris cálido #8A8178, 5,3:1 sobre `--ink`), punto sobre la línea guía, título, texto y «Resultado: …» en naranja. Mismo copy de producción.
- Móvil: una columna con la línea guía a la izquierda (como #63).
- Test ampliado; auditoría de contraste de la sección con Playwright: 0 textos bajo AA en 390 y 1280.

### Decisiones
- No se usan las variantes #76/#49 (con cifras «+x%»).
- No se añaden los iconos por paso de la variante derecha de #63.

## feat/cta-final-footer — rama 2 del brief (2026-11-28, sin merge)

Sale de `feat/home-metodo-oscuro` (cadena 1 → 4 → 5 → 2) para que `home.css` no choque entre ramas. Referencias: #73/#1 (desktop) y #2/#59/#50 (móvil).

### Hecho
- 09 CTA final pasa de crema con círculo naranja a **banda naranja completa** con arcos finos, «Oscar Dev · Contacto» arriba a la derecha y la marca «Diseño, desarrollo / y soluciones digitales» abajo a la derecha (textos de #1).
- «¿Qué tienes *en mente?*»: la cursiva va en **marrón `--accent-on-orange` #5A2800 (5,43:1 sobre naranja)**, no en crema como el mockup (~2:1). Es el mismo valor que `--hero-accent` de `fix/hero-contraste`: al fusionar ambas se puede unificar el token.
- Botón principal negro «Cuéntame tu proyecto ↗» (WhatsApp, ancho completo en móvil como #2) y se **conserva** el secundario «Enviar un correo» de producción.
- Footer en 4 columnas como #1: marca (logo actual + descripción del mockup + «Villavicencio, Meta · Colombia»), Explorar (Inicio, Proyectos, Servicios, Precios, Sobre mí, Preguntas frecuentes, Contacto y, separadas, las 2 landings locales), Contacto (Cuéntame tu proyecto, WhatsApp con el número real, correo, horario) y En redes (Instagram, TikTok, Facebook, LinkedIn, GitHub como enlaces de texto). **Sin YouTube.** Se mantienen todos los datos NAP y enlaces de producción; «WhatsApp Business» sin número del mockup se sustituye por el número real.
- Afecta también a las páginas internas (el CTA y el footer son el componente compartido `Contact.astro`).
- Todos los `data-event` siguen (final_cta, footer, footer_nap, social_click).
- Test ampliado; auditoría de contraste con Playwright: CTA y footer sin textos bajo AA en 390 y 1280.

### Decisiones
- No se pone «Colombia · Trabajo remoto» ni «Diseño con intención» del mockup: lo primero no está confirmado; se usa la ciudad real del NAP.

### Dudas
- ¿Se mantiene el botón «Enviar un correo» en la banda (el mockup solo tiene WhatsApp)? Lo dejé porque producción lo tiene y se mide.

## feat/home-faq-ajuste — rama 6 del brief (2026-11-28, sin merge)

Sale de `feat/cta-final-footer` (última de la cadena 1 → 4 → 5 → 2 → 6). Referencias: #117 (desktop), #3/#12 (móvil). No se usan #116/#16 (otro set de preguntas).

### Hecho
- Columna izquierda: «Hablemos / *claro.*» en dos líneas, raya, intro y nota al pie «Menos dudas · Más claridad» (desktop); «Antes de empezar» arriba a la derecha (textos de #117/#5; EN traducido por mí).
- Números 01–06 en sans (marrón `--orange-ink` para mantener AA sobre crema; el mockup usa naranja claro), botón circular «+» que cambia a «−» al abrir.
- Pie de la lista: «¿Tienes otra pregunta? / Podemos hablar de tu caso.» + «Cuéntame tu proyecto ↗» a WhatsApp (conserva `data-event-location="faq"`; el botón negro de la columna izquierda pasa a este enlace, como en el mockup).
- Respuestas: las largas y verificadas de producción (COP 600.000 / USD 200, plazos), sin cambios. JSON-LD FAQ sin cambios (sale del mismo copy).
- Test ampliado; auditoría de contraste con Playwright: 0 textos bajo AA en 390 y 1280.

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

## feat/home-hero-v3 — rama 8 del brief (2026-11-28, sin merge)

Sale de `feat/home-faq-ajuste` (punta de la cadena 1 → 4 → 5 → 2 → 6) con `fix/hero-contraste` fusionada dentro (merge local a452c9d, sin tocar main), para heredar el token `--hero-accent`. Referencias: #124 (desktop) y #45 (móvil, único hero móvil).

### Hecho
- **Foto definitiva** (Oscar, 28 nov 9:19 pm): `opcion_A_foto_real.jpg` → `src/assets/oscar/hero-oscar.jpg`. Para cambiarla basta con reemplazar ese archivo o la importación en **`src/config/hero.ts`** (una sola constante `heroPhoto` + `heroPhotoAlt`).
- `<Picture>` de `astro:assets` con **AVIF y WebP** en 360/540/720/864 px y `sizes` responsive; `loading="eager"` + `fetchpriority="high"` (es el LCP). Alt descriptivo y real: «Oscar García, desarrollador web, con sudadera negra y los brazos cruzados sobre un fondo oscuro» (EN igual). **Sin degradados ni overlays** sobre la foto (test que lo vigila).
- Composición V3: «Ideas que *funcionan.*» enorme como línea visual (`<p class="display">`), y el **H1 SEO se mantiene** («Páginas web, tiendas y sistemas de reservas para negocios en *Villavicencio, Colombia y EE. UU.*»), más pequeño, justo debajo (opción a del brief §3.1). Siguen el párrafo, los dos botones y «Scroll para explorar».
- La cursiva «funcionan.» y la del H1 van en `--hero-accent` #5A2800 (5,43:1 sobre naranja), no en crema como el mockup (~2:1). Auditoría de contraste del hero con Playwright: 0 textos bajo AA en 390 y 1280.
- Retrato con esquinas superiores redondeadas, apoyado sobre la franja «Proyectos destacados» (desktop a la derecha; móvil a ancho completo bajo los botones, máx. 26rem de alto). La franja sigue mostrando solo proyectos reales (Óptica, Abogados Lobo, ConectaPlay), no Statum/Pley.
- EN: «Ideas that *work.*».

### Pendiente
- Sobre mí (rama 9) sigue con el placeholder «OG»: usar la misma foto dos veces en la home se ve repetido; falta un segundo recorte/foto vertical o el OK de Oscar para reutilizarla.
- `og-image.png` (imagen social por defecto) no se cambia aquí (ver `fix/og-y-seo-por-pagina`).

### Conflictos esperados
- Con `fix/hero-contraste`: ninguno (ya fusionada aquí). Fusionar esta rama al final de la cadena.

### Hero móvil: franja en el primer pantallazo (2026-11-28, 9:32 pm, pedido de NEXUS)
- *Art direction* con `<picture>`: en < 640 px se sirve un recorte 4:5 de la misma foto (cara y hombros, `src/assets/oscar/hero-oscar-mobile.jpg`, constante `heroPhotoMobile` en `src/config/hero.ts`); en pantallas mayores, la foto 3:4 completa. AVIF + WebP generados con `getImage` y JPEG de respaldo. Sin degradados ni overlays.
- Móvil a una columna para el texto (eyebrow, «Ideas que funcionan.», **H1 SEO intacto**, párrafo) y última fila con los dos botones a la izquierda y el retrato a la derecha apoyado sobre la franja, como #45.
- Medido con Playwright (viewport × 844 px): las miniaturas de la franja terminan a 697 px (360), 720 px (375), 725 px (390) y 728 px (414). La franja completa (título, 3 miniaturas y nombres) entra en el primer pantallazo. Botones sin solaparse con la foto desde 360 px. Contraste del hero: 0 textos bajo AA.

### Rama 9 `feat/home-sobre-mi-foto` (desde feat/home-hero-v3) — 28 nov 2026, 9:40 pm
- Oscar (9:35 pm): **reutilizar la foto A** en «Sobre mí». `About.astro` pasa `heroPhoto`/`heroPhotoAlt` (misma constante que el hero, `src/config/hero.ts`) a `<Portrait>`; `<Picture>` AVIF/WebP, `loading="lazy"` (está bajo el pliegue). Sin overlays. Copy sin cambios (2020, línea de CATO).
- Oscar aprobó también el **ritmo de fondos** y el botón **«Enviar un correo»** del CTA final (ramas 1 y 2): sin cambios de código.
- Test nuevo en `tests/home-rhythm.test.mjs`. Contraste de la sección: 0 textos bajo AA.
### Hero móvil más cerca de #45 (2026-11-28, 9:45 pm, observación del inventario)
- El retrato quedaba pequeño (140×175 px). Ahora en < 640 px es **grande y a sangre por la derecha** (sin radio a la derecha, ~47 % del ancho, 185×258 px a 390), ocupa las filas de la descripción y los botones, y **se apoya directamente sobre la franja** (sin hueco). Recorte móvil más alto: `hero-oscar-mobile.jpg` 786×1100 (cara hasta los brazos cruzados). Sin degradados ni overlays; H1 SEO intacto.
- Primer pantallazo (alto 844): miniaturas de la franja terminan en 727 (360), 714 (375), 723 (390) y 720 px (414); los nombres de proyecto, en ~790 px. Sin scroll horizontal; botones sin solaparse con la foto desde 360 px; 0 textos bajo AA.
- Diferencia restante con #45: allí la foto es un recorte sin fondo que invade la zona del texto; aquí la foto tiene su fondo oscuro, así que va en su propia columna (no se superpone al texto, por contraste y por la regla de no tapar la foto).
- Escritorio (#124: foto en tarjeta): sin cambios hasta que Oscar decida.
- «Una idea en acción» en blanco en capturas de página completa: es **lazy-load**, no un fallo (la imagen tiene `loading="lazy"`; al hacer scroll carga, 665 px de ancho natural, verificado en la preview). Además, la captura actual de esa rama (`conectaplay.png`, onboarding antiguo) es casi blanca. Se reemplaza al integrar `feat/proyectos-decisiones` (portada nueva con 3 pantallas reales de la app).
## feat/proyectos-decisiones — datos de proyectos según las decisiones de Oscar (2026-11-28, sin merge)

Sale de `origin/main`. Es la parte de «proyectos» del brief que no depende de diseño nuevo (datos y capturas); el carrusel con dispositivos (rama 7) y el mosaico con filtros (rama 11) quedan pendientes.

### Hecho
- **ConectaPlay** sigue como producto propio publicado y «en operación» (nunca «en desarrollo»). «Pley» era su nombre anterior: no se publica como proyecto aparte.
- **Stack de ConectaPlay** (confirmado por Oscar): ficha «Ionic + Angular · NestJS · PostgreSQL» + «Infraestructura: Hetzner + Coolify», y dos viñetas nuevas en «Cómo está hecha» (ES/EN). También en `llms-full.txt`. No se añadió PostGIS ni Cloudflare (no los confirmó).
- **Statum**: tarjeta de texto en /proyectos («En desarrollo», sector «Gestión electoral») dentro de Productos propios, en un bloque aparte «En desarrollo». No hay captura, URL ni descripción confirmadas: la tarjeta dice «Plataforma en desarrollo. Publicaré capturas y detalles cuando esté lista.» El sector viene del mockup: confirmar.
- **Los Ángeles Glamping** (y el resto de conceptos): etiqueta «Concepto / demo» (antes «Concepto»), en tarjetas, badge y JSON-LD.
- **Fuera del Molde**: no es proyecto propio. Queda en Sobre mí: «Frontend & Mobile en Grupo Tecnológico CATO (2020-2025), donde participé en el frontend de Fuera del Molde» (EN igual) y en `llms-full.txt`.
- **Abogados Bucaramanga**: ya estaba publicado como «Abogados Lobo» con enlace a https://abogadosbucaramanga.com (el sitio se titula «Abogados de Familia en Bucaramanga · Abogados Lobo»). No se duplica; se renovó su captura.
- **Capturas reales** (Playwright, sitios en vivo, 28 nov 2026, 1440×900, JPEG optimizado): portadas nuevas de Óptica Alemania y Abogados Lobo.
- **Año de inicio**: no hay «2019» en el sitio; ya decía «desde 2020». Test que lo vigila.
- Test `tests/projects-decisions.test.mjs` (`pnpm test`, entra en `pnpm validate`).

### Capturas tomadas y NO publicadas (en `/workspace/oscar-dev-shots/v2/capturas/`)
- `cp-landing.png` / `cp-landing-4x3.png` (conectaplay.co): los teléfonos del landing dicen **«Pley»** y muestran cifras de demo («$480K», «82 %»). Publicarla contradice la regla Pley/ConectaPlay; queda a decisión de Oscar (o actualizar el landing).
- `cp-app-paso1..3.png` (app.conectaplay.co, onboarding real: «Encuentra tu próximo partido», «Reserva tu cupo en segundos», «Llega y juega»): sirven para el recorrido de 3 estados de la rama 10 y el caso (rama 14). Las fotos del onboarding son de la propia app.
- `optica-home.png`, `abogados-home.png`.

### Dudas
- ¿Statum es producto propio o de un cliente? ¿Sector «Gestión electoral» correcto? ¿Hay URL o capturas?
- ¿Mostrar «Abogados Lobo» como «Abogados Bucaramanga»? Hoy el título es el de la firma.
- ¿«Concepto / demo» para todos los conceptos o solo para Glamping? Lo apliqué a todos por coherencia.

### Conflictos esperados
- `package.json` (script `test`) y `src/styles/home.css` (bloque añadido al final) con la cadena de la home; `src/i18n/home.ts` (línea `career`) no la toca ninguna otra rama.

### Respuestas de Oscar (28 nov 2026, 9:35 pm) aplicadas aquí
- **Portada ConectaPlay**: captura real de la app (https://app.conectaplay.co), no del landing. La parte pública de la app (antes de iniciar sesión) son el splash y tres pantallas de onboarding; la portada `src/assets/projects/conectaplay-app.jpg` (1600×1200) compone esas tres pantallas reales sobre fondo oscuro. **Las pantallas internas (partidos, reservas, panel) piden iniciar sesión → no se capturaron ni se intentaron credenciales**. Si Oscar quiere una portada con pantallas internas, debe pasarlas él o dar una cuenta demo. Se quitó `conectaplay.png` (la de «Pley»/cifras demo).
- **Statum**: producto propio en desarrollo, sin enlace. La tarjeta dice «Producto propio» / «Producto propio en desarrollo…». Se retiró «Gestión electoral» (venía del mockup, no confirmado).
- **Abogados Lobo**: se mantiene el nombre.
- **«Concepto / demo»**: confirmado para todos los conceptos (ya era la etiqueta única de la sección).
- Tests: `tests/projects-decisions.test.mjs` cubre portada y Statum.

### Rama 7 `feat/home-carrusel-proyectos` (desde feat/home-sobre-mi-foto + cherry-pick de feat/proyectos-decisiones) — 28 nov 2026, 10:10 pm
- Base: `feat/home-sobre-mi-foto` + cherry-pick de los 2 commits de `feat/proyectos-decisiones` (conflictos solo en `home.css`/`PROGRESS.md` por bloques añadidos al final; resueltos conservando ambos).
- Tarjetas con **composición de dispositivo** (#79/#62): portátil dibujado en CSS con la captura real dentro (Óptica, Abogados Lobo, Duarte's, Upsteppers, La Locura, Riplai) y, para ConectaPlay, **dos teléfonos con pantallas reales del onboarding público** de app.conectaplay.co (`src/assets/projects/conectaplay-onboarding-1..3.jpg`, nuevo campo `phoneShots`). Solo marcos CSS; ninguna imagen generada.
- **Statum** al final del carrusel: tarjeta de solo texto «Producto propio · En desarrollo», **sin enlace** ni captura.
- Barra de progreso **segmentada** (un segmento por tarjeta, se encienden las visibles) y en móvil a todo el ancho, como #62. Flechas sin cambios (ya existían).
- No se usan Los Ángeles Glamping (concepto, no proyecto) ni las etiquetas del mockup («Contenido digital», «Concept demo»): se mantienen las reales (Sitio web / Web app, Cliente / Producto propio).
- Test nuevo `tests/carousel.test.mjs`.

### Rama 11 `feat/proyectos-lista-v2` (desde feat/home-carrusel-proyectos) — 28 nov 2026, 10:20 pm
- **Hero oscuro** (#36/#53) con el mismo H1 SEO («Proyectos reales, decisiones explicadas») y composición de dispositivos con **capturas reales** (portátil con Óptica + teléfonos con el onboarding público de ConectaPlay). `PageHero` acepta `dark`.
- Sección «Explora por *categoría.*» (#29/#33/#28) con **filtros funcionales** (botones `aria-pressed`, región `aria-live` con el recuento; sin JS se ve todo): Todos · Sitios web · Aplicaciones · Tiendas online · Productos propios · Conceptos. **Sin «Contenido»** (no hay proyecto de contenido publicado; Duarte's es web) y «Conceptos» en lugar de «Concept Demos». Las categorías vacías se ocultan solas. `/proyectos/#conceptos` y `#productos` aplican el filtro.
- **Mosaico** de tarjetas anchas (texto a la izquierda, dispositivo a la derecha) en 2 columnas en escritorio y horizontales compactas en móvil, con etiqueta honesta (Cliente / Producto propio / En desarrollo / Concepto / demo). Riplai (no sale en el mockup) usa el mismo patrón. Statum: tarjeta sin enlace. Conceptos: bloque propio dentro de la sección, con su aviso de «no comisionados».
- **No** se incluye Fuera del Molde (sale en #29/#33; no es proyecto propio). Las fotos del mockup (coche, modelo) no se usan: solo capturas reales.
- Contraste: 0 textos bajo AA a 390 y 1280. Test nuevo `tests/projects-page.test.mjs`.

### Rama 10 `feat/home-signature-conectaplay` (desde feat/proyectos-lista-v2) — 28 nov 2026, 10:30 pm
- «Una idea en acción» pasa al **recorrido de 3 etapas** de #74/#6: sección clara, texto y CTA a la izquierda; a la derecha tarjeta oscura «ConectaPlay / Recorrido» con «Etapa 01 / 03», pestañas `01 Descubrir · 02 Elegir · 03 Inscribirse` (patrón ARIA tabs, flechas de teclado), teléfono, pie con la etapa actual y flechas ‹ ›; debajo, segmentos, «Explorar el caso ↗» (al caso de ConectaPlay) y la leyenda.
- **Cada etapa usa una pantalla real del onboarding público** de app.conectaplay.co (sin sesión): Descubrir = «Encuentra tu próximo partido», Elegir = «Reserva tu cupo en segundos», Inscribirse = «Llega y juega». Leyenda honesta: «Pantallas reales del onboarding público de ConectaPlay». **Nada del interior de la app** (requiere sesión) y nada de la UI inventada del mockup («Hola, Oscar», avatares, partidos demo). Se quita la frase del mockup «Visualización conceptual…».
- Si faltara una pantalla real por etapa, la sección no se renderiza. Sin JS se ven las 3 etapas apiladas.
- Pestañas «Jugadores / Propietarios» (#88): **no** (requieren capturas de propietario; pendiente de sesión de Oscar).
- Contraste: 0 textos bajo AA (390 y 1280). Test nuevo `tests/signature.test.mjs`.
- Nota de copy: los pasos (Descubrir/Elegir/Inscribirse) y sus descripciones son los de producción; las pantallas son de onboarding, así que ilustran cada etapa pero no son la pantalla exacta de esa función dentro de la app.

### Estado de 16, 17 y 3 (28 nov 2026, 10:40 pm)
- **16 `feat/casos-restantes`: no iniciada.** El brief la condiciona a 13 y 14 («aplicar el mismo patrón visual… solo tras aprobar Óptica y ConectaPlay»). Ese patrón todavía no existe: 13 está en espera y 14 depende de la sesión de propietario.
- **17 `feat/paginas-internas-sistema`: no iniciada.** El brief la deja para «después de aprobar la home y 1 página interior». Su alternativa barata (cabecera/CTA/footer compartidos) **ya está en vigor**: todas las páginas internas usan `SiteHeader` y `Contact` (CTA naranja + footer de 4 columnas, rama 2), y `PageHero` acepta `dark` desde la rama 11. Si Oscar aprueba /proyectos v2, el siguiente paso es poner `dark` en los heros de /precios, /contacto, servicios y landings.
- **3 `feat/marca-cabecera`: no se hace** (Oscar mantiene el logo).

### Orden de merge sugerido (cadena actual)
1. `fix/og-y-seo-por-pagina` → `fix/medicion-cta` → `fix/hero-contraste`; `feat/404-v2` → `feat/404-ajustes`.
2. `feat/home-ritmo-fondos` → `feat/home-servicios-oscuro` → `feat/home-metodo-oscuro` → `feat/cta-final-footer` → `feat/home-faq-ajuste` → `feat/home-hero-v3` → `feat/home-sobre-mi-foto`.
3. `feat/home-carrusel-proyectos` (incluye por cherry-pick `feat/proyectos-decisiones`: no hay que mergear esa por separado) → `feat/proyectos-lista-v2` → `feat/home-signature-conectaplay`.
   Cada rama contiene a la anterior: mergear la última equivale a mergear toda la cadena 2–3.
### Portada ConectaPlay con el detalle del partido (28 nov 2026, 10:30 pm)
- Oscar entregó capturas reales de app.conectaplay.co con su cuenta de jugador (`/workspace/web_propia/conectaplay_capturas/recortes/`) y pidió el **detalle del partido** como pantalla principal. Nuevos assets: `conectaplay-detalle-1.jpg` (foto de la cancha, título, precio, fecha, cupos 4/18) y `conectaplay-detalle-2.jpg` (mapa, organizador, política de cancelación), recortes 421×702 de las capturas (solo encuadre: se quitó la barra de scroll y la barra inferior «Partido no disponible»; no se editó ningún dato).
- La portada `conectaplay-app.jpg` pasa a: onboarding «Encuentra tu próximo partido» | **detalle del partido (centro, grande)** | detalle 2.
- **No** se usan `jugador_billetera` ni `jugador_perfil` (saldo, pagos, correo), ni home/Mis partidos (vacías), ni equipos (muestra «Torneos disponibles», módulo retirado).
- Visible en la captura (no editado): la etiqueta roja «Cancelado» junto a «Abierto», y el organizador «Owner User / Dueño de cancha». Los jugadores aparecen solo como iniciales A–D sin fotos (no hay nombres completos ni fotos de terceros).
- **Carrusel/mosaico (rama 7):** `phoneShots` de ConectaPlay = detalle del partido (1), detalle 2 y onboarding 1; las tarjetas muestran los dos primeros (el detalle es el protagonista). Se retiran del repo los onboarding 2 y 3 (ya no se usan). Teléfonos CSS con proporción 3:5 para no recortar las capturas. Test: el detalle es la primera pantalla y nunca se importan capturas de billetera/perfil.
- **Recorrido (rama 10):** Descubrir = onboarding «Encuentra tu próximo partido» · **Elegir = detalle del partido** (lugar, fecha, precio, cupos: coincide con el texto «Consultar el detalle…») · **Inscribirse = detalle 2** (mapa, organizador y política de cancelación «gratuita hasta 4 horas antes / reembolso a tu billetera»). Nuevo campo `journey` en `projects.ts` (índices de `phoneShots`). Leyenda: «Pantallas reales de la app ConectaPlay (app.conectaplay.co): onboarding y detalle de un partido.»

### Rama 14 `feat/caso-conectaplay-narrativa` (desde feat/home-signature-conectaplay) — 28 nov 2026, 10:55 pm
- `CasePage` usa la nueva `CaseNarrative` cuando el caso tiene narrativa (`src/data/caseNarratives.ts`); los demás casos siguen con el diseño anterior (rama 16 pendiente).
- Estructura del brief §3.5: **01 Hero** oscuro (#37/#54) con «ConectaPlay. *La cancha también se organiza.*», «Nuestra plataforma para complejos deportivos.», lead de producción, datos Tipo · Área · **Estado: En operación** (no «En desarrollo»), botones «Explorar el caso» / «Visitar ConectaPlay» y dos teléfonos con **capturas reales** (detalle del partido al frente, onboarding detrás). **02 Punto de partida** (#93/#58): reto de producción + Jugadores / Propietarios + cierre «…Estaba en conectarlas.». **03 Decisión de producto** (#65): tarjetas Jugadores / Propietarios con las viñetas de producción, pastilla ConectaPlay, 3 puntos y el modelo sin mensualidad. **04 Así se vive** (#11): solo vista **Jugadores** con 3 pantallas reales (onboarding, detalle, detalle 2). **05 Tecnología** (#46/#110): Ionic + Angular, NestJS, PostgreSQL, Wompi, Astro + infraestructura Hetzner · Coolify; resultado y nota de tiendas de producción. **06 Siguiente proyecto** (#68): «Las buenas ideas no terminan *aquí.*», Duarte's con su captura real (sin la mascota) y bloque «El siguiente puede ser *el tuyo.*» con el CTA de producción (en oscuro, porque la banda naranja del cierre va justo debajo).
- SEO: el `<title>` y la descripción no cambian; el H1 pasa a «ConectaPlay. La cancha también se organiza.» y la frase con palabras clave («Nuestra plataforma para complejos deportivos») queda justo debajo.
- **Huecos documentados (no publicados):** vista de propietarios / panel (sin capturas: pestaña «Propietarios» de #88 sin hacer); PostGIS y Cloudflare (salen en #46, no confirmados); métricas (ninguna); mascota de Duarte's (#68, falta permiso).
- **Para revisar antes de producción:** en las capturas se ve el organizador «Owner User / Dueño de cancha» (parece un nombre genérico o de prueba) y la etiqueta «Cancelado» junto a «Abierto» en el detalle del partido. No hay nombres completos ni fotos de otros jugadores (solo iniciales A–D).
- Contraste: 0 textos bajo AA (390 y 1280, ES y EN). Test nuevo `tests/case-conectaplay.test.mjs`.

### Hero de escritorio a sangre (#124) — 28 nov 2026, 11:05 pm (decisión de Oscar, 10:53 pm)
- ≥1024 px: la foto A deja de ser una tarjeta. Va a sangre: pegada al borde derecho de la ventana (también por encima de 1680 px), sin esquinas redondeadas, y apoyada en la franja de proyectos (entra 1,75rem por debajo de la esquina redondeada de la franja). `object-fit: cover`, encuadre 50% 18% (cara y brazos cruzados a 1280×800).
- Sin degradados ni overlays: ningún texto queda encima de la foto. El H1 SEO no cambia. Contraste AA: 0 fallos a 390 y 1280.
- Mismos AVIF/WebP responsive (`sizes` pasa a 47vw en escritorio). Límite: el original mide 864 px de ancho, así que a 1920 px se muestra a ~1050 px (un poco ampliada). Si Oscar tiene la foto A en mayor resolución, basta con reemplazar `src/assets/oscar/hero-oscar.jpg`.
- Móvil (<640 px) sin cambios: la franja empieza en y≈585 a 390×844.

### Rama 13 `feat/caso-optica-narrativa` (desde feat/caso-conectaplay-narrativa) — 28 nov 2026, 11:20 pm
- Decisiones de Oscar (10:53 pm): etiqueta **«Cliente»**; se nombra **Sanity** como el administrador con el que el equipo de Óptica cambia las fotos y los videos; **no** se publica «Sin un sitio web propio»; capturas reales del sitio en vivo autorizadas.
- `CaseOptica.astro` + `opticaNarrative` (en `caseNarratives.ts`), activado desde `CasePage` solo para `optica-alemania`. Estructura del brief §3.5: **01 Hero** oscuro (#34/#35): «Óptica Alemania. *La atención también empieza antes de llegar.*», debajo la frase SEO de producción («Una web que explica la salud visual y lleva a la cita.»), lead, chips Sitio web institucional · Responsive · Proyecto entregado, ficha Relación: Cliente · Sector · Ubicación, portátil + teléfono con la captura real del inicio. **02 El desafío** (#39): «La confianza ya existía. *Faltaba un lugar para contarla.*», contexto y reto de producción + 3 datos (Una sede en Barzal · Servicios poco conocidos · Consultas con contexto); sin la foto generada. **03 La solución** (#91): 3 puntos (Información bien organizada · Experiencia adaptable · Multimedia administrable con Sanity). **04 El trabajo en acción** (#40): pestañas accesibles Inicio / Nosotros / Servicios / Procedimientos / Contacto (WAI-ARIA tabs, ←/→/Inicio/Fin, flechas anterior/siguiente, contador 01/05; sin JS se ven las 5) con las 5 capturas reales en un portátil CSS. **05 La entrega** (#10): píldora «Proyecto entregado», 3 columnas (cinco páginas · audiovisual administrable · información y contacto), Tecnología Astro · Sanity y la línea de resultado de producción («No publico cifras…»). **06 Siguiente proyecto**: Abogados Lobo + «El siguiente puede ser *el tuyo.*» con el CTA de producción.
- Capturas: Playwright sobre https://opticaalemania.co el 28 nov 2026 a 1440×900 (escritorio) y 390×844 @2x (móvil). Sin editar. Originales en `/workspace/web_propia/optica_capturas/`; optimizadas en `src/assets/projects/optica/` (86–160 KB; Astro genera AVIF/WebP). Las fotos de personas que aparecen son las que publica el propio sitio del cliente.
- `<title>` y descripción sin cambios. Contraste AA: 0 fallos a 390 y 1280 (ES y EN). Test nuevo `tests/case-optica.test.mjs`.
- **Huecos documentados:** sin métricas (política del cliente); sin foto de ambiente (#39/#64 son generadas); en móvil el recorrido muestra el portátil (las capturas móviles de las 5 páginas ya están en la carpeta de originales, por si se quieren usar); bloque #44/#109 «Siguiente caso: Óptica Alemania» sigue sin usarse (el siguiente de ConectaPlay es Duarte's).

### Rama 12 `feat/servicios-pestanas` (desde feat/caso-optica-narrativa) — 28 nov 2026, 11:40 pm
- Oscar aprobó (10:56 pm) **4 pestañas**: Sitios web (Landing pages + Webs para pymes) · Tiendas (Tiendas online) · Apps (Apps móviles) · Plataformas (Sistemas de reservas + Software a medida). `serviceGroups` en `src/i18n/services.ts` solo reagrupa los 6 servicios publicados; no se añade ningún servicio.
- **SEO intacto:** `<title>`, descripción, H1 («Servicios de desarrollo web y software», ahora debajo de la línea visual «Soluciones digitales para *problemas reales.*») y schema ItemList de /servicios sin cambios. Las 6 páginas individuales (ES y EN) no se tocaron: mismo title, canonical y hreflang; siguen las 6 en el sitemap. Cada pestaña enlaza a sus páginas de servicio.
- **01 Hero oscuro** (#106/#60): eyebrow, línea visual, H1 SEO, lead de producción, «Explorar servicios» → #soluciones, «Hablemos de tu idea» (WhatsApp, `data-event-location="services_hero"`) y accesos a las 4 pestañas. La composición de la derecha es UI genérica dibujada en CSS (ventana, carrito, cuadrícula, diagrama, `</>`, barras), decorativa (`aria-hidden`), sin imágenes generadas ni contenido ajeno («Lume»).
- **02 Pestañas** (#85/#94): «Cada necesidad merece *su propia solución.*», lista vertical «Nuestros servicios» (WAI-ARIA tabs: ↑/↓/←/→, Inicio/Fin, `#sv-tab-…` abre la pestaña; sin JS se ven los 4 paneles). Panel: título y descripción (a partir de los textos publicados), «¿Qué podemos construir?» = servicios del grupo con su texto de tarjeta y enlace, «También puede incluir» = ítems de esos servicios, «Hablemos de tu proyecto» (WhatsApp, `services_tab_<id>`) y «Ver ejemplo» con un caso real (Óptica Alemania, Upsteppers, ConectaPlay, ConectaPlay) y su captura.
- **03 Cierre** (#72/#105/#18): «No necesitas tenerlo todo resuelto *para empezar.*» + la línea de precios de producción + «Hablemos de tu proyecto» / «Ver precios». Va en marfil y no en naranja porque la banda naranja de contacto («¿Qué tienes en mente?») va justo debajo.
- Contraste AA: 0 fallos a 390 y 1280 (ES y EN). Test nuevo `tests/services-tabs.test.mjs`.
- Pendiente: las 6 páginas individuales siguen crema (rama 17).

### Orden de merge actualizado (28 nov 2026, 11:50 pm) — nada mergeado; solo previews
1. fix/og-y-seo-por-pagina · fix/medicion-cta · fix/hero-contraste · feat/404-v2 → feat/404-ajustes.
2. Cadena de la home: feat/home-ritmo-fondos → feat/home-servicios-oscuro → feat/home-metodo-oscuro → feat/cta-final-footer → feat/home-faq-ajuste → feat/home-hero-v3 (incluye 65c33fc, hero a sangre) → feat/home-sobre-mi-foto (a0964a5 = cherry-pick de 65c33fc).
3. feat/home-carrusel-proyectos (023cdad; contiene feat/proyectos-decisiones por cherry-pick) → feat/proyectos-lista-v2 (d68034d) → feat/home-signature-conectaplay (7cc8565) → feat/caso-conectaplay-narrativa (720a814) → feat/caso-optica-narrativa (93454b1) → feat/servicios-pestanas (punta).
- Como cada rama de 3 contiene a la anterior, basta con mergear la punta (feat/servicios-pestanas) cuando se aprueben todas; si alguna no se aprueba, mergear hasta la anterior a ella.

### Rama 16 `feat/casos-narrativa` (desde feat/servicios-pestanas e4641d6) — 29 nov 2026, 12:10 am
- Oscar (11:10 pm): avanzar 16 y 17 sin esperar aprobaciones parciales; él revisa al final.
- Casos cubiertos con el patrón de 13/14 (`CaseV2.astro` + `src/data/caseScreens.ts`): **Abogados Lobo, Duarte's Auto Detailing, Upsteppers, La Locura Bar** (ES y EN). Son los únicos casos restantes con página propia: Riplai, los conceptos (con «Concepto / demo») y Statum (tarjeta sin enlace) no tienen página de caso y siguen igual.
- Estructura: **01 Hero** oscuro con el **H1 publicado** (h1a + h1b en cursiva, sin cambiar palabras), lead, ficha (Relación, Tipo, Sector, Ubicación + datos del caso) y portátil + teléfono con capturas reales. **02 Punto de partida** (Contexto + El reto). **03 La solución** (viñetas publicadas). **04 El trabajo en acción**: pestañas accesibles con las páginas reales del sitio (La Locura es una sola página: portátil + móvil sin pestañas). **05 Cómo está hecha** (viñetas de tecnología + resultado + nota extra si existe). **06 Siguiente proyecto** en ciclo (Óptica → Abogados → ConectaPlay → Duarte's → Upsteppers → La Locura → Óptica) + «El siguiente puede ser el tuyo» con el CTA publicado.
- Todo el texto sale de `src/data/cases.ts`; solo los títulos de sección son nuevos («Lo que había que resolver.», «Cómo se resolvió.», «Así se ve en línea.», «La tecnología detrás.»). Sin métricas.
- Capturas: Playwright el 28 nov 2026 a 1440×900 y 390×844 @2x, sin editar. Originales en `/workspace/web_propia/casos_capturas/`.
  - Abogados: inicio, quiénes somos, divorcio de mutuo acuerdo, blog, contacto.
  - Duarte's: home, services, about, service area (Bay Area), contact. **Sin la mascota**: no aparece en las capturas (el logo del sitio es el diamante).
  - Upsteppers: inicio, tienda, colección Elevation, contacto.
  - La Locura: inicio (escritorio y móvil). Más abajo la página carga sus imágenes en diferido y las capturas completas salían vacías.
- SEO: title, description, canonical y hreflang de las 4 páginas (ES y EN) son idénticos a producción (comparado contra oscardev.co). Contraste AA: 0 fallos a 390 y 1280. Test nuevo `tests/cases-v2.test.mjs`.
- Las fotos de personas que aparecen son las que publican los sitios de los clientes (equipo de Abogados Lobo, modelos de Upsteppers).

### Rama 17 `feat/paginas-internas-sistema` (desde feat/casos-narrativa) — 29 nov 2026, 12:30 am
- Páginas internas con el sistema V2 (brief: sin mockup propio, reutilizar hero oscuro + etiquetas «0N /» + tarjetas + cierre naranja), ES y EN: **/precios, /contacto, las 6 páginas de servicio** (landing pages, webs para pymes, tiendas online, sistemas de reservas, apps móviles, software a medida) y las **2 landings locales** (diseño web Villavicencio y webs para negocios latinos en EE. UU.). En total, 20 URLs.
- `PageHero dark` en todas, con los botones adaptados al fondo oscuro (WhatsApp en naranja, correo con borde marfil). En servicios y landings locales el hero muestra, a la derecha, la captura real de 1 o 2 casos del propio servicio (`DeviceShot`, decorativo). Si la página no tiene casos, no se muestra nada (sin huecos). En móvil los dispositivos van debajo de los botones.
- Resto del patrón: secciones numeradas «01 /…», tarjetas `.why`, banda oscura de precio, FAQ y la banda naranja de contacto del pie, que ya era común. En /precios el plan destacado (Landing) va en tarjeta oscura. En /contacto, los iconos de los canales van en acento.
- **SEO idéntico a producción** en las 20 URLs (title, description, canonical, hreflang, comparados contra oscardev.co). H1, textos y schema sin cambios. El sitemap no cambia.
- Contraste AA: 0 fallos en las 15 URLs auditadas a 390 y 1280. Test nuevo `tests/internal-pages.test.mjs`.
- Ya estaban en el sistema y no se tocaron aquí: /proyectos (rama 11), /servicios (rama 12), los casos (13, 14 y 16) y el 404.
### Logo real de Duarte's en «Siguiente proyecto» — 28 nov 2026, 11:25 pm (NEXUS, 11:17 pm)
- El mono de #68 es inventado: no se usa ninguna mascota. Se usa el **logo real** (diamante dorado «DUARTES Auto Detailing»), descargado tal cual de https://duartesautodetailing.com/images/logo.png (226×67 PNG, sin editar) en `src/assets/projects/duartes-logo.png`, más la captura real del sitio que ya había.
- Campo nuevo `logo` en `PortfolioProject` (solo Duarte's). En el bloque «Siguiente proyecto» del caso ConectaPlay se muestra sobre una ficha oscura, porque el logo es dorado sobre transparente.

- Caso Duarte's (rama 16): el logo real (el mismo PNG sin editar) aparece en el hero oscuro, encima de «01 / Caso de estudio». No se usa ninguna mascota.
## «Así se vive»: pestaña Propietarios (mockups #88/#11/#41/#42), 28 nov 2026

- «Así se vive» del caso ConectaPlay ahora tiene pestañas accesibles **Jugadores / Propietarios** (WAI-ARIA: activación automática, ←/→, Inicio/Fin; sin JS se ven las dos vistas).
- Propietarios usa SOLO 4 capturas reales que aprobó Oscar (cuenta de prueba «Owner User»): `propietario_lugares.png`, `propietario_espacios.png`, `propietario_espacio_detalle.png` ($160.000/h, $8.889 por jugador, «Crear partido») y `propietario_partidos_historial.png`. Los JPG optimizados están en `src/assets/projects/conectaplay-owner-*.jpg`, con alt descriptivo ES/EN.
- **Prohibidas y sin usar:** `propietario_ganancias.png`, `propietario_perfil.png`, `propietario_partidos_proximos.png` (lo asegura un test).
- Edición mínima, sin cambiar datos. En lugares y espacio-detalle solo se tapó el puntero del mouse. Espacios se recortó sin la barra inferior (el puntero estaba sobre un ícono). Historial se recortó sin las pestañas (el puntero tapaba «HISTORIAL»), sin la franja «6 partidos organizados / $0 ingresos» (para no mostrar métricas) y sin la barra inferior. Se conservan las insignias «CANCELADO» y los totales tal cual.
- No se usaron en el recorrido de la home: ese recorrido es el flujo del jugador (Descubrir → Elegir → Inscribirse) y las pantallas de propietario no corresponden.
- Contraste AA: 0 fallos a 390/1280.

### Orden de merge actualizado (28 nov 2026, 11:26 pm): nada mergeado, solo previews
1. fix/og-y-seo-por-pagina · fix/medicion-cta · fix/hero-contraste · feat/404-v2 → feat/404-ajustes.
2. Cadena de la home: feat/home-ritmo-fondos → … → feat/home-hero-v3 (65c33fc) → feat/home-sobre-mi-foto (a0964a5).
3. Cadena de proyectos y páginas: feat/home-carrusel-proyectos (023cdad) → feat/proyectos-lista-v2 (d68034d) → feat/home-signature-conectaplay (7cc8565) → feat/caso-conectaplay-narrativa (a75ccd8 logo Duarte's + 60187dd Propietarios) → feat/caso-optica-narrativa (f24c927) → feat/servicios-pestanas (8ece032) → feat/casos-narrativa (7ea41ab) → **feat/paginas-internas-sistema (punta)**.
- Cada rama de la cadena 3 contiene a la anterior (los cambios posteriores se llevaron con cherry-pick, sin reescribir ramas publicadas). Basta con mergear la punta cuando Oscar apruebe todo; si alguna rama no se aprueba, se mergea hasta la anterior a ella.
- **Ajuste (28 nov 2026, 11:40 pm):** «Mi espacio» se recortó justo después de la tarjeta «Tarifa del espacio» ($160.000/h, $8.889 por jugador). Así quedan fuera la tarjeta «Actividad de partidos», que tenía conteos («Partidos hoy» / «Esta semana») y el marco cortaba, y la barra inferior. No se cambió ningún dato. Ahora la captura se ve completa dentro del marco (encuadre `contain`, como en historial). Original del recorte: `/workspace/web_propia/conectaplay_capturas/propietario_web/espacio-detalle-sin-actividad.png`.
- **Ajuste (28 nov 2026, 11:45 pm):** en móvil (≤767 px), las pestañas del trabajo en acción muestran la captura real de celular de cada página dentro de un marco de teléfono, en vez de la laptop. Son las capturas de opticaalemania.co a 390 px (Playwright, 28 nov 2026, sin editar) de `/workspace/web_propia/optica_capturas/*-movil.png`, guardadas como `src/assets/projects/optica/optica-{inicio,nosotros,servicios,procedimientos,contacto}-movil.jpg`. El alt es el de la página más «(versión móvil)» / «(mobile version)». En escritorio sigue la laptop.
- **Ajuste (28 nov 2026, 11:50 pm):** en /contacto y /en/contact, la fila «Así empezamos» / «How we start» tenía 3 tarjetas en una cuadrícula de 4 columnas, y sobraba una celda gris vacía. Ahora las listas `.why` de exactamente 3 tarjetas usan 3 columnas desde 720 px, sin contenido nuevo. Un escaneo del dist confirma que es la única lista con un número de tarjetas que no cabe parejo. AA: 0 fallos.
- Ajustes 1 y 2 llegados por cherry-pick: «Mi espacio» sin «Actividad de partidos» (rama 14, 7c14a8e) y capturas móviles reales en las pestañas de Óptica (rama 13, b5c385a).

## release/lanzamiento-v2 (29 nov 2026, 1:00 am, solo vista previa, sin merge a main)
Rama creada desde fix/integracion-lanzamiento 8db9b5a, con feat/paginas-internas-sistema 37a509f fusionada encima (merge e6d4778). Conflictos, todos resueltos combinando los dos lados:
- `package.json`: se queda el `validate` de la integración (check, test, build, test:dist, test:404), que ya incluye el `test` de internas.
- `src/components/home/Hero.astro` y `About.astro`: og solo había quitado los comentarios de marcador («Real photo…»). Internas pone la foto real del hero y la reutiliza en Sobre mí, así que se toma el lado de internas, que no deja comentarios HTML.
- `src/components/pages/CasePage.astro`: se usa el selector de internas (CaseOptica / CaseNarrative / CaseV2 / diseño anterior). El `og:image` por caso de og (`og`, `ogAlt`) se pasa a cada componente, que ahora acepta `ogImage` y `ogImageAlt` opcionales y los reenvía a `PageShell`, así que ningún caso pierde su tarjeta social.
- `src/data/projects.ts`: se conservan los dos grupos de campos (`ogFromCover` de og; `phoneShots`, `journey`, `ownerShots` y `logo` de internas).
- `docs/PROGRESS.md`: se conservan todas las secciones.
- Validate en verde: astro check 0 errores, tests 42/42, build de 40 páginas, check-seo-dist (10 casos con og:image propia) y check-404-dist. Title, description, canonical y hreflang son idénticos a producción en las 38 URLs del sitemap.

## Publicado en producción (29 nov 2026), con OK de Oscar vía NEXUS
- main pasó de 714d664 a **800afe0** (release/lanzamiento-v2) con un push fast-forward normal a la 1:09 am (hora de Bogotá). Antes se verificó que origin/main siguiera en 714d664 y que 800afe0 lo contuviera. Sin force-push y sin tocar Cloudflare.
- Deploy de producción de Pages «portfolio»: **c62c82ec-cff0-4c1e-a1ec-df7061846091**, exitoso a la **1:10:45 am** (hora de Bogotá).
- Verificación en vivo (https://oscardev.co):
  - La home responde 200, con la foto real en el hero (la imagen da 200), robots «index, follow» y sin `x-robots-tag`.
  - Las 38 URLs del sitemap responden 200, cada una con su canonical de oscardev.co y sin noindex. Title, description, canonical y hreflang coinciden con el build.
  - La 404 es real en español (`/esta-pagina-no-existe/`, «Página no encontrada | OscarDev», noindex, lang=es) y en inglés (`/en/this-page-does-not-exist/`, «Page not found | OscarDev», noindex, lang=en).
  - Los CTA conservan su `data-event` (home: 9 whatsapp_click, 2 email_click, 11 project_link_click, 4 service_click, 5 social_click, 1 projects_click; /contacto: 7 whatsapp, 4 email, 5 social).
  - lastmod del sitemap: 2026-11-29T05:56:17Z (12:56 am, hora de Bogotá).
- Este registro no va en main, para que main quede exactamente en 800afe0. Se anota en esta rama.

## fix/pulido-post-lanzamiento (29 nov 2026, desde main 800afe0; solo vista previa, sin merge)
1. Title de la landing para EE. UU.: «Páginas web para negocios latinos en EE. UU. | OscarDev» y «Websites for Hispanic Businesses in the US | OscarDev» (antes no llevaban el sufijo).
2. 404 (ES/EN): `BaseLayout` ya no emite `canonical` ni `og:url` en páginas `noindex`. Antes apuntaban a https://oscardev.co/404/ y /en/404/, URLs que no existen como tales: Cloudflare sirve la 404 en cualquier ruta inexistente. Se mantiene `noindex, follow`.
3. Botón de idioma de la 404:
   - Los destinos ya eran correctos: desde la 404 en español, EN lleva a `/en/`; desde la inglesa, ES lleva a `/`. La 404 no tiene página traducida, así que se cae a la home del otro idioma.
   - El problema era el texto: aria-label y menú móvil decían «EN — English version» / «ES — Versión en español», como si llevaran a la misma página traducida.
   - Ahora, en páginas sin par traducido, dicen «EN — English home page» / «ES — Inicio en español». Las demás páginas no cambian. «Volver al inicio» / «Back to home» siguen llevando a `/` y `/en/`.
4. /servicios (ES/EN): Apps sigue mostrando las pantallas reales de la app del jugador (detalle del partido 1 y 2). Plataformas ahora muestra el panel de propietario: «Mis lugares» y «Mi espacio» (capturas permitidas, ya optimizadas en el repo). Campo nuevo `screens: 'owner'` en `serviceGroups` y prop `shots` en `DeviceShot`. Sin imágenes nuevas, sin billetera, perfil ni las capturas de propietario prohibidas.
5. Migas:
   - Medido antes del cambio, «Inicio > Contacto» ya pasaba AA: #B8AD9E sobre #121214 = 8.47:1, a 390 y 1280. Las migas de las demás páginas también pasaban.
   - Aun así se subió el contraste: en todos los heroes oscuros (`.page-hero-dark`, `.cn-hero`, `.sv-hero`) la página actual va en ivory (#EBDDCA, 14:1) y los enlaces («Inicio») pasan a #D8CEC0 (12:1), porque el texto fino se veía apagado.

## Publicación del pulido (29 nov 2026, 12:40 pm, hora de Bogotá). Nota local, no commiteada
- Oscar lo aprobó vía NEXUS a las 12:39 pm. main avanzó en fast-forward de 800afe0 a **9033fe9** (fix/pulido-post-lanzamiento) con `git push origin 9033fe9:main`, sin force. Antes se verificó que origin/main estuviera en 800afe0, que la rama apuntara a 9033fe9 y que 800afe0 fuera ancestro.
- Deploy de producción de Pages «portfolio»: **aceb2b31-9e46-40b4-9915-64096d846676**, exitoso a las **12:40:56 pm** (hora de Bogotá).
- Verificación en vivo (https://oscardev.co):
  - /servicios y /en/services: la pestaña Apps muestra el detalle del partido 1 y 2 (jugador). Plataformas muestra el panel de propietario («Mis lugares» y «Mi espacio»). No aparecen ganancias, perfil, partidos_proximos ni billetera.
  - Landing EE. UU.: «Páginas web para negocios latinos en EE. UU. | OscarDev» y «Websites for Hispanic Businesses in the US | OscarDev», con su canonical correcto.
  - 404 ES y EN: status 404 real, noindex, sin canonical ni og:url. El botón de idioma dice «EN — English home page» (lleva a /en/) y «ES — Inicio en español» (lleva a /).
  - Migas en heroes oscuros: «Inicio» en #D8CEC0 y la página actual en #EBDDCA. 0 fallos AA en /contacto, /servicios, el caso ConectaPlay y /en/pricing.
  - Las 38 URLs del sitemap responden 200, con su canonical correcto y sin noindex ni x-robots-tag.
- Capturas: `/workspace/oscar-dev-shots/v2/pub2_servicios_apps_plataformas_{1280,390}.jpg`, `pub2_404_es_en.jpg` y `pub2_migas_contacto.jpg`.

## fix/nombre-legal-meta (6 dic 2026, pedido de Oscar vía NEXUS: solo vista previa, sin merge)
Para verificar el portafolio «OscarDev» en Meta, el nombre legal tiene que verse en el sitio.
- En el pie de todas las páginas (ES/EN), incluida la 404, hay una línea nueva (`src/components/LegalLine.astro`, datos en `src/config/site.ts`):
  - ES: «OscarDev es operado por **GARCIA OCHOA OSCAR DUVAN** · Calle 5A # 29A-21, Barrio Comuneros, Villavicencio, Meta, Colombia · hola@oscardev.co · Tel./WhatsApp +57 318 020 9851»
  - EN: «OscarDev is operated by **GARCIA OCHOA OSCAR DUVAN** · Calle 5A # 29A-21, Barrio Comuneros, Villavicencio, Meta, Colombia · hola@oscardev.co · Phone/WhatsApp +57 318 020 9851»
  - El correo es un `mailto:` medido como `email_click`. El teléfono abre el mismo enlace de WhatsApp del sitio y se mide como `whatsapp_click`, con location `footer_legal` / `404_legal`. La dirección se agregó por un ajuste de Oscar (6 dic, 1:19 am, vía NEXUS); es la misma de Riplai e igual en EN. Sin formulario. AA: 0 fallos a 390 y 1280.
- Teléfono: es el que ya usa el sitio, +57 318 020 9851, sin inventar ninguno:
  - `src/config/site.ts`: líneas 23 (`phone: '+573180209851'`) y 26 (`phoneDisplay`).
  - El JSON-LD (`telephone`) en producción.
  - El enlace corto `wa.me/message/YXFZES54VJ2IK1`, que al abrirse muestra 573180209851.
  - Es el mismo número que el WhatsApp de la tienda del catálogo de lencería: los dos proyectos son de Oscar y comparten número.
- JSON-LD: `legalName: "GARCIA OCHOA OSCAR DUVAN"` en `Person` y en `ProfessionalService` (`BaseLayout`). El `PostalAddress` de `ProfessionalService` ahora lleva `streetAddress: "Calle 5A # 29A-21, Barrio Comuneros"`, con Villavicencio / Meta / CO; el de `Person` sigue solo con el país. Los 40 bloques JSON-LD del dist parsean bien.
- Test nuevo: `tests/legal-name.test.mjs`.
