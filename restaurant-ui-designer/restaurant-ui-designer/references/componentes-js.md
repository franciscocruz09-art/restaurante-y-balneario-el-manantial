# Componentes JavaScript para Restaurant UI

## Estado global de mesas

```js
const state = {
  mesas: [],
  turno: 'Cena',
  nombreRestaurante: 'El Rincón',
  listaEspera: []
};

function initMesas(cantidad = 10) {
  state.mesas = Array.from({ length: cantidad }, (_, i) => ({
    id: i + 1,
    estado: 'libre',
    capacidad: [2, 2, 4, 4, 4, 6, 6, 8][i % 8] || 4,
    comensales: 0,
    horaEntrada: null,
    notas: ''
  }));
}
```

## Cálculo de tiempo transcurrido

```js
function tiempoTranscurrido(horaEntrada) {
  if (!horaEntrada) return null;
  const mins = Math.floor((Date.now() - horaEntrada) / 60000);
  if (mins < 60) return mins + ' min';
  return Math.floor(mins/60) + 'h ' + (mins%60) + 'min';
}
```

## Detección de alertas

```js
function getAlertas() {
  return state.mesas.filter(m => {
    if (m.estado !== 'ocupada') return false;
    const mins = (Date.now() - m.horaEntrada) / 60000;
    return mins > 90;
  }).map(m => ({
    mesa: m.id,
    mensaje: `Mesa ${m.id} lleva más de 90 min — considerar pedir cuenta`
  }));
}
```

## Cambio de estado

```js
function cambiarEstado(mesaId, nuevoEstado, datos = {}) {
  const mesa = state.mesas.find(m => m.id === mesaId);
  if (!mesa) return;
  mesa.estado = nuevoEstado;
  if (nuevoEstado === 'ocupada') {
    mesa.horaEntrada = Date.now();
    mesa.comensales = datos.comensales || 2;
  }
  if (nuevoEstado === 'libre') {
    mesa.horaEntrada = null;
    mesa.comensales = 0;
    mesa.notas = '';
  }
  render();
}
```
