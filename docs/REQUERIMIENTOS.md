# Análisis de Requerimientos - Te Cuido

## 1. Introducción

Este documento describe los requerimientos funcionales y no funcionales de la aplicación "Te Cuido", una plataforma que conecta familias con profesionales de la salud para servicios de cuidado domiciliario.

## 2. Requerimientos Funcionales

### RF01: Registro de Usuarios

**Descripción**: Permite a familias y profesionales crear cuentas con verificación por correo electrónico o número de celular.

**Prioridad**: Alta

**Criterio de Aceptación**:
- El usuario puede registrarse seleccionando su rol (Familia o Profesional)
- Debe proporcionar información básica (nombre, email, teléfono, contraseña)
- El sistema envía un código de verificación al correo o celular
- El usuario puede verificar su cuenta ingresando el código
- Una vez verificado, puede iniciar sesión
- El sistema valida que el email/teléfono no esté ya registrado

**Casos de Uso Relacionados**:
- UC01: Registro de Familia
- UC02: Registro de Profesional
- UC03: Verificación de Cuenta

---

### RF02: Perfil Profesional

**Descripción**: Los cuidadores pueden crear y gestionar su perfil profesional, incluyendo experiencia, certificaciones, disponibilidad y tarifas.

**Prioridad**: Alta

**Criterio de Aceptación**:
- El profesional puede completar su perfil con:
  - Información personal básica
  - Foto de perfil
  - Especialidades y servicios ofrecidos
  - Experiencia laboral
  - Certificaciones y títulos (con opción de subir documentos)
  - Disponibilidad (horarios y días)
  - Tarifas por servicio
- El perfil se guarda correctamente
- El perfil es visible para las familias en las búsquedas
- El profesional puede editar su perfil en cualquier momento
- El sistema valida que las certificaciones estén vigentes

**Casos de Uso Relacionados**:
- UC04: Crear Perfil Profesional
- UC05: Editar Perfil Profesional
- UC06: Subir Certificaciones

---

### RF03: Búsqueda de Cuidadores

**Descripción**: Las familias pueden buscar cuidadores utilizando diversos filtros como ubicación, especialidad, disponibilidad, precio y calificaciones.

**Prioridad**: Alta

**Criterio de Aceptación**:
- La familia puede ingresar criterios de búsqueda:
  - Ubicación (dirección o zona)
  - Tipo de servicio requerido
  - Disponibilidad (fecha y hora)
  - Rango de precios
  - Calificación mínima
- El sistema devuelve resultados relevantes ordenados por relevancia
- Los resultados muestran información clave del profesional
- La familia puede ver el perfil completo del profesional
- La búsqueda se actualiza en tiempo real según los filtros

**Casos de Uso Relacionados**:
- UC07: Buscar Cuidadores
- UC08: Filtrar Resultados
- UC09: Ver Perfil de Profesional

---

### RF04: Sistema de Reservas

**Descripción**: Permite agendar servicios de cuidado en fechas y horarios específicos.

**Prioridad**: Alta

**Criterio de Aceptación**:
- La familia puede seleccionar un profesional disponible
- Puede elegir fecha y hora del servicio
- Puede especificar detalles del servicio (tipo de cuidado, duración, etc.)
- El sistema verifica la disponibilidad del profesional
- Se envía una solicitud de reserva al profesional
- El profesional puede aceptar o rechazar la solicitud
- Una vez aceptada, se confirma la reserva y se notifica a ambas partes
- La familia puede cancelar la reserva (con políticas de cancelación)
- El profesional puede ver todas sus reservas en un calendario

**Casos de Uso Relacionados**:
- UC10: Crear Reserva
- UC11: Aceptar/Rechazar Reserva
- UC12: Cancelar Reserva
- UC13: Ver Calendario de Reservas

---

### RF05: Valoraciones y Comentarios

**Descripción**: Los usuarios pueden calificar y dejar reseñas sobre los servicios recibidos o prestados.

**Prioridad**: Media

**Criterio de Aceptación**:
- Después de completar un servicio, ambos usuarios pueden calificar:
  - Calificación numérica (1-5 estrellas)
  - Comentario escrito (opcional)
- Las valoraciones se registran en el perfil del profesional
- Se calcula y muestra el promedio de calificaciones
- Las familias pueden ver las valoraciones antes de contratar
- El sistema permite reportar valoraciones inapropiadas
- Las valoraciones son moderadas para evitar contenido ofensivo

**Casos de Uso Relacionados**:
- UC14: Calificar Servicio
- UC15: Ver Valoraciones
- UC16: Reportar Valoración

