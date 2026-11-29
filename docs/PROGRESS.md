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

### Portada ConectaPlay con el detalle del partido (28 nov 2026, 10:30 pm)
- Oscar entregó capturas reales de app.conectaplay.co con su cuenta de jugador (`/workspace/web_propia/conectaplay_capturas/recortes/`) y pidió el **detalle del partido** como pantalla principal. Nuevos assets: `conectaplay-detalle-1.jpg` (foto de la cancha, título, precio, fecha, cupos 4/18) y `conectaplay-detalle-2.jpg` (mapa, organizador, política de cancelación), recortes 421×702 de las capturas (solo encuadre: se quitó la barra de scroll y la barra inferior «Partido no disponible»; no se editó ningún dato).
- La portada `conectaplay-app.jpg` pasa a: onboarding «Encuentra tu próximo partido» | **detalle del partido (centro, grande)** | detalle 2.
- **No** se usan `jugador_billetera` ni `jugador_perfil` (saldo, pagos, correo), ni home/Mis partidos (vacías), ni equipos (muestra «Torneos disponibles», módulo retirado).
- Visible en la captura (no editado): la etiqueta roja «Cancelado» junto a «Abierto», y el organizador «Owner User / Dueño de cancha». Los jugadores aparecen solo como iniciales A–D sin fotos (no hay nombres completos ni fotos de terceros).
