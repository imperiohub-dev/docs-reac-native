# 📱 Estructura del Proyecto - Guía Visual

## 🗂️ Estructura Completa de Archivos

```
myApp/
│
├── 📄 README.md                    → Guía principal (EMPIEZA AQUÍ)
├── 📄 PROYECTO.md                  → Este archivo (estructura del proyecto)
├── 📄 package.json                 → Dependencias instaladas
│
├── 📁 app/                         → 🔥 EXPO ROUTER (navegación basada en archivos)
│   ├── _layout.tsx                 → Layout raíz (Stack principal)
│   ├── modal.tsx                   → Pantalla modal de ejemplo
│   │
│   └── 📁 (tabs)/                  → Grupo de pestañas (los paréntesis NO afectan URL)
│       ├── _layout.tsx             → Configuración de pestañas
│       ├── index.tsx               → Tab 1: Inicio (ruta: /)
│       └── explore.tsx             → Tab 2: Explorar (ruta: /explore)
│
├── 📁 components/                  → Componentes reutilizables
│   ├── external-link.tsx           → Link a URLs externas
│   ├── haptic-tab.tsx              → Tab con vibración háptica
│   ├── hello-wave.tsx              → Animación de saludo 👋
│   ├── parallax-scroll-view.tsx    → Scroll con efecto parallax
│   ├── themed-text.tsx             → Texto con tema (claro/oscuro)
│   └── themed-view.tsx             → View con tema (claro/oscuro)
│
├── 📁 hooks/                       → Custom hooks
│   ├── use-color-scheme.ts         → Detectar tema claro/oscuro
│   └── use-theme-color.ts          → Obtener colores según tema
│
├── 📁 constants/                   → Constantes y configuración
│   └── Colors.ts                   → Paleta de colores
│
├── 📁 assets/                      → Recursos estáticos
│   ├── images/                     → Imágenes
│   └── fonts/                      → Fuentes personalizadas
│
├── 📁 docs/                        → 📚 DOCUMENTACIÓN (LEE ESTO)
│   ├── NAVIGATION.md               → Comparación Expo Router vs React Navigation
│   ├── EXPO_ROUTER.md              → Guía completa de Expo Router
│   └── REACT_NAVIGATION.md         → Guía completa de React Navigation
│
└── 📁 examples/                    → 💡 EJEMPLOS PRÁCTICOS
    ├── README.md                   → Guía de ejemplos
    ├── ReactNavigationExample.tsx  → Ejemplo completo de React Navigation
    └── EXPO_ROUTER_EXAMPLES.md     → Ejemplos paso a paso para Expo Router
```

## 🎯 Flujo de Navegación Actual

```
┌─────────────────────────────────────────────────────┐
│  app/_layout.tsx (Stack principal)                  │
│  ┌───────────────────────────────────────────────┐  │
│  │  NavigationContainer automático               │  │
│  │                                                │  │
│  │  ┌──────────────────────────────────────┐     │  │
│  │  │  (tabs)/_layout.tsx                  │     │  │
│  │  │  ┌────────────────────────────────┐  │     │  │
│  │  │  │  Tab 1: index.tsx (/)          │  │     │  │
│  │  │  │  - Pantalla principal          │  │     │  │
│  │  │  └────────────────────────────────┘  │     │  │
│  │  │                                      │     │  │
│  │  │  ┌────────────────────────────────┐  │     │  │
│  │  │  │  Tab 2: explore.tsx            │  │     │  │
│  │  │  │  - Pantalla explorar           │  │     │  │
│  │  │  └────────────────────────────────┘  │     │  │
│  │  └──────────────────────────────────────┘     │  │
│  │                                                │  │
│  │  ┌──────────────────────────────────────┐     │  │
│  │  │  modal.tsx (presentación: modal)     │     │  │
│  │  └──────────────────────────────────────┘     │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

## 🛠️ Tecnologías Instaladas

### Navegación
- ✅ **Expo Router** 6.0.21 (sistema basado en archivos - ACTIVO)
- ✅ **React Navigation** 7.x (sistema basado en código - INSTALADO)
  - `@react-navigation/native`
  - `@react-navigation/native-stack`
  - `@react-navigation/bottom-tabs`
  - `react-native-screens`
  - `react-native-safe-area-context`

### Framework
- ✅ **Expo** SDK 54
- ✅ **React Native** 0.81.5
- ✅ **React** 19.1.0
- ✅ **TypeScript** 5.9.2

### Librerías UI/UX
- ✅ **React Native Reanimated** (animaciones)
- ✅ **Expo Haptics** (vibración táctil)
- ✅ **Expo Vector Icons** (iconos)
- ✅ **Expo Image** (imágenes optimizadas)

## 📖 Guía de Lectura Recomendada

### Para Principiantes
```
1. README.md                     → Empieza aquí
2. docs/NAVIGATION.md            → Entender las diferencias
3. docs/EXPO_ROUTER.md           → Aprender Expo Router (tu proyecto usa esto)
4. examples/EXPO_ROUTER_EXAMPLES.md → Practicar con ejemplos
```

### Para Cursos con React Navigation
```
1. README.md                     → Contexto general
2. docs/REACT_NAVIGATION.md      → Aprender React Navigation
3. examples/ReactNavigationExample.tsx → Ver ejemplo completo
4. docs/EXPO_ROUTER.md           → Aprender el sistema moderno después
```

## 🎓 ¿Qué Sistema de Navegación Usa tu Proyecto?

Tu proyecto actualmente usa **Expo Router** (basado en archivos).

### Evidencia:
```json
// package.json
"main": "expo-router/entry"  ← Punto de entrada de Expo Router
```

```
// Estructura de archivos
app/
├── _layout.tsx    ← Layouts de Expo Router
└── (tabs)/        ← Grupos de Expo Router
```

### Pero TAMBIÉN tienes instalado:
- React Navigation (`@react-navigation/native`, etc.)

Esto es **PERFECTO** para aprendizaje porque:
- ✅ Puedes ver ejemplos de React Navigation
- ✅ Puedes practicar con Expo Router (activo)
- ✅ Entiendes ambos sistemas

## 🔄 Cómo Funciona Expo Router en tu Proyecto

### Archivos Especiales

| Archivo | Función | URL Resultante |
|---------|---------|----------------|
| `app/index.tsx` | Pantalla principal | `/` |
| `app/about.tsx` | Pantalla "about" | `/about` |
| `app/_layout.tsx` | Layout (NO crea ruta) | - |
| `app/(tabs)/` | Grupo (NO afecta URL) | - |
| `app/user/[id].tsx` | Ruta dinámica | `/user/123` |

### Navegación

```typescript
import { router } from 'expo-router';

