import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/index';
/**
 * Rama 16: real, unedited screenshots of each client's live site (Playwright, 28 nov 2026, 1440×900 and 390×844 @2x).
 * Originals: /workspace/web_propia/casos_capturas/. Duarte's: no mascot is used (pending Oscar); its logo is the diamond.
 * `next` closes the cycle of cases: Óptica → Abogados → ConectaPlay → Duarte's → Upsteppers → La Locura → Óptica.
 */
import abogados_lobo_inicio from '../assets/projects/abogados-lobo/inicio.jpg';
import abogados_lobo_nosotros from '../assets/projects/abogados-lobo/nosotros.jpg';
import abogados_lobo_divorcio from '../assets/projects/abogados-lobo/divorcio.jpg';
import abogados_lobo_blog from '../assets/projects/abogados-lobo/blog.jpg';
import abogados_lobo_contacto from '../assets/projects/abogados-lobo/contacto.jpg';
import abogados_lobo_inicio_movil from '../assets/projects/abogados-lobo/inicio-movil.jpg';
import duartes_auto_detailing_inicio from '../assets/projects/duartes-auto-detailing/inicio.jpg';
import duartes_auto_detailing_servicios from '../assets/projects/duartes-auto-detailing/servicios.jpg';
import duartes_auto_detailing_nosotros from '../assets/projects/duartes-auto-detailing/nosotros.jpg';
import duartes_auto_detailing_zona from '../assets/projects/duartes-auto-detailing/zona.jpg';
import duartes_auto_detailing_contacto from '../assets/projects/duartes-auto-detailing/contacto.jpg';
import duartes_auto_detailing_inicio_movil from '../assets/projects/duartes-auto-detailing/inicio-movil.jpg';
import upsteppers_inicio from '../assets/projects/upsteppers/inicio.jpg';
import upsteppers_tienda from '../assets/projects/upsteppers/tienda.jpg';
import upsteppers_coleccion from '../assets/projects/upsteppers/coleccion.jpg';
import upsteppers_contacto from '../assets/projects/upsteppers/contacto.jpg';
import upsteppers_inicio_movil from '../assets/projects/upsteppers/inicio-movil.jpg';
import la_locura_bar_inicio from '../assets/projects/la-locura-bar/inicio.jpg';
import la_locura_bar_inicio_movil from '../assets/projects/la-locura-bar/inicio-movil.jpg';

export interface CaseScreen { key: string; src: ImageMetadata; label: Record<Locale, string>; alt: Record<Locale, string> }
export interface CaseScreens { site: string; next: string; mobile: ImageMetadata; pages: CaseScreen[] }

export const caseScreens: Record<string, CaseScreens> = {
  'abogados-lobo': {
    site: 'abogadosbucaramanga.com', next: 'conectaplay', mobile: abogados_lobo_inicio_movil,
    pages: [
      { key: 'inicio', src: abogados_lobo_inicio, label: { es: 'Inicio', en: 'Home' }, alt: { es: 'Página «Inicio» de abogadosbucaramanga.com', en: 'Home page of abogadosbucaramanga.com' } },
      { key: 'nosotros', src: abogados_lobo_nosotros, label: { es: 'Quiénes somos', en: 'About' }, alt: { es: 'Página «Quiénes somos» de abogadosbucaramanga.com', en: 'About page of abogadosbucaramanga.com' } },
      { key: 'divorcio', src: abogados_lobo_divorcio, label: { es: 'Área: divorcio', en: 'Practice area: divorce' }, alt: { es: 'Página «Área: divorcio» de abogadosbucaramanga.com', en: 'Practice area: divorce page of abogadosbucaramanga.com' } },
      { key: 'blog', src: abogados_lobo_blog, label: { es: 'Blog', en: 'Blog' }, alt: { es: 'Página «Blog» de abogadosbucaramanga.com', en: 'Blog page of abogadosbucaramanga.com' } },
      { key: 'contacto', src: abogados_lobo_contacto, label: { es: 'Contacto', en: 'Contact' }, alt: { es: 'Página «Contacto» de abogadosbucaramanga.com', en: 'Contact page of abogadosbucaramanga.com' } },
    ],
  },
  'duartes-auto-detailing': {
    site: 'duartesautodetailing.com', next: 'upsteppers', mobile: duartes_auto_detailing_inicio_movil,
    pages: [
      { key: 'inicio', src: duartes_auto_detailing_inicio, label: { es: 'Inicio', en: 'Home' }, alt: { es: 'Página «Inicio» de duartesautodetailing.com', en: 'Home page of duartesautodetailing.com' } },
      { key: 'servicios', src: duartes_auto_detailing_servicios, label: { es: 'Servicios', en: 'Services' }, alt: { es: 'Página «Servicios» de duartesautodetailing.com', en: 'Services page of duartesautodetailing.com' } },
      { key: 'nosotros', src: duartes_auto_detailing_nosotros, label: { es: 'Nosotros', en: 'About' }, alt: { es: 'Página «Nosotros» de duartesautodetailing.com', en: 'About page of duartesautodetailing.com' } },
      { key: 'zona', src: duartes_auto_detailing_zona, label: { es: 'Zona de servicio', en: 'Service area' }, alt: { es: 'Página «Zona de servicio» de duartesautodetailing.com', en: 'Service area page of duartesautodetailing.com' } },
      { key: 'contacto', src: duartes_auto_detailing_contacto, label: { es: 'Contacto', en: 'Contact' }, alt: { es: 'Página «Contacto» de duartesautodetailing.com', en: 'Contact page of duartesautodetailing.com' } },
    ],
  },
  'upsteppers': {
    site: 'upsteppers.co', next: 'la-locura-bar', mobile: upsteppers_inicio_movil,
    pages: [
      { key: 'inicio', src: upsteppers_inicio, label: { es: 'Inicio', en: 'Home' }, alt: { es: 'Página «Inicio» de upsteppers.co', en: 'Home page of upsteppers.co' } },
      { key: 'tienda', src: upsteppers_tienda, label: { es: 'Tienda', en: 'Shop' }, alt: { es: 'Página «Tienda» de upsteppers.co', en: 'Shop page of upsteppers.co' } },
      { key: 'coleccion', src: upsteppers_coleccion, label: { es: 'Colección', en: 'Collection' }, alt: { es: 'Página «Colección» de upsteppers.co', en: 'Collection page of upsteppers.co' } },
      { key: 'contacto', src: upsteppers_contacto, label: { es: 'Contacto', en: 'Contact' }, alt: { es: 'Página «Contacto» de upsteppers.co', en: 'Contact page of upsteppers.co' } },
    ],
  },
  'la-locura-bar': {
    site: 'lalocurabar.com.co', next: 'optica-alemania', mobile: la_locura_bar_inicio_movil,
    pages: [
      { key: 'inicio', src: la_locura_bar_inicio, label: { es: 'Inicio', en: 'Home' }, alt: { es: 'Página «Inicio» de lalocurabar.com.co', en: 'Home page of lalocurabar.com.co' } },
    ],
  },
};
