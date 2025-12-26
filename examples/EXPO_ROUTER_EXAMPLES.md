# Ejemplos Prácticos de Expo Router

Tu proyecto YA está usando Expo Router. Aquí te muestro ejemplos prácticos que puedes implementar directamente.

## 📁 Estructura Actual de tu Proyecto

```
app/
├── _layout.tsx              → Layout raíz (Stack principal)
├── (tabs)/                  → Grupo de pestañas
│   ├── _layout.tsx          → Configuración de tabs
│   ├── index.tsx            → Tab "Inicio" (/)
│   └── explore.tsx          → Tab "Explorar"
└── modal.tsx                → Modal de ejemplo
```

## 🎯 Ejemplo 1: Crear Nueva Pantalla Simple

Vamos a crear una pantalla "Acerca de" (About).

### Paso 1: Crear el archivo

Crea: `app/about.tsx`

```typescript
// app/about.tsx
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de</Text>
      <Text style={styles.text}>
        Esta es una aplicación de ejemplo para aprender navegación en React Native.
      </Text>
      <Text style={styles.version}>Versión 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  version: {
    fontSize: 14,
    color: '#999',
  },
});
```

### Paso 2: Registrar en el Layout

Edita: `app/_layout.tsx`

```typescript
// Añade esta línea en el Stack.Navigator
<Stack.Screen name="about" options={{ title: 'Acerca de' }} />
```

### Paso 3: Navegar a la Pantalla

Desde cualquier pantalla (por ejemplo `app/(tabs)/index.tsx`):

```typescript
import { Button } from 'react-native';
import { router } from 'expo-router';

// Dentro de tu componente:
<Button
  title="Acerca de"
  onPress={() => router.push('/about')}
/>
```

---

## 🎯 Ejemplo 2: Pantalla con Parámetros Dinámicos

Vamos a crear una pantalla de "Detalles de Curso" con ID dinámico.

### Paso 1: Crear carpeta y archivo dinámico

Crea: `app/course/[id].tsx`

```typescript
// app/course/[id].tsx
import { View, Text, StyleSheet, Button } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

// Datos mock de cursos
const COURSES = {
  '1': { name: 'React Native Básico', description: 'Aprende los fundamentos', hours: 20 },
  '2': { name: 'Navegación Avanzada', description: 'Domina la navegación', hours: 15 },
  '3': { name: 'Estado Global', description: 'Context API y Redux', hours: 18 },
};

export default function CourseDetailsScreen() {
  // Obtener el parámetro de la URL
  const { id } = useLocalSearchParams<{ id: string }>();

  // Buscar el curso
  const course = COURSES[id as keyof typeof COURSES];

  if (!course) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Curso no encontrado</Text>
        <Button title="Volver" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{course.name}</Text>
      <Text style={styles.description}>{course.description}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Duración:</Text>
        <Text style={styles.infoValue}>{course.hours} horas</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>ID del curso:</Text>
        <Text style={styles.infoValue}>{id}</Text>
      </View>

      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontSize: 16,
    color: '#333',
  },
  infoValue: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  error: {
    fontSize: 18,
    color: 'red',
    marginBottom: 20,
  },
});
```

### Paso 2: Crear Lista de Cursos

Edita: `app/(tabs)/index.tsx` para mostrar una lista:

```typescript
// app/(tabs)/index.tsx
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

const COURSES_LIST = [
  { id: '1', name: 'React Native Básico' },
  { id: '2', name: 'Navegación Avanzada' },
  { id: '3', name: 'Estado Global' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mis Cursos</Text>

      <FlatList
        data={COURSES_LIST}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/course/${item.id}`)}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>Toca para ver detalles</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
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
  cardSubtitle: {
    fontSize: 14,
    color: '#999',
  },
});
```

---

## 🎯 Ejemplo 3: Modal con Formulario

Edita el modal existente `app/modal.tsx`:

```typescript
// app/modal.tsx
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';

export default function ModalScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    if (!name || !email) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    Alert.alert('Éxito', `Datos guardados:\nNombre: ${name}\nEmail: ${email}`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Formulario de Contacto</Text>

        <Text style={styles.label}>Nombre:</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Ingresa tu nombre"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Ingresa tu email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={styles.buttonContainer}>
          <Button title="Enviar" onPress={handleSubmit} />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Cancelar" onPress={() => router.back()} color="gray" />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 10,
  },
});
```

---

## 🎯 Ejemplo 4: Añadir un Nuevo Tab

Vamos a añadir un tab de "Configuración".

### Paso 1: Crear el archivo del tab

Crea: `app/(tabs)/settings.tsx`

```typescript
// app/(tabs)/settings.tsx
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoUpdate, setAutoUpdate] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Configuración</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notificaciones</Text>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Activar notificaciones</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={notifications ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Apariencia</Text>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Modo oscuro</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={darkMode ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General</Text>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Actualización automática</Text>
          <Switch
            value={autoUpdate}
            onValueChange={setAutoUpdate}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={autoUpdate ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoLabel}>Versión:</Text>
        <Text style={styles.infoValue}>1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 20,
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 10,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  infoSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 20,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});
```

### Paso 2: Registrar en el Tab Navigator

Edita: `app/(tabs)/_layout.tsx`

Añade el screen de settings:

```typescript
<Tabs.Screen
  name="settings"
  options={{
    title: 'Configuración',
    tabBarIcon: ({ color, focused }) => (
      <TabBarIcon name={focused ? 'settings' : 'settings-outline'} color={color} />
    ),
  }}
/>
```

---

## 🎯 Ejemplo 5: Navegación desde un Tab a una Pantalla del Stack

Edita `app/(tabs)/explore.tsx` para navegar al modal:

```typescript
// app/(tabs)/explore.tsx
import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explorar</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Abrir Modal de Contacto"
          onPress={() => router.push('/modal')}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Ver Curso 1"
          onPress={() => router.push('/course/1')}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Acerca de"
          onPress={() => router.push('/about')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 15,
    width: '80%',
  },
});
```

---

## 📝 Resumen de Archivos a Crear

1. ✅ `app/about.tsx` - Pantalla simple
2. ✅ `app/course/[id].tsx` - Pantalla con parámetro dinámico
3. ✅ `app/(tabs)/settings.tsx` - Nuevo tab de configuración
4. ✅ Editar `app/modal.tsx` - Modal con formulario
5. ✅ Editar `app/(tabs)/index.tsx` - Lista de cursos
6. ✅ Editar `app/(tabs)/explore.tsx` - Navegación a diferentes pantallas

---

## 🚀 Cómo Probar

1. Crea los archivos mencionados
2. Ejecuta `npm start`
3. Prueba navegar entre las diferentes pantallas
4. Observa cómo las URLs cambian automáticamente
5. Experimenta con los parámetros dinámicos

---

## 💡 Conceptos Clave Aprendidos

- ✅ Crear pantallas simples
- ✅ Rutas dinámicas con `[id].tsx`
- ✅ Pasar y recibir parámetros
- ✅ Navegación con `router.push()` y `router.back()`
- ✅ Tabs personalizados
- ✅ Modales
- ✅ Formularios con estado
- ✅ Deep linking automático
