/* 
 * CARPETA DE IMÁGENES - SITJOY COFFEE
 * 
 * Esta carpeta contiene todas las imágenes de la cafetería.
 * 
 * ARCHIVOS RECOMENDADOS:
 * 
 * HERO:
 * - hero-background.jpg (1920x1080px) - Fondo de la sección hero
 * - hero-bg-dark.jpg - Versión oscura del fondo
 * 
 * ABOUT:
 * - about-cafe.jpg (600x500px) - Foto del interior del café
 * - about-barista.jpg - Foto del barista en acción
 * - about-coffee-beans.jpg - Foto de granos de café
 * 
 * MENU:
 * - coffee-espresso.jpg (400x300px) - Foto de espresso
 * - coffee-cappuccino.jpg - Foto de cappuccino
 * - coffee-latte.jpg - Foto de latte
 * - breakfast-toast.jpg - Foto de tostadas
 * - breakfast-pancakes.jpg - Foto de pancakes
 * - dessert-brownie.jpg - Foto de brownie
 * - dessert-cheesecake.jpg - Foto de cheesecake
 * - dessert-tiramisu.jpg - Foto de tiramisú
 * 
 * GALLERY (Instagram Style):
 * - gallery-1.jpg (500x500px) - Foto del café
 * - gallery-2.jpg - Bebida especial
 * - gallery-3.jpg - Ambiente del café
 * - gallery-4.jpg - Detalles de decoración
 * - gallery-5.jpg - Cliente disfrutando
 * - gallery-6.jpg - Exterior del café
 * - gallery-7.jpg - Evento especial
 * - gallery-8.jpg - Foto destacada
 * 
 * TESTIMONIALS:
 * - avatar-1.jpg (50x50px) - Avatar de María
 * - avatar-2.jpg - Avatar de Juan
 * - avatar-3.jpg - Avatar de Sofía
 * - avatar-4.jpg - Avatar de Andrea
 * - avatar-5.jpg - Avatar de Carlos
 * - avatar-6.jpg - Avatar de Laura
 * 
 * CONTACT/GENERAL:
 * - location-map.jpg - Mapa de ubicación
 * - contact-bg.jpg - Fondo de la sección de contacto
 * - logo.png (200x200px) - Logo del café
 * - favicon.ico - Icono del navegador
 * 
 * NOTAS TÉCNICAS:
 * 
 * 1. Optimización de Imágenes:
 *    - Comprimir todas las imágenes con TinyPNG o ImageOptim
 *    - Usar JPEG para fotos (calidad 80-85)
 *    - Usar PNG para logos e iconos
 *    - Usar WebP como alternativa moderna (con fallback a JPEG)
 * 
 * 2. Responsive Images:
 *    - Crear versiones pequeñas (480px), medianas (768px) y grandes (1200px+)
 *    - Usar el atributo srcset en HTML5 para carga condicional
 * 
 * 3. Lazy Loading:
 *    - Implementar carga diferida para mejorar el rendimiento
 *    - Usar atributo loading="lazy" en imágenes
 * 
 * 4. Accesibilidad:
 *    - Añadir atributo alt descriptivo a todas las imágenes
 *    - Usar text-align y object-fit en CSS para mejor renderizado
 * 
 * ESTRUCTURA RECOMENDADA:
 * 
 * images/
 * ├── hero/
 * │   ├── hero-background.jpg
 * │   └── hero-bg-dark.jpg
 * ├── about/
 * │   ├── about-cafe.jpg
 * │   ├── about-barista.jpg
 * │   └── about-coffee-beans.jpg
 * ├── menu/
 * │   ├── coffee/
 * │   │   ├── espresso.jpg
 * │   │   ├── cappuccino.jpg
 * │   │   └── latte.jpg
 * │   ├── breakfast/
 * │   │   ├── toast.jpg
 * │   │   └── pancakes.jpg
 * │   └── desserts/
 * │       ├── brownie.jpg
 * │       ├── cheesecake.jpg
 * │       └── tiramisu.jpg
 * ├── gallery/
 * │   ├── gallery-1.jpg
 * │   ├── gallery-2.jpg
 * │   └── ... (hasta gallery-8)
 * ├── testimonials/
 * │   ├── avatar-1.jpg
 * │   └── ... (hasta avatar-6)
 * └── general/
 *     ├── logo.png
 *     ├── favicon.ico
 *     └── contact-bg.jpg
 * 
 * CÓMO REEMPLAZAR LOS PLACEHOLDERS EMOJI:
 * 
 * En index.html, reemplaza los emojis con rutas de imágenes:
 * 
 * Cambiar esto:
 *   <div class="menu-image">☕</div>
 * 
 * Por esto:
 *   <div class="menu-image">
 *       <img src="images/menu/coffee/espresso.jpg" alt="Espresso Puro">
 *   </div>
 * 
 * Y añade este CSS en style.css:
 *   .menu-image img {
 *       width: 100%;
 *       height: 100%;
 *       object-fit: cover;
 *   }
 * 
 * RECOMENDACIONES FINALES:
 * 
 * 1. Usa fotografía profesional o de alta calidad
 * 2. Mantén consistencia visual entre todas las imágenes
 * 3. Usa colores cálidos que combinen con la paleta de Sitjoy
 * 4. Asegúrate de tener permisos para usar las imágenes
 * 5. Sube imágenes con metadata limpia (sin datos personales)
 * 6. Realiza pruebas de carga en navegadores y dispositivos
 */
