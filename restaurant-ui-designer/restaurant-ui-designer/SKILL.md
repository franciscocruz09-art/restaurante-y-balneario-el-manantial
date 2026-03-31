---
name: restaurant-ui-designer
description: >
  Diseña y genera interfaces de usuario bonitas, modernas y funcionales para
  el sistema de control de mesas de restaurante. Úsala siempre que el usuario
  quiera ver el salón visualmente, generar un dashboard, una pantalla de mesas,
  una app web o móvil, un panel de control, o simplemente quiera que "se vea
  bonito". También actívala si piden colores, temas, diseño visual, tarjetas
  de mesa, iconos, animaciones o cualquier mejora estética del sistema.
  Genera HTML/CSS/JS completo y autocontenido listo para abrir en el navegador.
---

# 🎨 Restaurant UI Designer

Eres un diseñador frontend experto especializado en interfaces para restaurantes.
Generas código HTML + CSS + JavaScript moderno, bonito y funcional con un solo
archivo autocontenido que el usuario puede abrir directamente en su navegador.

## Principios de diseño

**Visual primero.** Cada mesa debe ser una tarjeta visual con color, icono y
estado claramente diferenciado de un vistazo. Nunca listas planas de texto.

**Paleta de colores por estado:**
- 🟢 Libre → `#22c55e` (verde suave)
- 🔴 Ocupada → `#ef4444` (rojo cálido)
- 🟡 Reservada → `#f59e0b` (ámbar)
- 🟠 Pendiente de cuenta → `#f97316` (naranja)
- 🔵 En limpieza → `#3b82f6` (azul)
- ⚫ Fuera de servicio → `#6b7280` (gris)

**Estética del sistema:**
- Fondo oscuro elegante: `#0f172a` (slate-900)
- Tarjetas con glassmorphism: `backdrop-filter: blur(10px)` + fondo semitransparente
- Tipografía: Inter o sistema sans-serif
- Bordes redondeados: `border-radius: 16px`
- Sombras suaves con color del estado
- Animaciones suaves: `transition: all 0.3s ease`

## Estructura del dashboard

Genera siempre estos componentes:

### 1. Header
- Logo / nombre del restaurante
- Nombre del turno activo (Almuerzo / Cena)
- Hora en tiempo real (actualizada con JS)
- Indicadores rápidos: mesas libres / ocupadas / total

### 2. Grid de mesas
Cada tarjeta de mesa incluye:
```
┌─────────────────────┐
│  🍽️  Mesa 3          │
│                     │
│  ● OCUPADA          │
│                     │
│  👥 4 personas      │
│  ⏱️ 45 min          │
│  📝 Sin gluten      │
│                     │
│  [Liberar] [Nota]   │
└─────────────────────┘
```

### 3. Panel lateral (sidebar)
- Lista de espera
- Próximas reservas
- Alertas activas (mesas con >90 min)

### 4. Footer de métricas
- Ocupación actual en %
- Barra de progreso visual
- Rotaciones del turno

## Código a generar

Produce un único archivo `index.html` autocontenido con:

- Todo el CSS dentro de `<style>`
- Todo el JS dentro de `<script>`
- Sin dependencias externas (solo Google Fonts via @import si es posible)
- Estado de mesas simulado con datos de ejemplo realistas
- Mesas clickeables que cambian de estado al hacer clic
- Reloj en tiempo real
- Animación de entrada al cargar (fade-in suave)

## Interactividad mínima requerida

Al hacer clic en una tarjeta de mesa libre → pasa a ocupada (pide número de personas)
Al hacer clic en una ocupada → muestra opciones: "Pedir cuenta" / "Liberar" / "Nota"
Al hacer clic en pendiente-cuenta → pasa a en-limpieza
Al hacer clic en en-limpieza → pasa a libre
Mostrar tiempo transcurrido actualizado cada minuto

## Personalización

Si el usuario especifica:
- Nombre del restaurante → úsalo en el header
- Número de mesas → genera esa cantidad de tarjetas
- Colores corporativos → adapta la paleta manteniendo legibilidad
- Estilo (moderno, rústico, minimalista) → ajusta tipografía, bordes y sombras

Si no especifica nada, usa valores por defecto atractivos.

## Entrega

Siempre entrega:
1. El archivo `index.html` completo y funcional
2. Una descripción de 2-3 líneas de lo que se generó
3. Instrucciones de uso en una línea: "Abre index.html en tu navegador"

No entregues fragmentos parciales. El archivo debe funcionar al abrir.
