# React Native - Guía de Aprendizaje 2025

Este proyecto es una aplicación de aprendizaje de React Native con Expo, enfocada en entender la navegación moderna.

## 📱 ¿Qué es React Native?

React Native es un framework de JavaScript para crear aplicaciones móviles nativas para iOS y Android usando React. El código se escribe una vez y funciona en ambas plataformas.

## 🚀 Inicialización de Proyectos (Actualizado 2025)

### Opción 1: Expo (Recomendado para principiantes)

Expo es la forma más fácil de empezar con React Native. Incluye herramientas, librerías y servicios.

```bash
# Crear proyecto con Expo Router (navegación basada en archivos - MODERNO)
npx create-expo-app@latest my-app

# O con plantilla específica
npx create-expo-app@latest my-app --template blank
npx create-expo-app@latest my-app --template tabs  # Incluye navegación por pestañas
```

**Ventajas de Expo:**
- No necesitas Xcode (Mac) o Android Studio configurado inicialmente
- Hot reload automático
- Fácil de probar en dispositivos físicos con Expo Go
- Muchas APIs listas para usar (cámara, notificaciones, etc.)

### Opción 2: React Native CLI (Más control)

Para proyectos que necesitan módulos nativos personalizados o más control.

```bash
# Requiere tener configurado Xcode (iOS) y/o Android Studio
npx react-native init MyApp

# Con TypeScript
npx react-native init MyApp --template react-native-template-typescript
```

**Ventajas de React Native CLI:**
- Control total sobre configuración nativa
- Mejor para aplicaciones empresariales complejas
- Acceso a cualquier módulo nativo

### Opción 3: Expo con React Navigation (Sistema tradicional)

Si prefieres usar React Navigation en lugar de Expo Router:

```bash
# 1. Crear proyecto Expo básico (sin router)
npx create-expo-app@latest my-app --template blank

# 2. Instalar React Navigation
cd my-app
npm install @react-navigation/native

# 3. Instalar dependencias requeridas
npx expo install react-native-screens react-native-safe-area-context

# 4. Instalar navegadores específicos según necesites
npm install @react-navigation/native-stack  # Stack Navigator (más común)
npm install @react-navigation/bottom-tabs   # Pestañas inferiores
npm install @react-navigation/drawer        # Menú lateral
```

## 🎯 Diferencias Clave: Expo Router vs React Navigation

### Expo Router (File-based Routing) - **MODERNO 2024/2025**
```
app/
  _layout.tsx      → Layout raíz
  index.tsx        → Pantalla principal (/)
  about.tsx        → Pantalla /about
  (tabs)/          → Grupo de pestañas
    _layout.tsx    → Layout de pestañas
    home.tsx       → /home
    profile.tsx    → /profile
```

**Cómo funciona:** Las rutas se crean automáticamente según la estructura de archivos (como Next.js)

### React Navigation (Code-based Routing) - **TRADICIONAL**
```javascript
// App.js
const Stack = createNativeStackNavigator();

<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="About" component={AboutScreen} />
  </Stack.Navigator>
</NavigationContainer>
```

**Cómo funciona:** Defines las rutas manualmente en código JavaScript

## 🏃‍♂️ Ejecutar Este Proyecto

```bash
# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start
# o
npx expo start

# Ejecutar en plataforma específica
npm run ios        # Simulador iOS (solo Mac)
npm run android    # Emulador Android
npm run web        # Navegador web
```

### Ver la app en tu dispositivo físico

1. Instala **Expo Go** desde App Store (iOS) o Play Store (Android)
2. Ejecuta `npm start`
3. Escanea el código QR que aparece en la terminal

## 📚 Recursos de Aprendizaje

- **Expo Router Docs:** https://docs.expo.dev/router/introduction/
- **React Navigation Docs:** https://reactnavigation.org/
- **React Native Docs:** https://reactnative.dev/

## 📖 Documentación de este proyecto

- [NAVIGATION.md](./docs/NAVIGATION.md) - Guía completa de navegación actualizada
- [EXPO_ROUTER.md](./docs/EXPO_ROUTER.md) - Cómo usar Expo Router (basado en archivos)
- [REACT_NAVIGATION.md](./docs/REACT_NAVIGATION.md) - Cómo usar React Navigation (tradicional)

## 🛠️ Tecnologías en este Proyecto

- **React Native** 0.81.5
- **Expo** SDK 54
- **Expo Router** 6.0.21 (navegación basada en archivos)
- **React Navigation** 7.x (también instalado para comparación)
- **TypeScript** 5.9.2

## ⚠️ Nota sobre Cursos Desactualizados

Si estás siguiendo un curso antiguo, ten en cuenta:

1. **Antes de 2023:** La mayoría usaba solo React Navigation
2. **2023-2025:** Expo Router se convirtió en el estándar para proyectos Expo
3. Este proyecto incluye **ambos sistemas** instalados para que aprendas los dos

**Recomendación:** Aprende Expo Router si empiezas de cero (es más simple), pero conoce React Navigation porque muchos proyectos existentes lo usan.

## 📝 Estructura del Proyecto

```
myApp/
├── app/                    # Expo Router - navegación basada en archivos
│   ├── _layout.tsx        # Layout raíz
│   ├── (tabs)/            # Grupo de pestañas
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── modal.tsx
├── components/            # Componentes reutilizables
├── hooks/                 # Custom hooks
├── constants/             # Constantes (colores, temas, etc.)
├── docs/                  # Documentación detallada
└── assets/               # Imágenes, fuentes, etc.
```

## 🎓 Orden de Aprendizaje Recomendado

1. ✅ Entender componentes básicos de React Native (View, Text, ScrollView)
2. ✅ Aprender navegación con Expo Router (más moderno y simple)
3. ✅ Conocer React Navigation (para mantener proyectos legacy)
4. ✅ Practicar con ejemplos en ambos sistemas

Lee la documentación en la carpeta `docs/` para profundizar en cada tema.
