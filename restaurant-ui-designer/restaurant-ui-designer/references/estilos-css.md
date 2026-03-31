# Guía de Estilos CSS para Restaurant UI

## Variables CSS base

```css
:root {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-card: rgba(255, 255, 255, 0.05);
  --border-color: rgba(255, 255, 255, 0.1);
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --accent: #6366f1;

  /* Estados */
  --color-libre: #22c55e;
  --color-ocupada: #ef4444;
  --color-reservada: #f59e0b;
  --color-pendiente: #f97316;
  --color-limpieza: #3b82f6;
  --color-fuera: #6b7280;
}
```

## Tarjeta de mesa (componente base)

```css
.mesa-card {
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.mesa-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: var(--estado-color);
  border-radius: 16px 16px 0 0;
}

.mesa-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
  border-color: var(--estado-color);
}
```

## Animaciones recomendadas

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}

.mesa-card { animation: fadeInUp 0.4s ease both; }
.mesa-card:nth-child(1) { animation-delay: 0.05s; }
.mesa-card:nth-child(2) { animation-delay: 0.10s; }
/* etc. */
```

## Grid responsivo

```css
.mesas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 24px;
}

@media (max-width: 768px) {
  .mesas-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    padding: 16px;
  }
}
```
