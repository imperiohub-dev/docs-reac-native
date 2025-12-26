# React Navigation - Guía Completa (2025)

## 🎯 ¿Qué es React Navigation?

React Navigation es la librería **tradicional y más popular** para navegación en React Native. A diferencia de Expo Router, defines las rutas **manualmente en código** en lugar de usar archivos.

**Ventajas principales:**
- ✅ Control total sobre la navegación
- ✅ Muy flexible y customizable
- ✅ Funciona con o sin Expo
- ✅ Comunidad grande y madura
- ✅ Documentación extensa

## 📦 Instalación

```bash
# 1. Instalar la librería base
npm install @react-navigation/native

# 2. Instalar dependencias requeridas (con Expo)
npx expo install react-native-screens react-native-safe-area-context

# 3. Instalar navegadores específicos según necesites
npm install @react-navigation/native-stack   # Stack (recomendado)
npm install @react-navigation/bottom-tabs    # Pestañas
npm install @react-navigation/drawer         # Menú lateral

# Si usas drawer, también necesitas:
npx expo install react-native-gesture-handler react-native-reanimated
```

### Sin Expo (React Native CLI)

```bash
npm install @react-navigation/native
npm install react-native-screens react-native-safe-area-context

# iOS
cd ios && pod install && cd ..

# Navegadores específicos
npm install @react-navigation/native-stack
```

## 🏗️ Estructura Básica

### 1. Configurar NavigationContainer

```typescript
// App.tsx - Punto de entrada
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Crear el navegador
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### 2. Crear Pantallas

```typescript
// screens/HomeScreen.tsx
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Pantalla Principal</Text>
      <Button
        title="Ir a Detalles"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
}
```

```typescript
// screens/DetailsScreen.tsx
import { View, Text, Button } from 'react-native';

export default function DetailsScreen({ navigation }) {
  return (
    <View>
      <Text>Pantalla de Detalles</Text>
      <Button
        title="Volver"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}
```

## 🧭 Tipos de Navegadores

### 1. Native Stack Navigator (Recomendado)

El más común para navegación tipo "apilar pantallas".

```typescript
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#f4511e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* Pantalla con configuración individual */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Inicio' }}
        />

        {/* Opciones dinámicas */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={({ route }) => ({ title: route.params.name })}
        />

        {/* Sin header */}
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ headerShown: false }}
        />

        {/* Modal */}
        <Stack.Screen
          name="Modal"
          component={ModalScreen}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### 2. Bottom Tab Navigator (Pestañas)

Para navegación con pestañas inferiores.

