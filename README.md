# Bienvenido a tu app de Expo 👋

Este es un proyecto de [Expo](https://expo.dev) creado con [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Primeros pasos

   Clonar el repositorio

   ```bash
   git clone https://github.com/Jimb055/FEFsplash.git
   ```

 Instala las dependencias

   ```bash
   npm install
   ```

 Inicia la aplicación

   ```bash
   npx expo start
   ```

En la salida encontrarás opciones para abrir la app en:

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), un entorno limitado para probar el desarrollo de aplicaciones con Expo

Puedes empezar a desarrollar editando los archivos dentro del directorio **app**. Este proyecto usa [rutas basadas en archivos](https://docs.expo.dev/router/introduction).

## 📌 Descripción del Proyecto
Aplicación móvil multiplataforma desarrollada con **React Native** con Expo (Managed Workflow) diseñada para la gestión informativa del fixture y esquema táctico de la Selección Ecuatoriana de Fútbol ("La Tri") de cara a la Copa Mundial de la FIFA 2026. 

El proyecto implementa una identidad visual corporativa basada en los colores institucionales de la Federación Ecuatoriana de Fútbol (FEF), un flujo de precarga temporizado y enrutamiento dinámico para el despliegue de eventos.

---

## 🛠️ Arquitectura y Tecnologías Utilizadas

* **Framework Base:** React Native con Expo (SDK Moderno).
* **Enrutamiento:** `expo-router` utilizando navegación nativa basada en archivos (*File-based Routing*).
* **Gestión de Estados:** React Hooks (`useState`, `useEffect`) para el control de ciclos de vida de carga.
* **Diseño de UI:** Componentes nativos optimizados (`ScrollView`, `TouchableOpacity`, `Dimensions`).
* **Fuente de Datos:** Configuración estática y paso de parámetros dinámicos basados en la documentación oficial del Grupo E del Mundial 2026.

---

## 🚀 Características Principales

1. **Splash Screen Simulation:** Flujo visual de bienvenida brandeado con el color amarillo oficial (`#FFD100`) y el escudo de la FEF, controlado por software para asegurar la persistencia visual antes de renderizar el hilo principal.
2. **Fixture Oficial (Grupo E):** Pantalla principal con tarjetas interactivas tricolores que muestran los tres encuentros clave de la fase de grupos (Costa de Marfil, Curazao y Alemania).
3. **Navegación Dinámica:** Paso de parámetros en tiempo de ejecución (`useLocalSearchParams`) para inyectar la sede, fecha, hora y estadio específicos al presionar cualquier encuentro.
4. **Pizarra Táctica:** Despliegue del once probable y esquema táctico de juego (3-4-3) bajo la dirección técnica de la selección.

---

## 📂 Estructura de Archivos Clave

```text
├── app/
│   ├── (tabs)/
│   │   └── index.tsx      # Home Screen, Fixture y lógica de precarga
│   └── partido.tsx        # Pantalla dinámica de detalles del encuentro
├── assets/
│   └── images/
│       └── splash.png     # Asset institucional del escudo de la FEF
├── app.json               # Configuración del empaquetador y metadatos de Expo
└── package.json           # Dependencias del proyecto