# Guía de Instalación - Te Cuido

## Requisitos Previos

### Para Desarrollo

- **Node.js**: Versión 16.x o superior (recomendado 18.x)
- **npm** o **yarn**: Gestor de paquetes
- **Git**: Control de versiones
- **Android Studio**: Para desarrollo Android
  - Android SDK
  - Android SDK Platform 33
  - Android Virtual Device (AVD)
- **Java Development Kit (JDK)**: Versión 11 o superior
- **Editor de código**: VS Code recomendado

### Para Producción

- Servidor con Node.js 16.x o superior
- Base de datos (PostgreSQL/MySQL/MongoDB)
- Servidor de aplicaciones
- Certificado SSL para HTTPS

## Instalación del Proyecto

### 1. Clonar el Repositorio

```bash
git clone https://github.com/[usuario]/te-cuido.git
cd te-cuido
```

### 2. Instalar Dependencias

```bash
# Instalar dependencias del proyecto
npm install

# Si hay conflictos de dependencias, usar:
npm install --legacy-peer-deps

# O con yarn (alternativa)
yarn install
```

**Nota**: Si encuentras errores de dependencias, usa `--legacy-peer-deps` como solución temporal.

### 3. Configurar Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
# Base de datos
DB_HOST=localhost
DB_PORT=5432
DB_NAME=te_cuido
DB_USER=usuario
DB_PASSWORD=contraseña

# API
API_PORT=3000
API_URL=http://localhost:3000

# JWT
JWT_SECRET=tu_secreto_jwt_aqui
JWT_EXPIRES_IN=24h

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_contraseña

# Pasarela de Pagos
PAYMENT_GATEWAY_API_KEY=tu_api_key
PAYMENT_GATEWAY_SECRET=tu_secret

# Firebase (para notificaciones push)
FIREBASE_PROJECT_ID=tu_proyecto_id
FIREBASE_PRIVATE_KEY=tu_private_key
FIREBASE_CLIENT_EMAIL=tu_client_email
```

### 4. Configurar Android (Solo para desarrollo móvil)

#### Configurar variables de entorno de Android

**Windows:**
```bash
# Agregar a las variables de entorno del sistema
ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools
```

**Linux/Mac:**
```bash
# Agregar a ~/.bashrc o ~/.zshrc
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

### 5. Iniciar el Servidor de Desarrollo

```bash
# Iniciar Metro Bundler
npm start

# En otra terminal, ejecutar en Android
npm run android

# O para iOS (solo en Mac)
npm run ios
```

## Instalación para Aplicación Móvil

### Android

1. **Abrir Android Studio** y configurar el SDK
2. **Crear un AVD** (Android Virtual Device) desde Android Studio
3. **Conectar un dispositivo físico** (opcional):
   - Habilitar "Opciones de desarrollador" en el dispositivo
   - Activar "Depuración USB"
   - Conectar por USB

```bash
# Verificar que el dispositivo está conectado
adb devices

# Ejecutar en Android
npm run android
```

### iOS (Solo en macOS)

```bash
# Instalar CocoaPods (si no está instalado)
sudo gem install cocoapods

# Instalar dependencias de iOS
cd ios
pod install
cd ..

# Ejecutar en iOS
npm run ios
```

## Verificación de la Instalación

1. El servidor Metro debe iniciar sin errores
2. La aplicación debe compilar y ejecutarse en el emulador/dispositivo
3. Deberías ver la pantalla de bienvenida de "Te Cuido"

## Solución de Problemas Comunes

### Error: "Port already in use"
```bash
# Windows
netstat -ano | findstr :8081
taskkill /PID [PID] /F

# Linux/Mac
lsof -ti:8081 | xargs kill
```

### Error: "Unable to resolve dependency"
```bash
# Limpiar e instalar de nuevo
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Error: "SDK location not found"
- Verificar que ANDROID_HOME está configurado correctamente
- Crear archivo `local.properties` en `android/` con:
  ```
  sdk.dir=C:\\Users\\TU_USUARIO\\AppData\\Local\\Android\\Sdk
  ```

### Error: "Command not found: react-native"
```bash
# Instalar React Native CLI globalmente
npm install -g react-native-cli
```

### Error: "Metro bundler failed"
```bash
# Limpiar caché de Metro
npm start -- --reset-cache
```

### Error de dependencias peer
```bash
# Usar legacy peer deps
npm install --legacy-peer-deps

# O forzar la instalación
npm install --force
```

## Comandos Útiles

```bash
# Limpiar proyecto
npm run clean

# Ver logs de Android
adb logcat

# Ver logs de iOS
npx react-native log-ios

# Verificar versión de Node
node --version

# Verificar versión de npm
npm --version

# Verificar instalación de React Native
npx react-native --version
```

## Próximos Pasos

1. Revisar la [Documentación Técnica](TECNICA.md)
2. Leer la [Guía de Contribución](../CONTRIBUTING.md) (si aplica)
3. Explorar los [Casos de Uso](../docs/REQUERIMIENTOS.md)
4. Configurar el backend y la base de datos
5. Implementar las funcionalidades pendientes

## Notas Importantes

- **React Native 0.72** requiere **React 18.2.0** exactamente
- Algunas dependencias pueden requerir `--legacy-peer-deps`
- Asegúrate de tener al menos **8GB de RAM** para el desarrollo
- El emulador de Android puede ser lento; considera usar un dispositivo físico