```typescript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'settings' : 'settings-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ tabBarBadge: 3 }} // Badge con número
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

### 3. Drawer Navigator (Menú Lateral)

Menú que se desliza desde el lado.

```bash
# Primero instalar dependencias adicionales
npm install @react-navigation/drawer
npx expo install react-native-gesture-handler react-native-reanimated
```

```typescript
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerStyle: {
            backgroundColor: '#c6cbef',
            width: 240,
          },
          drawerActiveTintColor: '#e91e63',
        }}
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{
            drawerLabel: 'Inicio',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
```

## 🔗 Navegación entre Pantallas

### Métodos de Navegación

```typescript
function MyScreen({ navigation }) {
  // 1. navigate() - Navega a una pantalla
  navigation.navigate('Details');

  // 2. push() - Añade otra instancia (permite duplicados en stack)
  navigation.push('Details');

  // 3. goBack() - Volver atrás
  navigation.goBack();

  // 4. popToTop() - Volver a la primera pantalla del stack
  navigation.popToTop();

  // 5. replace() - Reemplaza la pantalla actual
  navigation.replace('Profile');

  // 6. reset() - Reinicia el navegador completamente
  navigation.reset({
    index: 0,
    routes: [{ name: 'Home' }],
  });

  return <View>...</View>;
}
```

### Con Parámetros

```typescript
// Pasar parámetros
function HomeScreen({ navigation }) {
  return (
    <Button
      title="Ir a Detalles"
      onPress={() =>
        navigation.navigate('Details', {
          itemId: 86,
          otherParam: 'Hello World',
        })
      }
    />
  );
}

// Recibir parámetros
function DetailsScreen({ route, navigation }) {
  const { itemId, otherParam } = route.params;

  return (
    <View>
      <Text>Item ID: {itemId}</Text>
      <Text>Otro: {otherParam}</Text>

      {/* Actualizar parámetros */}
      <Button
        title="Actualizar params"
        onPress={() =>
          navigation.setParams({
            itemId: Math.floor(Math.random() * 100),
          })
        }
      />
    </View>
  );
}
```

## 🎨 TypeScript (Type Safety)

Definir tipos para rutas y parámetros:

```typescript
// types/navigation.ts
export type RootStackParamList = {
  Home: undefined;                    // Sin parámetros
  Details: { itemId: number };        // Con parámetros requeridos
  Profile: { userId: string } | undefined; // Parámetros opcionales
};

// Crear el Stack con tipos
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator<RootStackParamList>();

// Usar en pantallas
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

function DetailsScreen({ route, navigation }: Props) {
  // TypeScript sabe que itemId existe y es number
  const { itemId } = route.params;

  // Autocomplete funciona
  navigation.navigate('Profile', { userId: '123' });

  return <View>...</View>;
}
```

## 🏗️ Navegación Anidada (Nested)

Combinar diferentes tipos de navegadores:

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
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// Stack Navigator que contiene los Tabs
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Las tabs como una pantalla del stack */}
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        {/* Pantallas adicionales del stack */}
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen
          name="Modal"
          component={ModalScreen}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### Navegar a pantallas anidadas

```typescript
// Desde Home (dentro de tabs) ir a Details (fuera de tabs)
function HomeScreen({ navigation }) {
  return (
    <Button
      title="Ver detalles"
      // navigation automáticamente encuentra la ruta correcta
      onPress={() => navigation.navigate('Details', { itemId: 42 })}
    />
  );
}
```

## 🎭 Configuración de Pantallas

### Opciones Estáticas

```typescript
<Stack.Screen
  name="Details"
  component={DetailsScreen}
  options={{
    title: 'Detalles',
    headerStyle: { backgroundColor: '#f4511e' },
    headerTintColor: '#fff',
    headerTitleStyle: { fontWeight: 'bold' },
    headerRight: () => (
      <Button title="Info" onPress={() => alert('Info')} />
    ),
  }}
/>
```

### Opciones Dinámicas

```typescript
<Stack.Screen
  name="Details"
  component={DetailsScreen}
  options={({ route, navigation }) => ({
    title: route.params.name,
    headerRight: () => (
      <Button
        title="Editar"
        onPress={() => navigation.navigate('Edit')}
      />
    ),
  })}
/>
```

### Desde la Pantalla (setOptions)

```typescript
function DetailsScreen({ navigation }) {
  React.useEffect(() => {
    navigation.setOptions({
      title: 'Nuevo título',
      headerRight: () => <Button title="Save" />,
    });
  }, [navigation]);

  return <View>...</View>;
}
```

## 🔄 Hooks de React Navigation

```typescript
import {
  useNavigation,       // Acceder a navigation sin props
  useRoute,           // Acceder a route sin props
  useIsFocused,       // Detectar si la pantalla está en foco
  useFocusEffect,     // Ejecutar código cuando la pantalla gana foco
  useNavigationState, // Acceder al estado de navegación
} from '@react-navigation/native';

function MyComponent() {
  // Hook para navegación
  const navigation = useNavigation();

  // Hook para route params
  const route = useRoute();
  const { itemId } = route.params || {};

  // Detectar si está en foco
  const isFocused = useIsFocused();

  // Ejecutar al ganar foco (como componentDidMount pero cada vez)
  useFocusEffect(
    React.useCallback(() => {
      // Hacer algo cuando la pantalla gana foco
      console.log('Screen focused');

      return () => {
        // Cleanup cuando pierde foco
        console.log('Screen unfocused');
      };
    }, [])
  );

  return <View>...</View>;
}
```

## 🎨 Deep Linking (Enlaces Profundos)

Configurar URLs para abrir pantallas específicas:

```typescript
const linking = {
  prefixes: ['myapp://', 'https://myapp.com'],
  config: {
    screens: {
      Home: '',
      Details: 'details/:itemId',
      Profile: 'user/:userId',
    },
  },
};

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Ahora estas URLs funcionan:
// myapp://details/42
// https://myapp.com/user/123
```

## 🔐 Navegación Condicional (Auth Flow)

Patrón común para login/logout:

```typescript
import { useState } from 'react';

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isSignedIn ? (
          // Pantallas para usuarios autenticados
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </>
        ) : (
          // Pantallas para usuarios NO autenticados
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## 📱 Ejemplo Completo: App Real

```typescript
// App.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Importar pantallas
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import ProfileScreen from './screens/ProfileScreen';
import DetailsScreen from './screens/DetailsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Navegador de Tabs
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'SearchTab') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{ title: 'Buscar' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

// Navegador principal (Stack)
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Tabs como pantalla principal */}
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        {/* Pantallas adicionales */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Detalles' }}
        />

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Configuración',
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

```typescript
// screens/HomeScreen.tsx
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio</Text>

      <Button
        title="Ver Detalles"
        onPress={() =>
          navigation.navigate('Details', {
            itemId: 42,
            itemName: 'React Native',
          })
        }
      />

      <Button
        title="Configuración"
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
```

## 💡 Tips y Mejores Prácticas

1. **Usa TypeScript:** Define tipos para tus rutas y parámetros
2. **Centraliza navegadores:** Crea un archivo `navigation/index.tsx`
3. **useNavigation hook:** Úsalo en componentes que no son pantallas
4. **Evita navegación profunda:** `navigate('A')` mejor que `navigate('A', { screen: 'B', screen: 'C' })`
5. **Reset navigation:** Usa `reset()` después de login/logout
6. **useFocusEffect:** Para cargar datos cuando la pantalla gana foco
7. **Memoiza callbacks:** En `options` usa `useCallback` para evitar re-renders

## 🆚 React Navigation vs Expo Router

| Característica | React Navigation | Expo Router |
|----------------|------------------|-------------|
| Configuración | Código imperativo | Archivos declarativos |
| Deep linking | Manual | Automático |
| Flexibilidad | Muy alta | Media |
| Curva aprendizaje | Media | Baja |
| TypeScript | Manual | Auto-generado |
| Proyecto legacy | ✅ Perfecto | ❌ No compatible |
| Proyecto nuevo Expo | ⚠️ Funciona | ✅ Recomendado |

## 📚 Recursos Adicionales

- **Documentación oficial:** https://reactnavigation.org/
- **GitHub:** https://github.com/react-navigation/react-navigation
- **Playground:** https://reactnavigation.org/docs/hello-react-navigation

---

**Siguiente:** Lee [NAVIGATION.md](./NAVIGATION.md) para una comparación completa y ejemplos prácticos.
