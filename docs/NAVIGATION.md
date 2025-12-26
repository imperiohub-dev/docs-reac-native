# Navegación en React Native - Guía Comparativa 2025

## 📋 Índice

1. [Introducción](#introducción)
2. [Expo Router vs React Navigation](#expo-router-vs-react-navigation)
3. [Ejemplos Lado a Lado](#ejemplos-lado-a-lado)
4. [¿Cuál debo usar?](#cuál-debo-usar)
5. [Ejemplos Prácticos](#ejemplos-prácticos)
6. [Migración](#migración)

---

## Introducción

La navegación es **fundamental** en aplicaciones móviles. En React Native existen dos enfoques principales en 2025:

### 🆕 Expo Router (File-based)
- Navegación basada en **estructura de archivos**
- Inspirado en Next.js
- **Moderno** (2023+)
- Oficial de Expo

### 🔧 React Navigation (Code-based)
- Navegación configurada en **código JavaScript**
- **Tradicional** (2017+)
- Más flexible
- Funciona con o sin Expo

---

## Expo Router vs React Navigation

### 📊 Comparación Rápida

| Aspecto | Expo Router | React Navigation |
|---------|-------------|------------------|
| **Año de lanzamiento** | 2023 | 2017 |
| **Configuración** | Archivos y carpetas | Código JavaScript |
| **Curva de aprendizaje** | Baja (si conoces Next.js) | Media |
| **Deep linking** | Automático ✨ | Manual ⚙️ |
| **TypeScript** | Auto-generado | Manual |
| **Flexibilidad** | Media | Muy Alta |
| **SEO (web)** | Excelente | Básico |
| **Tamaño bundle** | Más grande | Más pequeño |
| **Proyectos legacy** | ❌ No compatible | ✅ Compatible |
| **Expo required** | ✅ Sí | ❌ No |

### 🎯 ¿Cuándo usar cada uno?

#### Usa Expo Router si:
- ✅ Estás empezando un **proyecto nuevo** con Expo
- ✅ Quieres **simplicidad** y convención sobre configuración
- ✅ Necesitas **deep linking** fácil y automático
- ✅ Vienes del **desarrollo web** (Next.js, React Router)
- ✅ Planeas exportar a **web** con SEO

#### Usa React Navigation si:
- ✅ Trabajas en un **proyecto existente** que ya lo usa
- ✅ Necesitas **máxima flexibilidad** y control
- ✅ Usas **React Native CLI** (sin Expo)
- ✅ Necesitas navegación **muy customizada**
- ✅ El curso que sigues enseña este método

---

## Ejemplos Lado a Lado

### 1️⃣ Navegación Stack Básica

#### Con Expo Router

```
📁 Estructura de archivos:
app/
├── _layout.tsx
├── index.tsx
└── details.tsx
```

```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
      <Stack.Screen name="details" options={{ title: 'Detalles' }} />
    </Stack>
  );
}

// app/index.tsx
import { View, Button } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
  return (
    <View>
      <Button
        title="Ver Detalles"
        onPress={() => router.push('/details')}
      />
    </View>
  );
}

// app/details.tsx
import { View, Text } from 'react-native';

export default function Details() {
  return (
    <View>
      <Text>Pantalla de Detalles</Text>
    </View>
  );
}
```

#### Con React Navigation

```typescript
// App.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Button, Text } from 'react-native';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View>
      <Button
        title="Ver Detalles"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
}

function DetailsScreen() {
  return (
    <View>
      <Text>Pantalla de Detalles</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Detalles' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

### 2️⃣ Navegación con Pestañas (Tabs)

#### Con Expo Router

```
📁 Estructura:
app/
├── _layout.tsx
└── (tabs)/
    ├── _layout.tsx
    ├── home.tsx
    └── profile.tsx
```

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
```

#### Con React Navigation

```typescript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const iconName = route.name === 'Home' ? 'home' : 'person';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

---

### 3️⃣ Pasar Parámetros

#### Con Expo Router

```typescript
// Navegar con parámetros
import { router } from 'expo-router';

router.push({
  pathname: '/users/[id]',
  params: { id: '123', name: 'Juan' }
});

// O usando la ruta directa
router.push('/users/123?name=Juan');

// Recibir parámetros
// app/users/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function UserDetails() {
  const { id, name } = useLocalSearchParams();
  // id = "123", name = "Juan"

  return <Text>Usuario: {name} (ID: {id})</Text>;
}
```

#### Con React Navigation

```typescript
// Navegar con parámetros
navigation.navigate('UserDetails', {
  id: '123',
  name: 'Juan'
});

// Recibir parámetros
function UserDetailsScreen({ route }) {
  const { id, name } = route.params;
  // id = "123", name = "Juan"

  return <Text>Usuario: {name} (ID: {id})</Text>;
}
```

---

### 4️⃣ Navegación Anidada (Stack + Tabs)

#### Con Expo Router

```
📁 Estructura:
app/
├── _layout.tsx          → Stack principal
├── (tabs)/              → Grupo de tabs
│   ├── _layout.tsx      → Configuración de tabs
│   ├── home.tsx         → Tab 1
│   └── profile.tsx      → Tab 2
└── details.tsx          → Pantalla fuera de tabs
```

```typescript
// app/_layout.tsx (Stack raíz)
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="details" options={{ title: 'Detalles' }} />
    </Stack>
  );
}

// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

// Desde cualquier tab, puedes navegar a details:
import { router } from 'expo-router';
router.push('/details');
```

#### Con React Navigation

```typescript
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tabs Navigator
function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Stack principal que contiene los tabs
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Desde cualquier tab:
navigation.navigate('Details');
```

---

## Ejemplos Prácticos

### 🎬 Ejemplo 1: App de Películas con Expo Router

```
app/
├── _layout.tsx
├── (tabs)/
│   ├── _layout.tsx
│   ├── index.tsx        → Lista de películas
│   └── favorites.tsx    → Favoritos
├── movie/
│   └── [id].tsx         → Detalles de película
└── search.tsx           → Búsqueda
```

```typescript
// app/(tabs)/index.tsx - Lista de películas
import { View, FlatList, Pressable, Text } from 'react-native';
import { router } from 'expo-router';

const movies = [
  { id: '1', title: 'Inception' },
  { id: '2', title: 'The Matrix' },
];

export default function MoviesScreen() {
  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => router.push(`/movie/${item.id}`)}>
          <Text>{item.title}</Text>
        </Pressable>
      )}
    />
  );
}

