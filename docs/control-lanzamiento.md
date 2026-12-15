# FÉNIX — Control previo al lanzamiento

Estado: preparación. No autoriza pagos reales.

## Vitrina
- [x] Catálogo de 442 referencias revisado estructuralmente.
- [x] Buscador, filtros, favoritos y carrito implementados.
- [x] Solicitud manual de cotización implementada.
- [x] Sitemap ampliado.
- [ ] Confirmar publicación de los últimos cambios.
- [ ] Confirmar resultado de auditoría automática de imágenes.
- [ ] Ejecutar node tests/vitrina.cjs y pruebas completas en navegador.
- [ ] Verificar navegación móvil, escritorio y enlaces externos.
- [ ] Medir rendimiento real.

## Comercial
- [ ] Verificar las 53 referencias sin marca asignada.
- [ ] Confirmar disponibilidad y costos reales de proveedores.
- [ ] Definir margen mínimo, transporte, embalaje y comisiones.
- [ ] Aprobar condiciones de campañas y Club FÉNIX antes de activar beneficios.
- [ ] Verificar flujo de cotización manual con datos ficticios.

## Legal y privacidad
- [ ] Completar identificación y contacto del responsable del tratamiento.
- [ ] Revisar políticas de privacidad, envíos, garantías, retracto y devoluciones según normativa aplicable.
- [ ] Confirmar información comercial obligatoria y obligaciones tributarias aplicables.
- [ ] Definir conservación y acceso a datos personales.

## Administración y pagos
- [ ] Verificar permisos y pruebas de seguridad del administrador.
- [ ] Separar registros ficticios de datos comerciales reales.
- [ ] Completar validación de firma Sandbox y conciliación de pagos.
- [ ] Verificar webhook autenticado, idempotencia y estados de transacción.
- [ ] Ejecutar pruebas Sandbox de extremo a extremo.
- [ ] Autorizar explícitamente configuración de producción solo después de superar las pruebas.

## Criterio de apertura
La vitrina informativa y la recepción manual de solicitudes deben evaluarse por separado del checkout. No habilitar cobros reales hasta completar los controles de pagos y seguridad. No anunciar descuentos ni disponibilidad sin confirmación. Registrar evidencia de cada prueba antes de marcarla como completada.