---

### RF06: Monitoreo en Tiempo Real

**Descripción**: Los familiares pueden ver actualizaciones del estado del paciente y comunicarse con el cuidador durante el servicio.

**Prioridad**: Media

**Criterio de Aceptación**:
- Durante un servicio activo, el cuidador puede enviar actualizaciones:
  - Estado del paciente
  - Actividades realizadas
  - Fotos (opcionales, con consentimiento)
- Los familiares reciben notificaciones de las actualizaciones
- Existe un chat en tiempo real entre familia y cuidador
- El chat está disponible solo durante el servicio activo
- Se registra un historial de comunicaciones

**Casos de Uso Relacionados**:
- UC17: Enviar Actualización
- UC18: Ver Actualizaciones
- UC19: Chatear con Cuidador

---

### RF07: Sistema de Pagos

**Descripción**: Integración con pasarelas de pago para realizar transacciones seguras.

**Prioridad**: Alta

**Criterio de Aceptación**:
- La familia puede agregar métodos de pago (tarjeta, transferencia, etc.)
- El pago se procesa de forma segura al confirmar la reserva
- El sistema calcula correctamente:
  - Costo del servicio
  - Comisión de la plataforma
  - Impuestos si aplican
- Se genera un recibo digital
- El profesional recibe el pago según las políticas establecidas
- Se manejan casos de reembolso según políticas de cancelación
- Todas las transacciones quedan registradas

**Casos de Uso Relacionados**:
- UC20: Agregar Método de Pago
- UC21: Procesar Pago
- UC22: Ver Historial de Pagos
- UC23: Solicitar Reembolso

---

### RF08: Notificaciones

**Descripción**: Alertas sobre citas próximas, cambios en el estado del paciente, mensajes nuevos, etc.

**Prioridad**: Media

**Criterio de Aceptación**:
- El usuario recibe notificaciones push para:
  - Nuevas solicitudes de reserva
  - Confirmación/cancelación de reservas
  - Mensajes nuevos
  - Actualizaciones del paciente
  - Recordatorios de citas próximas
  - Cambios en el estado de pagos
- El usuario puede configurar qué notificaciones recibir
- Las notificaciones se muestran en la app y en el dispositivo
- El usuario puede ver el historial de notificaciones

**Casos de Uso Relacionados**:
- UC24: Recibir Notificación
- UC25: Configurar Notificaciones
- UC26: Ver Historial de Notificaciones

---

### RF09: Soporte Técnico y Atención al Cliente

**Descripción**: Chat o formulario para resolver dudas, reportar problemas o recibir asistencia.

**Prioridad**: Baja

**Criterio de Aceptación**:
- El usuario puede acceder a soporte desde la app
- Puede enviar consultas mediante:
  - Chat en vivo (si está disponible)
  - Formulario de contacto
  - Email de soporte
- El sistema asigna un ticket de seguimiento
- El usuario recibe respuesta en un tiempo razonable (máximo 24 horas)
- Se mantiene un historial de consultas del usuario

**Casos de Uso Relacionados**:
- UC27: Contactar Soporte
- UC28: Ver Estado de Consulta
- UC29: Ver Historial de Soporte

---

## 3. Requerimientos No Funcionales

### RNF01: Seguridad

**Descripción**: Cifrado de datos personales y médicos, autenticación segura, cumplimiento de normativas.

**Prioridad**: Crítica

**Criterio de Aceptación**:
- Todos los datos sensibles están cifrados en tránsito (HTTPS/TLS)
- Los datos almacenados están cifrados en reposo
- Implementación de autenticación de dos factores (2FA) para profesionales
- Cumplimiento con Ley 1581 de 2012 (Protección de Datos Personales - Colombia)
- Manejo seguro de datos de salud (categoría especial)
- Logs de auditoría para accesos a datos sensibles
- Protección contra ataques comunes (SQL injection, XSS, etc.)
- Políticas de contraseñas seguras

**Estándares**:
- OWASP Top 10
- ISO 27001 (buenas prácticas)
- HIPAA (referencia para datos de salud)

---

### RNF02: Usabilidad

**Descripción**: Interfaz intuitiva, accesible para personas mayores y con discapacidades.

**Prioridad**: Alta

**Criterio de Aceptación**:
- La interfaz es intuitiva y fácil de navegar
- Tiempo de aprendizaje menor a 10 minutos para usuarios básicos
- Cumplimiento con WCAG 2.1 nivel AA (accesibilidad web)
- Soporte para lectores de pantalla
- Tamaños de fuente ajustables
- Contraste adecuado de colores
- Navegación por teclado
- Textos claros y sin jerga técnica
- Feedback visual para todas las acciones

