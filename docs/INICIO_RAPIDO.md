# 🚀 Inicio Rápido - Navegación en React Native

## ⚡ Empezar en 5 Minutos

### 1️⃣ Entender tu Situación (1 min)

**Tu proyecto USA:** Expo Router (navegación basada en archivos) ✅
**También TIENES instalado:** React Navigation (para referencia) ✅
**Tu curso ENSEÑA:** Probablemente React Navigation (es más antiguo) ⚠️

**Conclusión:** Tienes lo mejor de ambos mundos para aprender.

---

### 2️⃣ Ejecutar el Proyecto (2 min)

```bash
# Instalar dependencias (si aún no lo hiciste)
npm install

# Iniciar el proyecto
npm start

# En tu terminal verás opciones para:
# - Presionar 'i' para iOS
# - Presionar 'a' para Android
# - Presionar 'w' para Web
# - Escanear QR con Expo Go en tu celular
```

---

### 3️⃣ Explorar la App Actual (2 min)

Tu app ya tiene navegación funcionando:

1. **Tabs inferiores** (2 pestañas):
   - 🏠 **Inicio** - Pantalla principal
   - 🔍 **Explore** - Pantalla de exploración

2. **Modal de ejemplo**:
   - Presiona el enlace "Modal" en la pantalla Explore

3. **Navegación automática**:
   - Observa cómo cambian las URLs cuando navegas

---

## 📚 ¿Qué Leer Primero?

### Si tu Curso Enseña React Navigation (Curso Antiguo)

```
DÍA 1: Entender React Navigation
└─ Lee: docs/REACT_NAVIGATION.md (30 min)
└─ Estudia: examples/ReactNavigationExample.tsx (20 min)
└─ Practica: Entiende los conceptos (Stack, Tabs, params)

DÍA 2: Entender Expo Router
└─ Lee: docs/EXPO_ROUTER.md (30 min)
└─ Compara: docs/NAVIGATION.md (20 min)
└─ Practica: Implementa ejemplos de EXPO_ROUTER_EXAMPLES.md

DÍA 3+: Practicar
└─ Sigue tu curso con los conceptos de React Navigation
└─ Aplica lo aprendido usando Expo Router en este proyecto
└─ Los conceptos son los mismos, solo cambia la sintaxis
```

### Si Quieres Aprender el Sistema Moderno Directo

```
DÍA 1: Expo Router desde Cero
└─ Lee: docs/EXPO_ROUTER.md (30 min)
└─ Practica: examples/EXPO_ROUTER_EXAMPLES.md (60 min)
└─ Crea: Tu primera pantalla nueva

DÍA 2: Conceptos Avanzados
└─ Lee: docs/NAVIGATION.md (comparación) (20 min)
└─ Entiende: Rutas dinámicas, modales, navegación anidada
└─ Crea: Una mini-app con múltiples pantallas

DÍA 3: React Navigation (Referencia)
└─ Lee: docs/REACT_NAVIGATION.md (30 min)
└─ Compara: Cómo harías lo mismo con React Navigation
└─ Prepárate: Para trabajar con código legacy
```

---

## 🎯 Conceptos Fundamentales (IGUALES en Ambos)

Independientemente de qué sistema uses, necesitas entender:

### 1. Stack Navigation (Pila)
Pantallas que se apilan una sobre otra.

**Ejemplo:** Inicio → Detalles → Editar
(Puedes volver atrás con el botón back)

### 2. Tab Navigation (Pestañas)
Pestañas en la parte inferior de la app.

**Ejemplo:** Instagram tiene Home, Search, Reels, Shopping, Profile

### 3. Drawer Navigation (Menú Lateral)
Menú que se desliza desde el lado.

**Ejemplo:** Gmail, Google Maps

### 4. Parámetros
Pasar datos entre pantallas.

**Ejemplo:** De la lista de productos, pasar el ID del producto a la pantalla de detalles

### 5. Navegación Anidada
Combinar diferentes tipos de navegadores.

**Ejemplo:** App con Tabs, y dentro de cada tab hay un Stack de pantallas

---

## 🔥 Ejemplos Rápidos

### Crear una Nueva Pantalla (Expo Router)

```bash
# 1. Crear archivo
touch app/about.tsx
```

```typescript
// 2. Escribir código en app/about.tsx
import { View, Text } from 'react-native';

export default function About() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Pantalla About</Text>
    </View>
  );
}
```

```typescript
// 3. Navegar desde otra pantalla
import { router } from 'expo-router';

<Button title="Ir a About" onPress={() => router.push('/about')} />
```

