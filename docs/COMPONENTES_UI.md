# Componentes de React Native para UI

Esta guía te ayudará a entender qué componentes usar en React Native según lo que necesites crear, ya que no usamos HTML ni CSS tradicional.

## Tabla de Contenidos

- [Componentes Básicos](#componentes-básicos)
- [Componentes de Entrada](#componentes-de-entrada)
- [Componentes de Visualización](#componentes-de-visualización)
- [Componentes de Lista](#componentes-de-lista)
- [Componentes de Navegación](#componentes-de-navegación)
- [APIs y Utilidades](#apis-y-utilidades)

---

## Componentes Básicos

### View
**En HTML sería:** `<div>`

El contenedor básico para construir UI. Soporta layout con flexbox, estilos, gestos táctiles y controles de accesibilidad.

```tsx
import { View } from 'react-native';

<View style={{ flex: 1, padding: 20 }}>
  {/* Otros componentes aquí */}
</View>
```

**Cuándo usar:**
- Como contenedor principal
- Para agrupar otros componentes
- Para aplicar estilos y layout

---

### Text
**En HTML sería:** `<p>`, `<span>`, `<h1>`, etc.

Componente para mostrar texto. TODO el texto en React Native debe estar dentro de un componente `<Text>`.

```tsx
import { Text } from 'react-native';

<Text style={{ fontSize: 16, color: '#333' }}>
  Hola mundo
</Text>
```

**Propiedades importantes:**
- `numberOfLines`: Limita el número de líneas
- `ellipsizeMode`: Define cómo se corta el texto ('head', 'middle', 'tail', 'clip')
- `selectable`: Permite seleccionar el texto (Android/iOS)

---

### ScrollView
**En HTML sería:** `<div>` con `overflow: scroll`

Contenedor scrolleable que puede contener múltiples componentes y vistas.

```tsx
import { ScrollView } from 'react-native';

<ScrollView>
  <Text>Contenido largo...</Text>
  <Text>Más contenido...</Text>
  {/* Mucho más contenido */}
</ScrollView>
```

**Propiedades importantes:**
- `horizontal`: Para scroll horizontal
- `showsVerticalScrollIndicator`: Mostrar/ocultar scrollbar vertical
- `refreshControl`: Para pull-to-refresh
- `contentContainerStyle`: Estilos para el contenido interno

**⚠️ Nota:** Para listas largas, usa `FlatList` o `SectionList` en lugar de `ScrollView` por rendimiento.

---

### SafeAreaView
**En HTML no hay equivalente directo**

Renderiza contenido dentro del área segura de un dispositivo (evita notches, barras de estado, etc.).

```tsx
import { SafeAreaView } from 'react-native';

<SafeAreaView style={{ flex: 1 }}>
  <Text>Este contenido no será cubierto por el notch</Text>
</SafeAreaView>
```

**Cuándo usar:**
- En la raíz de tu pantalla
- Para evitar que el contenido se superponga con áreas del sistema

---

## Componentes de Entrada

### TextInput
**En HTML sería:** `<input>` o `<textarea>`

Permite al usuario ingresar texto mediante el teclado.

```tsx
import { TextInput } from 'react-native';

const [text, setText] = useState('');

<TextInput
  value={text}
  onChangeText={setText}
  placeholder="Escribe algo..."
  style={{
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5
  }}
/>
```

**Propiedades importantes:**
- `secureTextEntry`: Para contraseñas
- `keyboardType`: Tipo de teclado ('numeric', 'email-address', 'phone-pad', etc.)
- `multiline`: Para múltiples líneas
- `autoCapitalize`: Control de mayúsculas automáticas
- `autoCorrect`: Autocorrección
- `maxLength`: Límite de caracteres

**Eventos:**
- `onChangeText`: Cuando el texto cambia
- `onFocus`: Cuando el input recibe foco
- `onBlur`: Cuando el input pierde foco
- `onSubmitEditing`: Cuando se presiona enter/return

---

### Button
**En HTML sería:** `<button>`

Botón básico multiplataforma.

```tsx
import { Button } from 'react-native';

<Button
  title="Presióname"
  onPress={() => alert('Botón presionado')}
  color="#007AFF"
/>
```

**⚠️ Nota:** El componente `Button` es muy básico. Para botones personalizados, usa `Pressable` o `TouchableOpacity`.

---

### Pressable
**En HTML sería:** `<button>` o cualquier elemento clickeable

Componente moderno para detectar interacciones táctiles con control total del estado.

```tsx
import { Pressable, Text } from 'react-native';

<Pressable
  onPress={() => console.log('Pressed')}
  style={({ pressed }) => [
    {
      backgroundColor: pressed ? '#ddd' : '#007AFF',
      padding: 10,
      borderRadius: 5,
    }
  ]}
>
  {({ pressed }) => (
    <Text style={{ color: 'white' }}>
      {pressed ? 'Presionado!' : 'Presióname'}
    </Text>
  )}
</Pressable>
```

**Propiedades importantes:**
- `onPress`: Al presionar
- `onLongPress`: Al mantener presionado
- `onPressIn`: Cuando comienza la presión
- `onPressOut`: Cuando termina la presión
- `disabled`: Deshabilitar interacción

---

### TouchableOpacity
**En HTML sería:** Elemento clickeable con efecto de opacidad

Envuelve componentes haciéndolos táctiles con efecto de opacidad.

```tsx
import { TouchableOpacity, Text } from 'react-native';

<TouchableOpacity
  onPress={() => console.log('Tocado')}
  activeOpacity={0.7}
>
  <Text>Tócame</Text>
</TouchableOpacity>
```

**Cuándo usar:**
- Cuando quieras feedback visual de opacidad
- Para botones personalizados simples

---

### Switch
**En HTML sería:** `<input type="checkbox">` estilizado como toggle

Toggle switch para valores booleanos.

```tsx
import { Switch } from 'react-native';

const [isEnabled, setIsEnabled] = useState(false);

<Switch
  trackColor={{ false: '#767577', true: '#81b0ff' }}
  thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
  onValueChange={setIsEnabled}
  value={isEnabled}
/>
```

---

## Componentes de Visualización

### Image
**En HTML sería:** `<img>`

Muestra diferentes tipos de imágenes (red, local, base64, etc.).

```tsx
import { Image } from 'react-native';

// Imagen local
<Image
  source={require('./assets/logo.png')}
  style={{ width: 100, height: 100 }}
/>

// Imagen de red
<Image
  source={{ uri: 'https://example.com/image.jpg' }}
  style={{ width: 200, height: 200 }}
/>
```

**Propiedades importantes:**
- `resizeMode`: Cómo ajustar la imagen ('cover', 'contain', 'stretch', 'repeat', 'center')
- `blurRadius`: Desenfoque
- `defaultSource`: Imagen por defecto mientras carga (solo iOS)

**⚠️ Nota:** En Expo, se recomienda usar `expo-image` en lugar del `Image` nativo por mejor rendimiento.

---

### ActivityIndicator
**En HTML sería:** Spinner/loader personalizado

Indicador de carga circular.

```tsx
import { ActivityIndicator } from 'react-native';

<ActivityIndicator size="large" color="#0000ff" />
```

**Propiedades:**
- `size`: 'small' o 'large'
- `color`: Color del spinner
- `animating`: Si debe animar (por defecto true)

---

### Modal
**En HTML sería:** Modal/Dialog

Muestra contenido sobre la vista actual.

```tsx
import { Modal, View, Text, Button } from 'react-native';

const [visible, setVisible] = useState(false);

<Modal
  visible={visible}
  animationType="slide"
  transparent={true}
  onRequestClose={() => setVisible(false)}
>
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 10 }}>
      <Text>¡Soy un modal!</Text>
      <Button title="Cerrar" onPress={() => setVisible(false)} />
    </View>
  </View>
</Modal>
```

**Propiedades importantes:**
- `visible`: Controla si el modal es visible
- `animationType`: 'none', 'slide', 'fade'
- `transparent`: Si el fondo es transparente
- `onRequestClose`: Callback cuando se presiona el botón de retroceso (Android)

---

### StatusBar
**En HTML no hay equivalente**

Controla la barra de estado de la aplicación.

```tsx
import { StatusBar } from 'react-native';

<StatusBar
  barStyle="dark-content"
  backgroundColor="#ffffff"
  hidden={false}
/>
```

**Propiedades:**
- `barStyle`: 'default', 'light-content', 'dark-content'
- `backgroundColor`: Color de fondo (Android)
- `hidden`: Ocultar la barra de estado

---

## Componentes de Lista

### FlatList
**En HTML sería:** Lista con scroll virtual

Renderiza listas grandes de manera eficiente. Solo renderiza los elementos visibles en pantalla.

```tsx
import { FlatList, Text, View } from 'react-native';

const DATA = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' },
  { id: '3', title: 'Item 3' },
];

<FlatList
  data={DATA}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={{ padding: 10 }}>
      <Text>{item.title}</Text>
    </View>
  )}
/>
```

**Propiedades importantes:**
- `data`: Array de datos
- `renderItem`: Función que renderiza cada item
- `keyExtractor`: Función que extrae la key única de cada item
- `horizontal`: Para lista horizontal
- `numColumns`: Número de columnas (grid)
- `onEndReached`: Callback cuando llega al final (para infinite scroll)
- `refreshing` y `onRefresh`: Para pull-to-refresh
- `ListHeaderComponent`: Componente de header
- `ListFooterComponent`: Componente de footer
- `ListEmptyComponent`: Componente cuando la lista está vacía

**Cuándo usar:**
- Listas largas (más de 10-20 items)
- Cuando el rendimiento es importante
- Para infinite scroll

---

### SectionList
**En HTML sería:** Lista agrupada con headers

Similar a `FlatList` pero con secciones y headers.

```tsx
import { SectionList, Text, View } from 'react-native';

const DATA = [
  {
    title: 'Frutas',
    data: ['Manzana', 'Banana', 'Naranja'],
  },
  {
    title: 'Verduras',
    data: ['Lechuga', 'Tomate', 'Zanahoria'],
  },
];

<SectionList
  sections={DATA}
  keyExtractor={(item, index) => item + index}
  renderItem={({ item }) => (
    <View style={{ padding: 10 }}>
      <Text>{item}</Text>
    </View>
  )}
  renderSectionHeader={({ section: { title } }) => (
    <View style={{ backgroundColor: '#f0f0f0', padding: 10 }}>
      <Text style={{ fontWeight: 'bold' }}>{title}</Text>
    </View>
  )}
/>
```

**Cuándo usar:**
- Listas con categorías/secciones
- Contactos agrupados alfabéticamente
- Configuraciones agrupadas

---

## Componentes de Navegación

En React Native con Expo Router, usamos componentes específicos de navegación:

### Link
**En HTML sería:** `<a>`

Navegación entre pantallas.

```tsx
import { Link } from 'expo-router';

<Link href="/profile">
  <Text>Ir al perfil</Text>
</Link>

// O con estilos
<Link href="/profile" asChild>
  <Pressable style={styles.button}>
    <Text>Ir al perfil</Text>
  </Pressable>
</Link>
```

---

## APIs y Utilidades

### StyleSheet
**En HTML sería:** CSS

API para crear estilos de manera optimizada.

```tsx
import { StyleSheet, View, Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

<View style={styles.container}>
  <Text style={styles.title}>Hola</Text>
</View>
```

**Ventajas:**
- Validación de estilos
- Mejor rendimiento
- Autocompletado en IDE

---

### Platform
**En HTML no hay equivalente directo**

Detecta la plataforma en la que se ejecuta la app.

```tsx
import { Platform, Text } from 'react-native';

<Text>
  {Platform.select({
    ios: 'Estás en iOS',
    android: 'Estás en Android',
    web: 'Estás en Web',
  })}
</Text>

// En estilos
const styles = StyleSheet.create({
  container: {
    marginTop: Platform.OS === 'ios' ? 20 : 0,
  },
});
```

---

### Dimensions
**En HTML sería:** `window.innerWidth`, `window.innerHeight`

Obtiene las dimensiones de la pantalla.

```tsx
import { Dimensions } from 'react-native';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;
```

**⚠️ Nota:** Para layouts responsivos, es mejor usar `useWindowDimensions` hook.

---

### Keyboard
**En HTML no hay equivalente directo**

API para controlar y responder al teclado.

```tsx
import { Keyboard } from 'react-native';

// Cerrar el teclado
Keyboard.dismiss();

// Escuchar eventos del teclado
useEffect(() => {
  const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
    console.log('Teclado mostrado');
  });

  const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
    console.log('Teclado oculto');
  });

  return () => {
    showSubscription.remove();
    hideSubscription.remove();
  };
}, []);
```

---

### Alert
**En HTML sería:** `alert()`, `confirm()`

Muestra alertas nativas.

```tsx
import { Alert } from 'react-native';

// Alerta simple
Alert.alert('Título', 'Mensaje');

// Alerta con botones
Alert.alert(
  'Confirmar',
  '¿Estás seguro?',
  [
    {
      text: 'Cancelar',
      style: 'cancel',
    },
    {
      text: 'Aceptar',
      onPress: () => console.log('Aceptado'),
    },
  ]
);
```

---

## Patrones Comunes de Layout

### Flexbox (Por defecto)

React Native usa Flexbox por defecto. Algunas diferencias con CSS web:

```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa todo el espacio disponible
    flexDirection: 'column', // Por defecto (en web es 'row')
    justifyContent: 'center', // Alineación en eje principal
    alignItems: 'center', // Alineación en eje cruzado
  },
});
```

**Propiedades principales:**
- `flex`: Cuánto espacio ocupa
- `flexDirection`: 'row', 'column', 'row-reverse', 'column-reverse'
- `justifyContent`: 'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'
- `alignItems`: 'flex-start', 'center', 'flex-end', 'stretch', 'baseline'
- `flexWrap`: 'wrap', 'nowrap'
- `gap`: Espacio entre items (similar a CSS gap)

---

### Layout Absoluto

```tsx
const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
});
```

---

## Componentes de Expo (Recomendados)

Si usas Expo, tienes acceso a componentes mejorados:

### expo-image

Mejor que `Image` de React Native.

```tsx
import { Image } from 'expo-image';

<Image
  source={{ uri: 'https://example.com/image.jpg' }}
  placeholder={{ blurhash: 'LGF5]+Yk^6#M@-5c,1J5@[or[Q6.' }}
  contentFit="cover"
  transition={1000}
  style={{ width: 200, height: 200 }}
/>
```

---

### expo-linear-gradient

Para gradientes.

```tsx
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#4c669f', '#3b5998', '#192f6a']}
  style={{ padding: 15, borderRadius: 5 }}
>
  <Text style={{ color: 'white' }}>Gradiente</Text>
</LinearGradient>
```

---

### expo-blur

Para efectos de desenfoque.

```tsx
import { BlurView } from 'expo-blur';

<BlurView intensity={80} style={{ padding: 20 }}>
  <Text>Contenido con blur</Text>
</BlurView>
```

---

## Cheat Sheet Rápido

| Necesito... | Componente | Ejemplo básico |
|-------------|------------|----------------|
| Un contenedor | `View` | `<View>...</View>` |
| Texto | `Text` | `<Text>Hola</Text>` |
| Scroll | `ScrollView` | `<ScrollView>...</ScrollView>` |
| Lista larga | `FlatList` | `<FlatList data={...} renderItem={...} />` |
| Input de texto | `TextInput` | `<TextInput value={...} onChangeText={...} />` |
| Botón | `Pressable` o `TouchableOpacity` | `<Pressable onPress={...}>...</Pressable>` |
| Imagen | `Image` (o `expo-image`) | `<Image source={...} />` |
| Loading | `ActivityIndicator` | `<ActivityIndicator />` |
| Modal | `Modal` | `<Modal visible={...}>...</Modal>` |
| Navegación | `Link` (Expo Router) | `<Link href="...">...</Link>` |

---

## Recursos Adicionales

- [React Native Docs](https://reactnative.dev/docs/components-and-apis)
- [Expo Docs](https://docs.expo.dev/)
- [React Native Directory](https://reactnative.directory/) - Librerías compatibles
- Ver también: [INICIO_RAPIDO.md](./INICIO_RAPIDO.md) para guía de inicio

---

## Consejos Importantes

1. **Siempre usa componentes de React Native**, no elementos HTML
2. **Los estilos se escriben en JavaScript/TypeScript**, no en CSS
3. **Usa `StyleSheet.create()` para definir estilos** en lugar de objetos inline
4. **Para listas largas usa `FlatList`**, no `ScrollView` con `.map()`
5. **Todos los textos deben estar dentro de `<Text>`**, no directamente en `<View>`
6. **Las dimensiones no usan unidades** (no px, em, rem), solo números
7. **Flexbox es el layout por defecto**, familiarízate con él
8. **Usa `Pressable` en lugar de `TouchableOpacity`** para nuevos proyectos (es más moderno)

---

Este documento es una referencia rápida. Para detalles completos, consulta la documentación oficial de React Native.
