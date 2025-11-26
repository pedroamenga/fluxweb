# FLUX - Techno Party Website

Una página web moderna y visualmente impactante para un evento de música techno, con animaciones fluidas, efectos visuales y diseño responsivo.

## 🎵 Características

- **Hero Section**: Página de inicio con efectos de glitch, partículas animadas y gradientes dinámicos
- **Sección Acerca**: Información del evento con estadísticas animadas
- **Sección Filosofía**: Valores y principios del evento con tarjetas interactivas
- **Sección Media**: Galería de fotos, videos y lineup de artistas con pestañas
- **Sección Tickets**: Sistema de venta de tickets con diferentes categorías
- **Diseño Responsivo**: Optimizado para desktop, tablet y móvil
- **Animaciones Avanzadas**: Efectos de parallax, glitch, hover y scroll

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Animaciones, gradientes, grid y flexbox
- **JavaScript**: Interactividad, animaciones y efectos dinámicos
- **Google Fonts**: Tipografías Orbitron y Rajdhani

## 📁 Estructura de Archivos

```
flux web/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y animaciones CSS
├── script.js           # Funcionalidad JavaScript
└── README.md          # Documentación
```

## 🎨 Paleta de Colores

- **Primary**: `#00ff88` (Verde neón)
- **Secondary**: `#ff0080` (Rosa neón)
- **Accent**: `#00d4ff` (Cyan)
- **Dark BG**: `#0a0a0a` (Negro profundo)
- **Card BG**: `#151515` (Gris oscuro)

## 📱 Secciones Incluidas

### 1. Hero Section
- Título con efecto glitch
- Información del evento (fecha, ubicación, horario)
- Botón CTA para tickets
- Indicador de scroll animado

### 2. Acerca (About)
- Descripción del evento
- Estadísticas con animación de contadores
- Imagen placeholder para contenido visual

### 3. Filosofía (Philosophy)
- 4 tarjetas con valores principales:
  - Unidad
  - Innovación
  - Autenticidad
  - Comunidad

### 4. Media
- **Pestaña Fotos**: Galería de 6 imágenes
- **Pestaña Videos**: 3 videos destacados
- **Pestaña Lineup**: Horarios y artistas

### 5. Tickets
- 3 tipos de tickets:
  - Early Bird (Agotado)
  - General (Popular)
  - VIP
- Información importante sobre compra

### 6. Footer
- Enlaces rápidos
- Redes sociales
- Formulario de newsletter
- Información de contacto

## 🛠️ Instalación y Uso

1. **Descarga los archivos** en una carpeta local

2. **Abre el archivo** `index.html` en tu navegador web preferido

3. **No se requiere servidor** - La página funciona completamente en el lado del cliente

### Opción con Live Server (Recomendado para desarrollo)

Si usas VS Code:
```bash
# Instala la extensión Live Server
# Haz clic derecho en index.html
# Selecciona "Open with Live Server"
```

## ✨ Características Interactivas

### Navegación
- Menú fijo con efecto de transparencia
- Navegación suave entre secciones
- Menú hamburguesa responsivo para móviles
- Resaltado de sección activa

### Animaciones
- Efecto glitch en el título principal
- Partículas flotantes en el hero
- Parallax scroll en el fondo
- Animaciones de entrada para elementos
- Contadores animados en estadísticas
- Efecto hover en tarjetas y botones
- Trail del cursor (solo desktop)

### Interactividad
- Pestañas para contenido multimedia
- Botones de compra de tickets
- Formulario de newsletter
- Galería de imágenes clickeable
- Videos reproducibles

## 🎯 Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --primary-color: #00ff88;
    --secondary-color: #ff0080;
    --accent-color: #00d4ff;
    /* ... más colores */
}
```

### Modificar Contenido
- **Textos**: Edita directamente en `index.html`
- **Imágenes**: Reemplaza los placeholders con tus propias imágenes
- **Lineup**: Actualiza la lista de artistas en la sección de media
- **Tickets**: Modifica precios y características en la sección de tickets

### Agregar Imágenes Reales
Reemplaza los placeholders SVG con imágenes reales:
```html
<!-- Antes -->
<div class="gallery-placeholder">
    <svg>...</svg>
</div>

<!-- Después -->
<img src="ruta/a/tu/imagen.jpg" alt="Descripción">
```

## 📊 Optimizaciones

- **Performance**: Animaciones optimizadas con CSS transforms
- **SEO**: Estructura semántica HTML5
- **Accesibilidad**: Navegación por teclado y lectores de pantalla
- **Responsivo**: Breakpoints para móvil (480px), tablet (768px) y desktop (1024px)

## 🌐 Compatibilidad

- ✅ Chrome (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Edge (últimas 2 versiones)
- ✅ Dispositivos móviles iOS y Android

## 🔧 Próximas Mejoras Sugeridas

- [ ] Integración con sistema de pago real
- [ ] Backend para newsletter y formularios
- [ ] Lightbox para galería de imágenes
- [ ] Reproductor de video integrado
- [ ] Mapa interactivo de ubicación
- [ ] Cuenta regresiva para el evento
- [ ] Integración con redes sociales
- [ ] Sistema de autenticación de usuarios
- [ ] Panel de administración

## 📝 Notas de Desarrollo

- Las fuentes se cargan desde Google Fonts
- No hay dependencias externas de JavaScript
- Todos los iconos son SVG inline
- Los efectos de partículas se generan dinámicamente
- El código está comentado para facilitar modificaciones

## 🎭 Créditos

Diseñado y desarrollado para eventos de música electrónica techno.

---

**¡Disfruta tu evento FLUX!** 🎵✨

Para soporte o consultas: info@fluxparty.com
