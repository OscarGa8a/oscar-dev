import type { ImageMetadata } from 'astro';
import heroOscar from '../assets/oscar/hero-oscar.jpg';

/**
 * Hero portrait (V3). To change the photo, replace src/assets/oscar/hero-oscar.jpg (or point this import
 * to another file) and update the alt text. Nothing else needs to change: <Picture> builds AVIF/WebP sizes.
 * Current file: /workspace/web_propia/hero_oscar/opcion_A_foto_real.jpg (chosen by Oscar on 28 nov 2026).
 * Rule: no gradients or overlays on top of the photo.
 */
export const heroPhoto: ImageMetadata = heroOscar;
export const heroPhotoAlt = {
  es: 'Oscar García, desarrollador web, con sudadera negra y los brazos cruzados sobre un fondo oscuro',
  en: 'Oscar García, web developer, wearing a black hoodie with his arms crossed against a dark background',
};
