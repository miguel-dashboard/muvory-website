# MUVORY — Circuito comercial v1

## Alcance
Web → Web3Forms → contacto@muvory.cl (Google Workspace) → n8n → CRM Notion.
No se modifica la web ni se instala un webhook público. La recepción original del correo continúa incluso si n8n está desconectado. No se automatizan respuestas a clientes en esta fase.

## CRM privado: Consultas MUVORY
Crear una base de Notion independiente de MR&B. Propiedades exactas:
- Consulta: título.
- ID Gmail: texto.
- Estado: selección (Nuevo, Contactado, Diagnóstico, Propuesta enviada, Ganado, Perdido).
- Recibida: fecha.
- Correo original: URL.
- Canal: selección (Web MUVORY).
- Responsable: persona (manual).
- Próximo seguimiento: fecha (manual).
- Valor estimado: número (manual).

Crear vista Kanban agrupada por Estado, vista Nuevos y vista Seguimiento (fecha próxima <= hoy, excluir Ganado/Perdido). En esta versión se guarda solamente un índice del correo, no el cuerpo, nombre o email del prospecto. Leer los detalles en el correo original. Posteriormente, si el negocio lo necesita, mapear campos del correo real bajo autorización y política de privacidad.

## Importar
1. Abrir n8n y crear/importar un workflow desde archivo: automation/muvory-leads-n8n.json.
2. Ejecutar exclusivamente el nodo Prueba local. La rama de prueba acaba en Vista previa sin escritura. No consulta Gmail ni escribe Notion.
3. Enviar una consulta de prueba voluntaria desde la vista previa de MUVORY y confirmar que llega a contacto@muvory.cl. Inspeccionar el remitente auténtico y el asunto real. No asumir el remitente del proveedor.
4. Crear en Gmail etiqueta MUVORY-LEADS y un filtro con remitente comprobado, asunto exacto y destino corporativo. No aplicar a toda la bandeja.
5. Conectar Gmail corporativo al nodo Gmail corporativo y comprobar las opciones: mensaje recibido, búsqueda de etiqueta y asunto, ambos estados de lectura, sin spam/papelera. Verificar el esquema real de salida (id, Subject o subject, fecha). Si difiere, ajustar Normalizar consulta antes de activar.
6. Crear una integración interna de Notion con permisos de lectura e inserción, compartir solamente la base CRM con dicha integración. Guardar credencial en n8n, nunca en el repositorio ni en el chat.
7. Obtener el ID de la fuente de datos (data source ID, no confundir con database ID) del CRM. Sustituir el marcador en Configurar CRM. Seleccionar credencial Notion en ambos nodos HTTP. Mantener Notion-Version 2025-09-03, comprobar las propiedades exactas.
8. Con un correo de prueba, ejecutar la rama Gmail y verificar creación de una página. Reprocesar ese mismo ID: Buscar ID en Notion debe encontrar el registro y no crear otro. Probar error de credenciales y confirmar que el correo original sigue disponible. No activar hasta pasar todas las pruebas.
9. Activar el workflow y revisar su funcionamiento con una nueva consulta controlada.

## Operación
La notificación inicial ya es el correo recibido. Revisar diariamente los Nuevos, asignar responsable y acordar próxima acción. Los duplicados se comprueban por ID de Gmail, no por persona: dos consultas diferentes de un mismo cliente pueden ser oportunidades distintas. La comprobación previa no garantiza exclusión atómica en ejecuciones simultáneas; para volumen alto añadir un registro idempotente con restricción única. No reprocesar lotes en paralelo. Antes de activar, comprobar configuración de retención de ejecuciones; el flujo propone no guardar datos de ejecuciones exitosas, fallidas o manuales. Usar registros técnicos sin datos personales para investigar errores. No copiar datos de clientes al repositorio.

## Pendientes posteriores
- Confirmar recepción real y conexión n8n/Notion.
- Clasificar automáticamente servicio/origen a partir del formato real de los correos.
- Añadir notificación interna tras registro, y recordatorios de seguimiento.
- Aprobar política de privacidad, retención y accesos.
- Medir consultas nuevas, oportunidades, propuestas, cierres y tiempo de primera respuesta.
- No usar IA ni mensajes automáticos de ventas hasta validar el circuito básico.

## Referencias
https://docs.n8n.io/workflows/export-import/
https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/
https://docs.n8n.io/integrations/builtin/credentials/notion/
https://developers.notion.com/reference/query-a-data-source

Estado: plantilla preparada, no desplegada en una instancia de n8n. Rama de prueba validada como JavaScript; compatibilidad de nodos, autenticación, recepción y escritura reales pendientes.