// app/movie/[id].tsx - Detalles de película
import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function MovieDetails() {
  const { id } = useLocalSearchParams();

  // Aquí harías fetch de los detalles con el id

  return (
    <View>
      <Text>Detalles de película ID: {id}</Text>
    </View>
  );
}
```

### 🎬 Ejemplo 2: App de Películas con React Navigation

```typescript
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const movies = [
  { id: '1', title: 'Inception' },
  { id: '2', title: 'The Matrix' },
];

// Pantalla de lista
function MoviesScreen({ navigation }) {
  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => navigation.navigate('MovieDetails', { id: item.id })}>
          <Text>{item.title}</Text>
        </Pressable>
      )}
    />
  );
}

// Pantalla de detalles
function MovieDetailsScreen({ route }) {
  const { id } = route.params;

  return (
    <View>
      <Text>Detalles de película ID: {id}</Text>
    </View>
  );
}

// Tabs
function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Movies" component={MoviesScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

// App principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

## 🔄 Migración

### De React Navigation a Expo Router

Si tienes un proyecto con React Navigation y quieres migrar:

1. **Evalúa si vale la pena:** Solo si usas Expo y es un proyecto pequeño/mediano
2. **Instala Expo Router:**
   ```bash
   npx expo install expo-router react-native-safe-area-context react-native-screens
   ```
3. **Crea la estructura de archivos** según tus rutas actuales
4. **Migra pantalla por pantalla** (puedes tener ambos sistemas temporalmente)
5. **Actualiza navegación** de `navigation.navigate()` a `router.push()`

**Recomendación:** No migres proyectos grandes o en producción sin razón fuerte.

---

## 📚 Resumen Final

### Para Estudiantes (Cursos Antiguos)

Si tu curso enseña **React Navigation**, aprende eso primero porque:
- 📖 Es lo que está en el curso
- 💼 Muchos trabajos usan proyectos legacy con esto
- 🎓 Te enseña conceptos fundamentales de navegación

Luego, aprende **Expo Router** porque:
- 🚀 Es el futuro en proyectos Expo
- ⚡ Es más simple para proyectos nuevos
- 🌐 Mejor para apps con versión web

### Para Proyectos Nuevos (2025)

**Con Expo:**
- ✅ Usa **Expo Router** (más moderno y simple)

**Sin Expo (React Native CLI):**
- ✅ Usa **React Navigation** (única opción)

### Conceptos Importantes en Ambos

Independientemente del sistema que uses, aprende:

1. **Stack Navigation** - Apilar pantallas
2. **Tab Navigation** - Pestañas inferiores
3. **Drawer Navigation** - Menú lateral
4. **Parámetros** - Pasar datos entre pantallas
5. **Navegación anidada** - Combinar navegadores
6. **Deep linking** - URLs a pantallas específicas
7. **Guards/Auth flow** - Rutas protegidas

---

## 🔗 Recursos

- **Expo Router:** [docs/EXPO_ROUTER.md](./EXPO_ROUTER.md)
- **React Navigation:** [docs/REACT_NAVIGATION.md](./REACT_NAVIGATION.md)
- **Documentación Oficial Expo Router:** https://docs.expo.dev/router/introduction/
- **Documentación Oficial React Navigation:** https://reactnavigation.org/

---

**¡Buena suerte con tu aprendizaje! 🚀**
