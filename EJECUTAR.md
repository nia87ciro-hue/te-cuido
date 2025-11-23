# 🚀 Cómo Ejecutar la Aplicación

## Pasos Rápidos

### 1. Instalar Expo CLI (si no lo tienes)
```bash
npm install -g expo-cli
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Ejecutar la Aplicación
```bash
npm start
```

Esto abrirá Expo Go. Luego:

**Opción A: Usar tu teléfono**
1. Instala la app "Expo Go" desde Play Store (Android) o App Store (iOS)
2. Escanea el código QR que aparece en la terminal
3. ¡La app se abrirá en tu teléfono!

**Opción B: Usar emulador Android**
1. Abre Android Studio
2. Inicia un emulador Android
3. En la terminal, presiona `a` para abrir en Android

**Opción C: Usar navegador web**
1. En la terminal, presiona `w` para abrir en navegador web

## Comandos Útiles

```bash
# Iniciar servidor de desarrollo
npm start

# Limpiar caché y reiniciar
npm start -- --clear

# Ejecutar en Android
npm run android

# Ejecutar en iOS (solo Mac)
npm run ios

# Ejecutar en navegador web
npm run web
```

## Solución de Problemas

### Error: "expo not found"
```bash
npm install -g expo-cli
npm install
```

### Error: "Unable to resolve module"
```bash
# Limpiar e instalar de nuevo
rm -rf node_modules
npm install
npm start -- --clear
```

### La app no carga en el teléfono
- Asegúrate de que tu teléfono y computadora estén en la misma red WiFi
- O usa el modo túnel: `npm start -- --tunnel`

## ¡Listo! 🎉

La aplicación debería ejecutarse correctamente. Si tienes problemas, revisa que:
- Node.js esté instalado (versión 16 o superior)
- npm esté actualizado
- Tu teléfono tenga Expo Go instalado (si usas esa opción)

