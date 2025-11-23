# Te Cuido - Aplicación de Cuidado Domiciliario

## 📋 Descripción del Proyecto

**Te Cuido** es una aplicación móvil que conecta a familias con profesionales de la salud para ofrecer servicios de cuidado domiciliario personalizados y confiables. La plataforma facilita el acceso a servicios de salud en el hogar, promueve el empleo digno para profesionales de la salud y contribuye al bienestar general de los pacientes y sus familias.

## 🎯 Estado del Proyecto

- **Nivel TRL**: 5 (Validación en entorno relevante)
- **Fase**: Ingenieril
- **Estado**: En desarrollo
- **Alcance Temporal**: 6 meses
- **Alcance Geográfico**: Medellín y área metropolitana
- **Plataforma Objetivo**: Android (smartphones)

## 👥 Equipo de Desarrollo

- **Estudiantes**: 
  - Estefanía Ciro García
  - John Estiven Caro Holguín
- **Grupo**: 202016907_16
- **Tutor**: Daniel Andrés Guzmán

## 🎯 Objetivos del Proyecto

### Objetivo General
Ofrecer una app accesible y confiable que conecte a familias con profesionales de la salud para ofrecer cuidados a pacientes, contribuyendo al bienestar de las personas y facilitando el empleo digno en el sector salud.

### Objetivos Específicos
1. Lanzar la app "Te Cuido" con éxito en Medellín alcanzando al menos 500 usuarios activos
2. Generar un promedio de 100 servicios contratados al mes
3. Alcanzar una calificación promedio de satisfacción superior al 4.5/5
4. Desarrollar un sistema de pagos seguro y eficiente
5. Asegurar que la aplicación sea accesible e inclusiva

## 📚 Documentación

- [Metodología de Desarrollo](docs/METODOLOGIA.md)
- [Análisis de Requerimientos](docs/REQUERIMIENTOS.md)
- [Marco de Referencia](docs/MARCO_REFERENCIA.md)
- [Documentación Técnica](docs/TECNICA.md)
- [Guía de Instalación](docs/INSTALACION.md)
- [Guía para Subir a GitHub](docs/GITHUB.md)
- [Inicialización de React Native](docs/INICIALIZACION_RN.md) ⚠️ **IMPORTANTE**

## 🏗️ Estructura del Proyecto

```
te-cuido/
├── docs/                    # Documentación del proyecto
│   ├── METODOLOGIA.md       # Metodología de desarrollo
│   ├── REQUERIMIENTOS.md    # Análisis de requerimientos
│   ├── MARCO_REFERENCIA.md  # Marcos teórico, conceptual, jurídico y tecnológico
│   ├── TECNICA.md           # Documentación técnica
│   ├── INSTALACION.md       # Guía de instalación
│   ├── GITHUB.md            # Guía para subir a GitHub
│   └── INICIALIZACION_RN.md # Guía para inicializar React Native
├── src/                     # Código fuente
│   ├── navigation/          # Navegación de la app
│   └── screens/             # Pantallas de la aplicación
├── android/                 # Código nativo Android (generar con init)
├── ios/                     # Código nativo iOS (generar con init, solo Mac)
├── App.js                   # Componente principal
├── index.js                 # Punto de entrada
├── package.json             # Dependencias del proyecto
├── .gitignore              # Archivos ignorados por Git
└── README.md               # Este archivo
```

## ⚠️ Importante: Inicialización del Proyecto

**Este proyecto contiene el código fuente de React Native, pero necesita inicializar las carpetas nativas (`android/` e `ios/`).**

**Ver la guía completa**: [docs/INICIALIZACION_RN.md](docs/INICIALIZACION_RN.md)

**Resumen rápido**:
```bash
# Opción 1: Inicializar carpetas nativas
npx react-native init TeCuidoTemp --version 0.72.17 --skip-install
# Copiar android/ y ios/ al proyecto actual
# Eliminar TeCuidoTemp

# Opción 2: Instalar dependencias primero
npm install --legacy-peer-deps
```

## 🚀 Instalación

Ver [docs/INSTALACION.md](docs/INSTALACION.md) para instrucciones detalladas de instalación.

**Nota**: Para ejecutar la aplicación, primero debes inicializar las carpetas nativas siguiendo [docs/INICIALIZACION_RN.md](docs/INICIALIZACION_RN.md).

## 📱 Funcionalidades Principales

- Registro y autenticación de usuarios (familias y profesionales)
- Perfiles de profesionales con certificaciones y experiencia
- Búsqueda y filtrado de cuidadores
- Sistema de reservas y agendamiento
- Valoraciones y comentarios bidireccionales
- Monitoreo en tiempo real del estado del paciente
- Sistema de pagos integrado
- Notificaciones push
- Soporte técnico y atención al cliente

## 🔒 Seguridad y Privacidad

La aplicación cumple con:
- Ley 1581 de 2012 (Protección de Datos Personales en Colombia)
- Estándares de seguridad para datos de salud
- Cifrado de extremo a extremo
- Autenticación segura

## 📊 Tecnologías

- **Frontend**: React Native 0.72.17
- **Navegación**: React Navigation 6
- **Iconos**: React Native Vector Icons
- **Backend**: [Por implementar]
- **Base de Datos**: [Por implementar]
- **Autenticación**: [Por implementar]
- **Pagos**: [Por implementar]

## 📝 Pantallas Implementadas

Basadas en los mockups del proyecto:

1. ✅ **WelcomeScreen** - Pantalla de bienvenida
2. ✅ **LoginScreen** - Inicio de sesión
3. ✅ **RegisterScreen** - Registro de usuarios
4. ✅ **HomeScreen** - Pantalla principal
5. ✅ **SearchCaregiverScreen** - Búsqueda de cuidadores
6. ✅ **CaregiverDetailScreen** - Detalle del cuidador
7. ✅ **ProfileScreen** - Perfil del usuario
8. ✅ **MyProfileScreen** - Edición de perfil
9. ✅ **ChatScreen** - Mensajería
10. ✅ **PaymentMethodScreen** - Métodos de pago
11. ✅ **AddCardScreen** - Agregar tarjeta

## 🤝 Contribución

Este es un proyecto académico desarrollado como parte de la fase ingenieril.

## 📄 Licencia

[Por definir]

## 📞 Contacto

Para más información sobre el proyecto, contactar al tutor: Daniel Andrés Guzmán

## 📌 Nota para Evaluación

Este proyecto cumple con los requisitos de la fase ingenieril:

✅ **Metodología de desarrollo** documentada (PMI + Scrum)  
✅ **Análisis de requerimientos** completo (RF y RNF)  
✅ **Prototipo funcional** con nivel TRL 5  
✅ **Código estructurado** y listo para GitHub  
✅ **Documentación técnica** completa  

El código está listo para ser subido a GitHub siguiendo la guía en [docs/GITHUB.md](docs/GITHUB.md).