**Métricas**:
- Tasa de error del usuario < 5%
- Tiempo promedio para completar tareas principales < 2 minutos
- Satisfacción de usabilidad > 4.0/5.0

---

### RNF03: Escalabilidad

**Descripción**: Capacidad para crecer en número de usuarios y servicios sin afectar el rendimiento.

**Prioridad**: Media

**Criterio de Aceptación**:
- La aplicación puede manejar:
  - Mínimo 500 usuarios activos simultáneos
  - 100 servicios contratados al mes
  - Crecimiento futuro sin rediseño arquitectónico mayor
- Uso eficiente de recursos del servidor
- Arquitectura que permite escalamiento horizontal
- Base de datos optimizada para consultas frecuentes
- Sistema de caché para datos frecuentemente accedidos

**Métricas**:
- Tiempo de respuesta < 2 segundos bajo carga normal
- Disponibilidad > 99% durante horas pico

---

### RNF04: Disponibilidad

**Descripción**: La app debe estar disponible 24/7 con alta confiabilidad.

**Prioridad**: Alta

**Criterio de Aceptación**:
- Tiempo de actividad (uptime) > 99.5%
- Plan de respaldo y recuperación ante desastres
- Monitoreo continuo del sistema
- Alertas automáticas ante fallos
- Mantenimiento programado con notificación previa
- Redundancia en servidores críticos

**Métricas**:
- MTTR (Mean Time To Repair) < 1 hora
- RPO (Recovery Point Objective) < 15 minutos
- RTO (Recovery Time Objective) < 1 hora

---

### RNF05: Compatibilidad

**Descripción**: Funcionar en dispositivos Android e iOS, además de una versión web.

**Prioridad**: Alta

**Criterio de Aceptación**:
- Funciona en Android 8.0 (API 26) o superior
- Funciona en iOS 12.0 o superior
- Versión web responsive para navegadores modernos
- Pruebas en diferentes tamaños de pantalla
- Compatibilidad con diferentes resoluciones
- Optimización para conexiones 3G/4G/WiFi

**Dispositivos de Prueba**:
- Android: Mínimo 2 dispositivos diferentes
- iOS: Mínimo 2 dispositivos diferentes
- Navegadores: Chrome, Firefox, Safari, Edge

---

### RNF06: Mantenibilidad

**Descripción**: Código modular y documentado para facilitar actualizaciones y correcciones.

**Prioridad**: Media

**Criterio de Aceptación**:
- Código bien estructurado y organizado
- Documentación técnica completa
- Comentarios en código complejo
- Estándares de codificación consistentes
- Arquitectura modular y desacoplada
- Pruebas automatizadas (unitarias e integración)
- Versionado semántico
- Changelog mantenido

**Métricas**:
- Cobertura de pruebas > 70%
- Deuda técnica mínima
- Tiempo promedio para implementar cambios < 4 horas

---

## 4. Matriz de Trazabilidad

| Requerimiento | Prioridad | Sprint Estimado | Estado |
|--------------|-----------|----------------|--------|
| RF01 | Alta | 1-2 | Pendiente |
| RF02 | Alta | 2-3 | Pendiente |
| RF03 | Alta | 3-4 | Pendiente |
| RF04 | Alta | 4-5 | Pendiente |
| RF05 | Media | 6-7 | Pendiente |
| RF06 | Media | 5-6 | Pendiente |
| RF07 | Alta | 7-8 | Pendiente |
| RF08 | Media | 6-7 | Pendiente |
| RF09 | Baja | 9-10 | Pendiente |
| RNF01 | Crítica | Todo el proyecto | Pendiente |
| RNF02 | Alta | 1-3 | Pendiente |
| RNF03 | Media | 4-6 | Pendiente |
| RNF04 | Alta | 3-5 | Pendiente |
| RNF05 | Alta | 1-2 | Pendiente |
| RNF06 | Media | Todo el proyecto | Pendiente |

---

## 5. Glosario

- **Familia/Usuario**: Persona que contrata servicios de cuidado para sí misma o un familiar
- **Profesional/Cuidador**: Persona con certificación en salud que ofrece servicios a través de la plataforma
- **Servicio**: Sesión de cuidado prestada por un profesional a un paciente
- **Reserva**: Agendamiento de un servicio en una fecha y hora específicas
- **TRL**: Technology Readiness Level (Nivel de Maduración Tecnológica)

