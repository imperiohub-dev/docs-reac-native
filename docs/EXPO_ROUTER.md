# Expo Router - Guía Completa (2025)

## 🎯 ¿Qué es Expo Router?

Expo Router es un sistema de **navegación basado en archivos** para React Native, inspirado en Next.js. Las rutas se crean automáticamente según la estructura de carpetas y archivos.

**Ventajas principales:**
- ✅ Más simple que React Navigation tradicional
- ✅ Deep linking automático (URLs funcionan out-of-the-box)
- ✅ SEO-friendly para web
- ✅ TypeScript seguro
- ✅ Compartir URLs entre pantallas fácilmente

## 📁 Estructura de Archivos = Rutas

```
app/
├── _layout.tsx          → Layout raíz (NO crea ruta)
├── index.tsx            → Pantalla principal: /
├── about.tsx            → Pantalla: /about
├── users/
│   ├── _layout.tsx      → Layout para /users/* (NO crea ruta)
│   ├── index.tsx        → Pantalla: /users
│   └── [id].tsx         → Pantalla dinámica: /users/123
├── (tabs)/              → Grupo (NO afecta URL)
│   ├── _layout.tsx      → Layout de pestañas
│   ├── home.tsx         → Pantalla: /home
│   └── profile.tsx      → Pantalla: /profile
└── modal.tsx            → Pantalla: /modal
```

### Convenciones de Nombres

| Archivo | Propósito |
|---------|-----------|
| `index.tsx` | Pantalla principal de una ruta |
| `_layout.tsx` | Layout compartido (NO crea ruta) |
| `[param].tsx` | Ruta dinámica con parámetro |
| `(folder)/` | Grupo de rutas (NO afecta URL) |
| `+not-found.tsx` | Página 404 |

## 📄 Archivos Especiales

### `_layout.tsx` - Layouts

Los layouts envuelven múltiples pantallas y comparten UI/lógica común.

```typescript
// app/_layout.tsx - Layout raíz de toda la app
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Pantalla sin header */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Pantalla con título personalizado */}
      <Stack.Screen name="about" options={{ title: 'Acerca de' }} />

      {/* Modal */}
      <Stack.Screen
        name="modal"
        options={{
          presentation: 'modal',
          title: 'Mi Modal'
        }}
      />
    </Stack>
  );
}
```

### `index.tsx` - Pantalla Principal

```typescript
// app/index.tsx - Pantalla principal /
import { View, Text, Button } from 'react-native';
import { Link, router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View>
      <Text>Pantalla Principal</Text>

      {/* Opción 1: Navegación con componente Link */}
      <Link href="/about">
        <Text>Ir a About</Text>
      </Link>

      {/* Opción 2: Navegación programática */}
      <Button
        title="Ir a About"
        onPress={() => router.push('/about')}
      />
    </View>
  );
}
```

## 🧭 Tipos de Navegación en Expo Router

### 1. Stack Navigator (Apilamiento)

Pantallas que se apilan una sobre otra (como navegar páginas).

```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#f4511e' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
      <Stack.Screen name="details" options={{ title: 'Detalles' }} />
    </Stack>
  );
}
```

```typescript
// app/index.tsx
import { router } from 'expo-router';
import { Button } from 'react-native';

export default function Home() {
  return (
    <Button
      title="Ver detalles"
      onPress={() => router.push('/details')}
    />
  );
}
```

### 2. Tab Navigator (Pestañas)

Navegación con pestañas inferiores (como Instagram, Twitter).

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

```typescript
// app/(tabs)/home.tsx
import { View, Text } from 'react-native';

export default function HomeTab() {
  return (
    <View>
      <Text>Tab de Inicio</Text>
    </View>
  );
}
```

### 3. Drawer Navigator (Menú Lateral)

Menú que se desliza desde el lado.

```bash
# Primero instalar la dependencia
npx expo install @react-navigation/drawer react-native-gesture-handler react-native-reanimated
```

```typescript
// app/_layout.tsx
import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Inicio',
          title: 'Inicio',
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          drawerLabel: 'Configuración',
          title: 'Configuración',
        }}
      />
    </Drawer>
  );
}
```

## 🔗 Navegación entre Pantallas

### Opción 1: Componente `<Link>` (Declarativo)

```typescript
import { Link } from 'expo-router';

// Navegación simple
<Link href="/about">Ir a About</Link>

// Con parámetros
<Link href="/users/123">Ver Usuario 123</Link>

// Con objeto
<Link
  href={{
    pathname: '/users/[id]',
    params: { id: '123' }
  }}
>
  Ver Usuario
</Link>

// Estilizado
<Link href="/about" asChild>
  <Pressable style={styles.button}>
    <Text>Ir a About</Text>
  </Pressable>
</Link>
```

### Opción 2: `router` (Programático)

```typescript
import { router } from 'expo-router';

// Push - Añade a la pila (se puede volver atrás)
router.push('/details');
router.push({ pathname: '/users/[id]', params: { id: '123' } });

// Navigate - Reemplaza si ya existe en la pila
router.navigate('/home');

// Replace - Reemplaza la pantalla actual
router.replace('/login');

// Back - Volver atrás
router.back();

// Dismiss - Cerrar modal
router.dismiss();

// CanGoBack - Verificar si puede volver
if (router.canGoBack()) {
  router.back();
}
```

## 🎨 Rutas Dinámicas (Parámetros)

### Ruta Dinámica Simple

```typescript
// app/users/[id].tsx
import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function UserDetails() {
  // Obtener el parámetro de la URL
  const { id } = useLocalSearchParams();

  return (
    <View>
      <Text>Usuario ID: {id}</Text>
    </View>
  );
}
```

