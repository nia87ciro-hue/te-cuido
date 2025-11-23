# Guía para Subir el Proyecto a GitHub

## Pasos para Subir el Código a GitHub

### 1. Crear un Repositorio en GitHub

1. Inicia sesión en [GitHub](https://github.com)
2. Haz clic en el botón "+" en la esquina superior derecha
3. Selecciona "New repository"
4. Completa la información:
   - **Repository name**: `te-cuido` o `te-cuido-app`
   - **Description**: "Aplicación móvil que conecta familias con profesionales de la salud para servicios de cuidado domiciliario"
   - **Visibility**: Público o Privado (según lo requiera tu institución)
   - **NO** marques "Initialize this repository with a README" (ya tenemos uno)
5. Haz clic en "Create repository"

### 2. Inicializar Git en el Proyecto Local

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar repositorio Git
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Fase ingenieril - Prototipo funcional TRL5"
```

### 3. Conectar con el Repositorio Remoto

```bash
# Agregar el repositorio remoto (reemplaza USERNAME con tu usuario de GitHub)
git remote add origin https://github.com/USERNAME/te-cuido.git

# Verificar que se agregó correctamente
git remote -v
```

### 4. Subir el Código a GitHub

```bash
# Cambiar a la rama main (si es necesario)
git branch -M main

# Subir el código
git push -u origin main
```

Si te pide autenticación, puedes usar:
- **Personal Access Token** (recomendado)
- **GitHub CLI**
- **SSH keys**

### 5. Configurar Personal Access Token (si es necesario)

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Genera un nuevo token con permisos `repo`
3. Copia el token y úsalo como contraseña cuando Git lo solicite

## Estructura del Repositorio en GitHub

Una vez subido, tu repositorio debería tener esta estructura:

```
te-cuido/
├── .gitignore
├── App.js
├── README.md
├── app.json
├── babel.config.js
├── index.js
├── metro.config.js
├── package.json
├── docs/
│   ├── GITHUB.md
│   ├── INSTALACION.md
│   ├── MARCO_REFERENCIA.md
│   ├── METODOLOGIA.md
│   ├── REQUERIMIENTOS.md
│   └── TECNICA.md
└── src/
    ├── navigation/
    │   └── MainNavigator.js
    └── screens/
        ├── AddCardScreen.js
        ├── CaregiverDetailScreen.js
        ├── ChatScreen.js
        ├── HomeScreen.js
        ├── LoginScreen.js
        ├── MyProfileScreen.js
        ├── PaymentMethodScreen.js
        ├── ProfileScreen.js
        ├── RegisterScreen.js
        ├── SearchCaregiverScreen.js
        └── WelcomeScreen.js
```

## Comandos Git Útiles

### Ver el estado del repositorio
```bash
git status
```

### Agregar archivos específicos
```bash
git add nombre-archivo.js
```

### Hacer commit de cambios
```bash
git commit -m "Descripción del cambio"
```

### Subir cambios
```bash
git push
```

### Ver el historial de commits
```bash
git log
```

### Crear una nueva rama
```bash
git checkout -b nombre-rama
```

### Cambiar de rama
```bash
git checkout nombre-rama
```

## Buenas Prácticas para Commits

- **Mensajes descriptivos**: Describe claramente qué cambiaste
- **Commits frecuentes**: Haz commits pequeños y frecuentes
- **No commits de archivos temporales**: Asegúrate de que `.gitignore` esté configurado correctamente

Ejemplos de buenos mensajes de commit:
```
feat: Agregar pantalla de búsqueda de cuidadores
fix: Corregir error en formulario de registro
docs: Actualizar documentación de requerimientos
style: Mejorar diseño de pantalla de inicio
refactor: Reorganizar estructura de navegación
```

## Configuración Adicional Recomendada

### 1. Agregar Descripción al Repositorio
En la página del repositorio en GitHub, edita la descripción para incluir:
- "Proyecto académico - Fase Ingenieril"
- "TRL 5 - Prototipo Funcional"
- "Grupo: 202016907_16"

### 2. Agregar Topics (Etiquetas)
En la página del repositorio, haz clic en el engranaje junto a "About" y agrega topics como:
- `react-native`
- `mobile-app`
- `healthcare`
- `colombia`
- `unad`

### 3. Configurar README.md
El README.md ya está configurado con toda la información del proyecto.

## Solución de Problemas Comunes

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/USERNAME/te-cuido.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

### Olvidaste agregar un archivo al commit anterior
```bash
git add archivo-olvidado.js
git commit --amend --no-edit
git push --force
```

## Información del Proyecto para GitHub

**Nombre del Repositorio**: `te-cuido` o `te-cuido-app`

**Descripción**: 
Aplicación móvil que conecta familias con profesionales de la salud para servicios de cuidado domiciliario. Proyecto desarrollado como parte de la fase ingenieril con nivel TRL 5.

**Equipo**:
- Estefanía Ciro García
- John Estiven Caro Holguín

**Grupo**: 202016907_16

**Tutor**: Daniel Andrés Guzmán

**Institución**: UNAD

