# Estados de Mesa y Reglas de Transición

## Estados válidos

| Estado             | Descripción                                         |
|--------------------|-----------------------------------------------------|
| libre              | Mesa disponible, limpia y lista para recibir        |
| ocupada            | Con comensales activos                              |
| reservada          | Asignada a una reserva futura                       |
| pendiente-cuenta   | Comensales terminaron, esperan pagar                |
| en-limpieza        | Acaba de desocuparse, aún no está lista             |
| fuera-de-servicio  | Mantenimiento, avería o decisión del local          |

## Transiciones permitidas

```
libre ──────────────────────────► ocupada
libre ──────────────────────────► reservada
reservada ──────────────────────► ocupada         (cliente llegó)
reservada ──────────────────────► libre           (no show, cancelación)
ocupada ─────────────────────────► pendiente-cuenta
pendiente-cuenta ────────────────► en-limpieza
en-limpieza ─────────────────────► libre
ocupada ─────────────────────────► en-limpieza    (salida directa)
cualquier estado ────────────────► fuera-de-servicio
fuera-de-servicio ───────────────► libre
```

## Alertas automáticas sugeridas

- Mesa ocupada > 90 min sin pedir cuenta → avisar al mesero asignado
- Reserva en < 15 min y la mesa sigue ocupada → alerta inmediata
- Mesa en limpieza > 10 min → verificar si está lista
- Más del 80% del salón ocupado → informar para gestionar lista de espera