```typescript
// Navegar a esta pantalla
import { router } from 'expo-router';

router.push('/users/123'); // id será "123"
```

### Múltiples Parámetros Dinámicos

```typescript
// app/posts/[category]/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function PostDetails() {
  const { category, id } = useLocalSearchParams();

  return (
    <View>
      <Text>Categoría: {category}</Text>
      <Text>Post ID: {id}</Text>
    </View>
  );
}
```

```typescript
// Navegar
router.push('/posts/tech/42'); // category="tech", id="42"
```

### Catch-All (Capturar todo)

```typescript
// app/blog/[...slug].tsx
import { useLocalSearchParams } from 'expo-router';

export default function BlogPost() {
  const { slug } = useLocalSearchParams();

  // slug será un array
  // /blog/2024/01/hello -> slug = ["2024", "01", "hello"]

  return (
    <View>
      <Text>Ruta: {Array.isArray(slug) ? slug.join('/') : slug}</Text>
    </View>
  );
}
```

## 📦 Query Parameters (Parámetros de Consulta)

```typescript
// Pasar parámetros adicionales
router.push({
  pathname: '/search',
  params: {
    query: 'react native',
    filter: 'recent',
    page: 1
  }
});

// En la pantalla de destino
// app/search.tsx
import { useLocalSearchParams } from 'expo-router';

export default function Search() {
  const { query, filter, page } = useLocalSearchParams();

  return (
    <View>
      <Text>Buscar: {query}</Text>
      <Text>Filtro: {filter}</Text>
      <Text>Página: {page}</Text>
    </View>
  );
}
```

## 🎭 Modales

```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="modal"
        options={{
          presentation: 'modal',
          title: 'Mi Modal'
        }}
      />
    </Stack>
  );
}
```

```typescript
// app/modal.tsx
import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function Modal() {
  return (
    <View>
      <Text>Este es un modal</Text>
      <Button
        title="Cerrar"
        onPress={() => router.dismiss()}
      />
    </View>
  );
}
```

## 🔄 Grupos de Rutas `(folder)`

Los paréntesis crean grupos sin afectar la URL.

```
app/
├── (auth)/
│   ├── _layout.tsx       → Layout compartido para auth
│   ├── login.tsx         → URL: /login
│   └── register.tsx      → URL: /register
└── (app)/
    ├── _layout.tsx       → Layout compartido para app
    ├── home.tsx          → URL: /home
    └── profile.tsx       → URL: /profile
```

**Uso:** Agrupar pantallas con layouts o lógica común sin cambiar las URLs.

## 🚨 Página 404 (Not Found)

```typescript
// app/+not-found.tsx
import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function NotFound() {
  return (
    <View>
      <Text>404 - Página no encontrada</Text>
      <Link href="/">Volver al inicio</Link>
    </View>
  );
}
```

## 🎨 Ejemplo Completo: App con Tabs + Stack + Modal

```
app/
├── _layout.tsx              → Stack raíz
├── modal.tsx                → Modal
└── (tabs)/
    ├── _layout.tsx          → Tab navigator
    ├── index.tsx            → Home tab
    ├── search.tsx           → Search tab
    └── profile/
        ├── index.tsx        → Profile tab
        └── [id].tsx         → User detail (stack dentro del tab)
```

```typescript
// app/_layout.tsx - Layout raíz con Stack
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
```

```typescript
// app/(tabs)/_layout.tsx - Tabs
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Buscar',
          tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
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

```typescript
// app/(tabs)/index.tsx - Home tab
import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function HomeTab() {
  return (
    <View>
      <Text>Inicio</Text>
      <Button title="Abrir Modal" onPress={() => router.push('/modal')} />
    </View>
  );
}
```

## 🔧 Hooks Útiles

```typescript
import {
  useRouter,           // Objeto router para navegación
  usePathname,         // Ruta actual
  useLocalSearchParams,// Parámetros de la ruta
  useSegments,         // Segmentos de la ruta
  useGlobalSearchParams // Parámetros globales
} from 'expo-router';

function MyComponent() {
  const router = useRouter();
  const pathname = usePathname(); // "/users/123"
  const params = useLocalSearchParams(); // { id: "123" }
  const segments = useSegments(); // ["users", "123"]

  return <View>...</View>;
}
```

## 💡 Tips y Mejores Prácticas

1. **Usar TypeScript:** Expo Router genera tipos automáticamente
2. **Organizar por features:** Usa grupos `(folder)` para agrupar pantallas relacionadas
3. **Layouts compartidos:** Reutiliza `_layout.tsx` para UI común
4. **Deep linking gratis:** Las URLs funcionan automáticamente
5. **SEO para web:** Funciona out-of-the-box si exportas para web

## 🆚 Expo Router vs React Navigation

| Característica | Expo Router | React Navigation |
|----------------|-------------|------------------|
| Configuración | Basada en archivos | Basada en código |
| Deep linking | Automático | Manual |
| Curva aprendizaje | Baja | Media |
| Flexibilidad | Media | Alta |
| TypeScript | Auto-generado | Manual |
| Año de adopción | 2023+ | 2017+ |

**Cuándo usar Expo Router:**
- Proyectos nuevos con Expo
- Quieres simplicidad y convención
- Necesitas deep linking fácil
- Vienes de Next.js/web

**Cuándo usar React Navigation:**
- Proyectos legacy
- Necesitas control total
- Navegación muy customizada
- Proyecto sin Expo

---

**Siguiente:** Lee [REACT_NAVIGATION.md](./REACT_NAVIGATION.md) para aprender el sistema tradicional.
