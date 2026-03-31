# Flujos Operativos del Restaurante

## Apertura de turno
1. Configurar número y capacidad de mesas
2. Cargar reservas del turno
3. Marcar mesas fuera de servicio si aplica
4. Confirmar que todas las mesas libres están limpias

## Flujo de atención estándar
1. Cliente llega → consultar mesas libres con capacidad adecuada
2. Asignar mesa → registrar hora de entrada y número de comensales
3. Durante el servicio → actualizar notas si hay pedidos especiales
4. Cliente pide cuenta → cambiar a pendiente-cuenta
5. Cliente sale → cambiar a en-limpieza
6. Mesa lista → cambiar a libre

## Lista de espera
Si no hay mesas disponibles, gestionar lista de espera:
- Nombre del cliente
- Número de personas
- Hora de llegada
- Tiempo estimado de espera (basado en tiempos promedio del turno)

## Cierre de turno — métricas sugeridas
- Total de mesas atendidas
- Tiempo promedio de ocupación por mesa
- Pico de ocupación (hora con más mesas ocupadas simultáneamente)
- Mesas que solicitaron cuenta vs. liberación directa
- Reservas cumplidas / no-shows

## Gestión de reservas
- Registrar: nombre, hora, personas, mesa asignada (si aplica), notas
- Confirmar disponibilidad antes de asignar
- Liberar reserva automáticamente si el cliente no llega en +15 min
  (consultar con el personal antes de ejecutar)
