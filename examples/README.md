# 📚 Ejemplos de Navegación en React Native

Esta carpeta contiene ejemplos prácticos de navegación en React Native para ayudarte a entender ambos sistemas.

## 📂 Contenido

### 1. [ReactNavigationExample.tsx](./ReactNavigationExample.tsx)
Ejemplo completo de **React Navigation** (sistema tradicional basado en código).

**Incluye:**
- ✅ Stack Navigator (navegación apilada)
- ✅ Tab Navigator (pestañas inferiores)
- ✅ Navegación anidada (Stack + Tabs)
- ✅ Paso de parámetros entre pantallas
- ✅ Modales
- ✅ Iconos dinámicos
- ✅ TypeScript completo
- ✅ Comentarios explicativos en español

**Cómo usarlo:**
Este es un archivo de referencia. Para ejecutarlo, necesitarías crear un proyecto separado con React Navigation o reemplazar temporalmente tu `App.tsx`.

### 2. [EXPO_ROUTER_EXAMPLES.md](./EXPO_ROUTER_EXAMPLES.md)
Guía paso a paso para usar **Expo Router** en TU proyecto actual.

**Incluye:**
- ✅ Cómo crear nuevas pantallas
- ✅ Rutas dinámicas con parámetros
- ✅ Modales con formularios
- ✅ Añadir nuevos tabs
- ✅ Navegación entre tabs y stack
- ✅ Ejemplos que puedes copiar y pegar

**Cómo usarlo:**
Sigue las instrucciones paso a paso. Tu proyecto YA tiene Expo Router instalado, así que puedes implementar estos ejemplos directamente.

## 🎯 ¿Por Dónde Empezar?

### Si tu curso enseña React Navigation:
1. 📖 Lee la documentación: [../docs/REACT_NAVIGATION.md](../docs/REACT_NAVIGATION.md)
2. 👀 Estudia el archivo: [ReactNavigationExample.tsx](./ReactNavigationExample.tsx)
3. 💡 Entiende los conceptos (Stack, Tabs, parámetros, etc.)
4. 🔄 Luego aprende Expo Router para proyectos futuros

### Si quieres aprender el sistema moderno (Expo Router):
1. 📖 Lee la documentación: [../docs/EXPO_ROUTER.md](../docs/EXPO_ROUTER.md)
2. 🛠️ Sigue la guía práctica: [EXPO_ROUTER_EXAMPLES.md](./EXPO_ROUTER_EXAMPLES.md)
3. ✍️ Implementa los ejemplos en tu proyecto
4. 📚 Luego lee sobre React Navigation para entender proyectos legacy

## 🆚 Comparación Visual

### React Navigation (Código)
```typescript
// Define rutas en código
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Details" component={DetailsScreen} />
  </Stack.Navigator>
</NavigationContainer>

// Navegación
navigation.navigate('Details', { id: 123 });
```

### Expo Router (Archivos)
```
// Define rutas con archivos
app/
├── index.tsx      → Ruta /
└── details.tsx    → Ruta /details

// Navegación
router.push('/details');
```

## 📝 Conceptos Importantes en Ambos

Independientemente del sistema que uses, necesitas entender:

1. **Stack Navigation** - Apilar pantallas (como navegar páginas)
2. **Tab Navigation** - Pestañas inferiores (como Instagram)
3. **Drawer Navigation** - Menú lateral (como Gmail)
4. **Parámetros** - Pasar datos entre pantallas
5. **Navegación Anidada** - Combinar navegadores
6. **Deep Linking** - URLs que abren pantallas específicas
7. **Auth Flow** - Rutas protegidas (login/logout)

## 🚀 Próximos Pasos

1. ✅ Lee el README principal: [../README.md](../README.md)
2. ✅ Estudia la comparación: [../docs/NAVIGATION.md](../docs/NAVIGATION.md)
3. ✅ Elige tu camino (React Navigation o Expo Router)
4. ✅ Practica con los ejemplos
5. ✅ Construye tu propia app

## 💡 Tips de Aprendizaje

- **No te confundas:** Son dos formas de hacer lo mismo
- **Aprende ambas:** React Navigation para trabajos, Expo Router para proyectos nuevos
- **Practica:** La navegación se entiende mejor haciéndola
- **Lee la documentación oficial:** Siempre está actualizada
- **Experimenta:** Rompe cosas, arregla cosas, aprende

## 🔗 Recursos Adicionales

- **Expo Router Docs:** https://docs.expo.dev/router/introduction/
- **React Navigation Docs:** https://reactnavigation.org/
- **React Native Docs:** https://reactnative.dev/

---

**¡Feliz aprendizaje! 🎉**

Si tienes dudas, revisa la documentación en la carpeta `docs/`.
