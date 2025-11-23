# Documentación Técnica - Te Cuido

## Arquitectura del Sistema

### Arquitectura General

```
┌─────────────────┐
│   Aplicación    │
│     Móvil       │
│  (React Native) │
└────────┬────────┘
         │
         │ HTTPS/REST API
         │
┌────────▼────────┐
│   Backend API   │
│   (Node.js)     │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│   DB  │ │ Cache │
│(PostgreSQL)│ │(Redis)│
└───────┘ └───────┘
```

### Componentes Principales

1. **Frontend Móvil**: Aplicación React Native para Android e iOS
2. **Backend API**: Servidor Node.js con Express
3. **Base de Datos**: PostgreSQL para datos persistentes
4. **Cache**: Redis para sesiones y datos temporales
5. **Servicios Externos**:
   - Pasarela de pagos
   - Servicio de notificaciones push (Firebase)
   - Servicio de geolocalización
   - Servicio de email

## Stack Tecnológico

### Frontend
- **Framework**: React Native
- **Navegación**: React Navigation
- **Estado**: Redux / Context API
- **UI Components**: React Native Elements / NativeBase
- **Formularios**: Formik + Yup
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize / TypeORM
- **Autenticación**: JWT + Passport.js
- **Validación**: Joi / express-validator
- **Documentación API**: Swagger

### Base de Datos
- **Principal**: PostgreSQL
- **Cache**: Redis
- **Archivos**: AWS S3 / Cloudinary

### DevOps
- **Control de Versiones**: Git / GitHub
- **CI/CD**: GitHub Actions
- **Monitoreo**: Sentry
- **Logs**: Winston / Morgan

## Estructura del Código

```
src/
├── app/                    # Lógica de aplicación
│   ├── controllers/        # Controladores
│   ├── services/           # Lógica de negocio
│   ├── models/             # Modelos de datos
│   └── middleware/         # Middleware personalizado
├── components/             # Componentes reutilizables
│   ├── common/             # Componentes comunes
│   ├── forms/              # Componentes de formularios
│   └── layout/             # Componentes de layout
├── screens/                # Pantallas de la app
│   ├── auth/               # Autenticación
│   ├── home/               # Inicio
│   ├── search/             # Búsqueda
│   ├── profile/            # Perfiles
│   └── services/           # Servicios
├── services/               # Servicios externos
│   ├── api/                # Cliente API
│   ├── auth/               # Autenticación
│   ├── notifications/      # Notificaciones
│   ├── payments/           # Pagos
│   └── storage/            # Almacenamiento
├── utils/                  # Utilidades
│   ├── constants/          # Constantes
│   ├── helpers/            # Funciones helper
│   └── validators/         # Validadores
└── config/                 # Configuración
    ├── database.js         # Config DB
    ├── auth.js             # Config auth
    └── env.js              # Variables de entorno
```

## Modelos de Datos

### Usuario (User)
```javascript
{
  id: UUID,
  email: String,
  phone: String,
  password: String (hashed),
  role: Enum ['family', 'professional'],
  status: Enum ['active', 'inactive', 'suspended'],
  createdAt: Date,
  updatedAt: Date
}
```

