/**
 * EJEMPLO COMPLETO DE REACT NAVIGATION
 *
 * Este archivo muestra cómo usar React Navigation tradicional (code-based).
 * Para probarlo, necesitarías crear un proyecto separado o comentar el
 * código de Expo Router actual.
 *
 * INSTALACIÓN REQUERIDA:
 * npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
 * npx expo install react-native-screens react-native-safe-area-context
 */

import React from 'react';
import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// ============================================================================
// TIPOS DE TYPESCRIPT (Type Safety)
// ============================================================================

type RootStackParamList = {
  MainTabs: undefined;
  Details: { itemId: number; itemName: string };
  Settings: undefined;
};

type TabParamList = {
  Home: undefined;
  Search: undefined;
  Profile: undefined;
};

// ============================================================================
// DATOS DE EJEMPLO
// ============================================================================

const MOCK_ITEMS = [
  { id: 1, name: 'React Native Básico', description: 'Aprende los fundamentos' },
  { id: 2, name: 'Navegación', description: 'Domina la navegación' },
  { id: 3, name: 'Estado Global', description: 'Context API y Redux' },
  { id: 4, name: 'APIs y Fetch', description: 'Consume APIs REST' },
];

// ============================================================================
// PANTALLAS (SCREENS)
// ============================================================================

/**
 * HomeScreen - Pantalla principal con lista de items
 * Muestra cómo navegar a otra pantalla pasando parámetros
 */
function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Cursos</Text>

      <FlatList
        data={MOCK_ITEMS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              // Navegar a Details pasando parámetros
              navigation.navigate('Details', {
                itemId: item.id,
                itemName: item.name,
              })
            }
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />

      <Button
        title="Ir a Configuración"
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
}

/**
 * DetailsScreen - Pantalla de detalles
 * Muestra cómo recibir parámetros de navegación
 */
function DetailsScreen({ route, navigation }: any) {
  // Extraer parámetros de la ruta
  const { itemId, itemName } = route.params;

  // Encontrar el item en los datos mock
  const item = MOCK_ITEMS.find((i) => i.id === itemId);

  // Configurar el título dinámicamente
  React.useEffect(() => {
    navigation.setOptions({
      title: itemName,
    });
  }, [navigation, itemName]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item?.name}</Text>
      <Text style={styles.description}>{item?.description}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>ID: {itemId}</Text>
        <Text style={styles.infoText}>Nombre: {itemName}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Volver" onPress={() => navigation.goBack()} />

        <View style={{ height: 10 }} />

        <Button
          title="Ir a otro curso"
          onPress={() =>
            navigation.push('Details', {
              itemId: itemId === 1 ? 2 : 1,
              itemName: itemId === 1 ? 'Navegación' : 'React Native Básico',
            })
          }
        />
      </View>
    </View>
  );
}

/**
 * SearchScreen - Pantalla de búsqueda (Tab 2)
 */
function SearchScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Cursos</Text>
      <Text style={styles.description}>
        Aquí podrías implementar una búsqueda de cursos
      </Text>
    </View>
  );
}

/**
 * ProfileScreen - Pantalla de perfil (Tab 3)
 */
function ProfileScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>
      <Text style={styles.description}>Usuario: Juan Pérez</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Configuración"
          onPress={() => navigation.navigate('Settings')}
        />
      </View>
    </View>
  );
}

/**
 * SettingsScreen - Pantalla de configuración (Modal)
 */
function SettingsScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Notificaciones</Text>
        <Text style={styles.settingValue}>Activadas</Text>
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Tema</Text>
        <Text style={styles.settingValue}>Claro</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Cerrar" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

// ============================================================================
// NAVEGADORES (NAVIGATORS)
// ============================================================================

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

/**
 * TabNavigator - Navegador de pestañas inferiores
 * Contiene las 3 pestañas principales: Home, Search, Profile
 */
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Configuración de iconos dinámicos según la pestaña
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Colores de las pestañas
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        // Ocultar el header (usaremos el del Stack)
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: 'Buscar' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL (APP)
// ============================================================================

/**
 * ReactNavigationExample - Ejemplo completo de React Navigation
 *
 * ESTRUCTURA:
 * - NavigationContainer: Contenedor raíz
 *   - Stack.Navigator: Navegador de pila
 *     - MainTabs (TabNavigator): Pestañas principales
 *       - Home (Stack en tab)
 *       - Search (Stack en tab)
 *       - Profile (Stack en tab)
 *     - Details: Pantalla de detalles (fuera de tabs)
 *     - Settings: Pantalla de configuración como modal
 */
export default function ReactNavigationExample() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          // Configuración global para todas las pantallas del Stack
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* Tabs como pantalla principal del Stack */}
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{
            headerShown: false, // Ocultar header porque los tabs tienen el suyo
          }}
        />

        {/* Pantalla de detalles (fuera de tabs) */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{
            title: 'Detalles del Curso',
          }}
        />

        {/* Pantalla de configuración como modal */}
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Configuración',
            presentation: 'modal', // Presentación como modal
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ============================================================================
// ESTILOS
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    color: '#1976d2',
    marginBottom: 5,
  },
  buttonContainer: {
    marginTop: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  settingValue: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});

/**
 * CONCEPTOS CLAVE DEMOSTRADOS:
 *
 * 1. Stack Navigator: Navegación por pila (apilamiento de pantallas)
 * 2. Tab Navigator: Pestañas inferiores
 * 3. Navegación anidada: Tabs dentro de Stack
 * 4. Pasar parámetros: route.params
 * 5. Navegación programática: navigation.navigate(), goBack(), push()
 * 6. Opciones dinámicas: navigation.setOptions()
 * 7. Modales: presentation: 'modal'
 * 8. Iconos dinámicos en tabs
 * 9. TypeScript: Tipos para navegación
 * 10. Estilos personalizados
 */