**¡Listo!** La ruta `/about` se creó automáticamente. 🎉

---

### Pasar Parámetros (Expo Router)

```typescript
// Navegar CON parámetros
router.push({
  pathname: '/user/[id]',
  params: { id: '123', name: 'Juan' }
});

// O más simple
router.push('/user/123?name=Juan');
```

```typescript
// Recibir parámetros en app/user/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function UserScreen() {
  const { id, name } = useLocalSearchParams();

  return (
    <View>
      <Text>Usuario: {name}</Text>
      <Text>ID: {id}</Text>
    </View>
  );
}
```

---

## 🛠️ Estructura de tu Proyecto

```
myApp/
├── 📘 README.md                 ← EMPIEZA AQUÍ
├── 🚀 INICIO_RAPIDO.md          ← Estás aquí
├── 📋 PROYECTO.md               ← Estructura detallada
│
├── 📁 docs/                     ← Documentación completa
│   ├── NAVIGATION.md            ← Comparación
│   ├── EXPO_ROUTER.md           ← Guía Expo Router
│   └── REACT_NAVIGATION.md      ← Guía React Navigation
│
├── 📁 examples/                 ← Ejemplos de código
│   ├── README.md
│   ├── ReactNavigationExample.tsx
│   └── EXPO_ROUTER_EXAMPLES.md  ← Paso a paso para practicar
│
└── 📁 app/                      ← Tu código (Expo Router activo)
    ├── _layout.tsx
    ├── (tabs)/
    │   ├── index.tsx
    │   └── explore.tsx
    └── modal.tsx
```

---

## 💡 Tips Importantes

### ✅ HAZ Esto:
- Lee la documentación en orden
- Practica con los ejemplos
- Experimenta creando pantallas
- Rompe cosas y arregla cosas
- Pregunta cuando no entiendas

### ❌ NO Hagas Esto:
- No intentes aprender todo a la vez
- No te confundas mezclando ambos sistemas
- No sigas ciegamente tutoriales viejos sin entender
- No tengas miedo de experimentar
- No migres este proyecto a React Navigation (ya tiene Expo Router)

---

## 🎓 Para Estudiantes con Cursos Antiguos

**Tu curso enseña React Navigation pero tu proyecto usa Expo Router. ¿Qué hacer?**

### Opción 1: Aprender React Navigation Primero (Recomendado)
1. Sigue tu curso con React Navigation
2. Entiende los conceptos (Stack, Tabs, params, etc.)
3. Luego aprende que en Expo Router es lo mismo pero más simple
4. Aplica lo del curso a tu proyecto traduciendo la sintaxis

**Ventaja:** Entiendes el sistema tradicional que se usa en trabajos

### Opción 2: Aprender Expo Router Directo
1. Usa Expo Router desde el inicio
2. Los conceptos del curso siguen aplicando
3. Solo traducen `navigation.navigate()` a `router.push()`
4. Es más simple y moderno

**Ventaja:** Aprendes el sistema del futuro desde el día 1

### Opción 3: Crear Proyecto Separado con React Navigation
```bash
# En otra carpeta
npx create-expo-app myAppReactNav --template blank
cd myAppReactNav

# Instalar React Navigation
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context

# Seguir el curso en este proyecto
# Y mantener myApp para practicar Expo Router
```

**Ventaja:** Practicas ambos sistemas por separado sin confusión

---

## 📞 ¿Necesitas Ayuda?

### Documentación Local
- [README.md](README.md) - Guía completa del proyecto
- [PROYECTO.md](PROYECTO.md) - Estructura visual
- [docs/](docs/) - Documentación detallada
- [examples/](examples/) - Ejemplos prácticos

### Documentación Oficial
- **Expo Router:** https://docs.expo.dev/router/introduction/
- **React Navigation:** https://reactnavigation.org/
- **React Native:** https://reactnative.dev/

---

## ✅ Checklist de Inicio

- [ ] Leí este archivo completo
- [ ] Ejecuté `npm start` y vi la app funcionando
- [ ] Exploré las pestañas y el modal
- [ ] Decidí qué camino seguir (React Nav vs Expo Router)
- [ ] Leí la documentación correspondiente en `docs/`
- [ ] Probé crear mi primera pantalla
- [ ] Experimenté con navegación y parámetros
- [ ] Entiendo la diferencia entre ambos sistemas

---

**🎉 ¡Estás listo para empezar!**

Elige tu camino y empieza a aprender. La navegación se entiende mejor practicando.

**Próximo paso:** Lee [README.md](README.md) para más contexto, luego elige qué documentación leer según tu situación.