### Perfil Profesional (ProfessionalProfile)
```javascript
{
  id: UUID,
  userId: UUID (FK),
  firstName: String,
  lastName: String,
  photo: String (URL),
  specialties: Array,
  experience: Number,
  certifications: Array,
  availability: JSON,
  hourlyRate: Decimal,
  rating: Decimal,
  totalReviews: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Servicio (Service)
```javascript
{
  id: UUID,
  familyId: UUID (FK),
  professionalId: UUID (FK),
  type: Enum,
  date: Date,
  startTime: Time,
  endTime: Time,
  status: Enum ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
  address: String,
  notes: Text,
  createdAt: Date,
  updatedAt: Date
}
```

### Reserva (Booking)
```javascript
{
  id: UUID,
  serviceId: UUID (FK),
  status: Enum ['pending', 'accepted', 'rejected', 'cancelled'],
  requestedAt: Date,
  respondedAt: Date
}
```

### Pago (Payment)
```javascript
{
  id: UUID,
  serviceId: UUID (FK),
  amount: Decimal,
  commission: Decimal,
  status: Enum ['pending', 'completed', 'refunded'],
  paymentMethod: String,
  transactionId: String,
  createdAt: Date
}
```

### Valoración (Review)
```javascript
{
  id: UUID,
  serviceId: UUID (FK),
  reviewerId: UUID (FK),
  revieweeId: UUID (FK),
  rating: Number (1-5),
  comment: Text,
  createdAt: Date
}
```

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `POST /api/auth/verify` - Verificación de cuenta
- `POST /api/auth/refresh` - Renovar token
- `POST /api/auth/logout` - Cerrar sesión

### Usuarios
- `GET /api/users/profile` - Obtener perfil
- `PUT /api/users/profile` - Actualizar perfil
- `POST /api/users/profile/photo` - Subir foto

### Profesionales
- `GET /api/professionals` - Listar profesionales
- `GET /api/professionals/:id` - Obtener profesional
- `GET /api/professionals/search` - Buscar profesionales
- `POST /api/professionals/certifications` - Subir certificación

### Servicios
- `GET /api/services` - Listar servicios
- `GET /api/services/:id` - Obtener servicio
- `POST /api/services` - Crear servicio
- `PUT /api/services/:id` - Actualizar servicio
- `POST /api/services/:id/cancel` - Cancelar servicio

### Reservas
- `POST /api/bookings` - Crear reserva
- `PUT /api/bookings/:id/accept` - Aceptar reserva
- `PUT /api/bookings/:id/reject` - Rechazar reserva

### Pagos
- `POST /api/payments` - Procesar pago
- `GET /api/payments/:id` - Obtener pago
- `POST /api/payments/:id/refund` - Reembolsar

### Valoraciones
- `POST /api/reviews` - Crear valoración
- `GET /api/reviews/:professionalId` - Obtener valoraciones

## Seguridad

### Autenticación
- JWT (JSON Web Tokens) para autenticación
- Tokens con expiración de 24 horas
- Refresh tokens para renovación
- Autenticación de dos factores (2FA) para profesionales

### Autorización
- Roles: `family`, `professional`, `admin`
- Middleware de autorización por roles
- Validación de permisos por recurso

### Protección de Datos
- Cifrado en tránsito (HTTPS/TLS)
- Cifrado en reposo (AES-256)
- Hashing de contraseñas (bcrypt)
- Sanitización de inputs
- Validación de datos

### Cumplimiento
- Ley 1581 de 2012 (Colombia)
- Protección de datos de salud
- Consentimiento explícito
- Derechos ARCO

## Testing

### Tipos de Pruebas
- **Unitarias**: Funciones y componentes individuales
- **Integración**: Interacción entre componentes
- **E2E**: Flujos completos de usuario

### Herramientas
- Jest (testing framework)
- React Native Testing Library
- Supertest (API testing)
- Detox (E2E testing)

### Cobertura
- Objetivo: > 70% de cobertura
- Pruebas críticas: 100% de cobertura

## Despliegue

### Ambientes
- **Development**: Desarrollo local
- **Staging**: Pruebas pre-producción
- **Production**: Producción

### Proceso de Despliegue
1. Merge a rama principal
2. Ejecución de tests automatizados
3. Build de la aplicación
4. Despliegue a staging
5. Pruebas en staging
6. Despliegue a producción
7. Monitoreo post-despliegue

## Monitoreo y Logs

### Métricas
- Tiempo de respuesta de API
- Tasa de errores
- Uso de recursos
- Actividad de usuarios

### Logs
- Niveles: error, warn, info, debug
- Rotación de logs
- Almacenamiento centralizado

## Mantenimiento

### Versionado
- Semántico: MAJOR.MINOR.PATCH
- Changelog mantenido
- Tags en Git

### Actualizaciones
- Dependencias actualizadas regularmente
- Parches de seguridad inmediatos
- Actualizaciones mayores planificadas