// Navegar
router.push('/about');              // Ir a /about
router.push('/user/123');           // Ir a /user/123
router.back();                      // Volver atrás

// Con parámetros
router.push({
  pathname: '/user/[id]',
  params: { id: '123', name: 'Juan' }
});
```

### Recibir Parámetros

```typescript
import { useLocalSearchParams } from 'expo-router';

export default function UserScreen() {
  const { id, name } = useLocalSearchParams();
  return <Text>Usuario: {name} (ID: {id})</Text>;
}
```

## 💡 Próximos Pasos Sugeridos

### Opción A: Aprender Expo Router (Recomendado)
1. ✅ Lee [docs/EXPO_ROUTER.md](docs/EXPO_ROUTER.md)
2. ✅ Sigue [examples/EXPO_ROUTER_EXAMPLES.md](examples/EXPO_ROUTER_EXAMPLES.md)
3. ✅ Crea pantallas nuevas y practica
4. ✅ Construye una mini-app

### Opción B: Aprender React Navigation Primero
1. ✅ Lee [docs/REACT_NAVIGATION.md](docs/REACT_NAVIGATION.md)
2. ✅ Estudia [examples/ReactNavigationExample.tsx](examples/ReactNavigationExample.tsx)
3. ✅ Entiende los conceptos fundamentales
4. ✅ Luego aprende Expo Router

### Opción C: Ambos en Paralelo
1. ✅ Lee [docs/NAVIGATION.md](docs/NAVIGATION.md) (comparación)
2. ✅ Practica Expo Router en este proyecto
3. ✅ Estudia React Navigation en los ejemplos
4. ✅ Compara y contrasta

## 🚨 Notas Importantes

### Tu Curso es Antiguo
Si tu curso enseña React Navigation (antes de 2023), no te preocupes:
- ✅ Los **conceptos son los mismos** (Stack, Tabs, parámetros)
- ✅ Solo cambia **cómo se configuran** (código vs archivos)
- ✅ Aprende lo que enseña el curso primero
- ✅ Luego aprende Expo Router para proyectos nuevos

### Ambos Sistemas Instalados
Es normal y bueno para aprendizaje:
- ✅ No hay conflicto (Expo Router está activo)
- ✅ Puedes ver ejemplos de React Navigation
- ✅ Puedes comparar ambos enfoques

### Migración NO Recomendada
- ❌ No conviertas este proyecto a solo React Navigation
- ✅ Usa Expo Router que ya está configurado
- ✅ Crea proyectos separados si quieres practicar React Navigation

## 📚 Recursos de Aprendizaje

### Documentación Oficial
- **Expo Router:** https://docs.expo.dev/router/introduction/
- **React Navigation:** https://reactnavigation.org/
- **React Native:** https://reactnative.dev/
- **Expo:** https://docs.expo.dev/

### Documentación Local
- [README.md](README.md) - Guía principal
- [docs/NAVIGATION.md](docs/NAVIGATION.md) - Comparación completa
- [docs/EXPO_ROUTER.md](docs/EXPO_ROUTER.md) - Guía Expo Router
- [docs/REACT_NAVIGATION.md](docs/REACT_NAVIGATION.md) - Guía React Navigation
- [examples/README.md](examples/README.md) - Guía de ejemplos

## 🎯 Comandos Útiles

```bash
# Iniciar el proyecto
npm start

# Ejecutar en iOS
npm run ios

# Ejecutar en Android
npm run android

# Ejecutar en Web
npm run web

# Limpiar cache
npx expo start -c

# Ver estructura de rutas (Expo Router)
npx expo customize tsconfig.json
```

---

**¡Listo para empezar! 🚀**

Lee el [README.md](README.md) principal y elige tu camino de aprendizaje.
