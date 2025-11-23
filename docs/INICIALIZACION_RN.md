# Guía de Inicialización de React Native

## Problema: "Android project not found"

Este error ocurre porque React Native necesita las carpetas nativas (`android/` e `ios/`) que se generan al inicializar un proyecto nuevo.

## Solución: Inicializar el Proyecto React Native

Tienes dos opciones:

### Opción 1: Inicializar en el Proyecto Actual (Recomendado)

**Paso 1**: Asegúrate de estar en la raíz del proyecto (no en `src/`)

```bash
cd C:\Users\LENOVO\Desktop\nuevo_n
```

**Paso 2**: Instala React Native CLI globalmente (si no lo tienes)

```bash
npm install -g react-native-cli
```

**Paso 3**: Inicializa las carpetas nativas

```bash
npx react-native init TeCuido --skip-install
```

Esto creará un proyecto nuevo. Luego copia las carpetas `android/` e `ios/` a tu proyecto actual.

**O mejor aún**, usa este comando para inicializar solo las carpetas nativas:

```bash
npx @react-native-community/cli init TeCuidoTemp --skip-install
```

Luego copia las carpetas:
- Copia `TeCuidoTemp/android/` a `nuevo_n/android/`
- Copia `TeCuidoTemp/ios/` a `nuevo_n/ios/` (solo si tienes Mac)
- Elimina la carpeta temporal `TeCuidoTemp/`

### Opción 2: Crear Proyecto Nuevo y Migrar Código (Más Limpio)

**Paso 1**: Crea un proyecto React Native nuevo

```bash
cd C:\Users\LENOVO\Desktop
npx react-native init TeCuido --version 0.72.17
cd TeCuido
```

**Paso 2**: Copia tus archivos al proyecto nuevo

```bash
# Copia el código fuente
xcopy /E /I ..\nuevo_n\src src
# Copia los archivos de configuración
copy ..\nuevo_n\App.js .
copy ..\nuevo_n\index.js .
copy ..\nuevo_n\babel.config.js .
copy ..\nuevo_n\metro.config.js .
copy ..\nuevo_n\app.json .
# Copia la documentación
xcopy /E /I ..\nuevo_n\docs docs
copy ..\nuevo_n\README.md .
copy ..\nuevo_n\.gitignore .
```

**Paso 3**: Instala las dependencias

```bash
npm install --legacy-peer-deps
```

**Paso 4**: Actualiza el `package.json` con tus dependencias personalizadas

## Opción 3: Script Automatizado (Windows)

Crea un archivo `init-android.bat` en la raíz del proyecto:

```batch
@echo off
echo Inicializando proyecto React Native...

REM Crear proyecto temporal
npx react-native init TeCuidoTemp --version 0.72.17 --skip-install

REM Copiar carpetas nativas
xcopy /E /I /Y TeCuidoTemp\android android
if exist TeCuidoTemp\ios xcopy /E /I /Y TeCuidoTemp\ios ios

REM Limpiar
rmdir /S /Q TeCuidoTemp

echo Proyecto inicializado correctamente!
echo Ahora ejecuta: npm install --legacy-peer-deps
```

Luego ejecuta:
```bash
init-android.bat
```

## Verificación

Después de inicializar, verifica que existan estas carpetas:

```
nuevo_n/
├── android/          ← Debe existir
├── ios/             ← Debe existir (solo Mac)
├── src/
├── App.js
├── package.json
└── ...
```

## Configuración Adicional Necesaria

### 1. Configurar `android/app/build.gradle`

Asegúrate de que el `applicationId` sea correcto:

```gradle
android {
    defaultConfig {
        applicationId "com.tecuido"
        // ...
    }
}
```

### 2. Configurar `android/app/src/main/AndroidManifest.xml`

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <application
        android:name=".MainApplication"
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:allowBackup="false"
        android:theme="@style/AppTheme">
        <activity
            android:name=".MainActivity"
            android:label="@string/app_name"
            android:configChanges="keyboard|keyboardHidden|orientation|screenLayout|screenSize|smallestScreenSize|uiMode"
            android:launchMode="singleTask"
            android:windowSoftInputMode="adjustResize"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

### 3. Configurar `android/app/src/main/java/com/tecuido/MainActivity.java`

```java
package com.tecuido;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;

public class MainActivity extends ReactActivity {
  @Override
  protected String getMainComponentName() {
    return "TeCuido";
  }

  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        DefaultNewArchitectureEntryPoint.getFabricEnabled()
    );
  }
}
```

## Después de Inicializar

1. **Instala dependencias**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Inicia Metro Bundler**:
   ```bash
   npm start
   ```

3. **Ejecuta en Android** (en otra terminal):
   ```bash
   npm run android
   ```

## Nota Importante

Para un proyecto académico en fase ingenieril (TRL 5), **no es estrictamente necesario** tener la app ejecutándose completamente. Lo importante es:

✅ Tener el código fuente estructurado  
✅ Tener la documentación completa  
✅ Tener el proyecto en GitHub  
✅ Demostrar que el prototipo está diseñado y estructurado  

La ejecución completa puede ser parte de fases posteriores.

## Alternativa: Usar Expo (Más Simple)

Si prefieres una solución más simple para el prototipo, puedes usar Expo:

```bash
npm install -g expo-cli
npx create-expo-app TeCuido
```

Luego migra tu código a la estructura de Expo.

