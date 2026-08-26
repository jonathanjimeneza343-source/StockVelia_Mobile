<div align="center">

<img src="./assets/image.png" alt="StockVelia Logo" width="120" height="120" />

# StockVelia

### Control inteligente de inventarios para negocios en crecimiento

[![Made with Expo](https://img.shields.io/badge/Made%20with-Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-6818A5?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/License-MIT-EBD3FF?style=for-the-badge)](#)
[![Status](https://img.shields.io/badge/Status-En%20Desarrollo-00E676?style=for-the-badge)](#)

<br/>

**Proyecto Productivo · Actividad 3**
Gestión de inventario · Captura asistida por sensores · Catálogo comercial · Soporte multicanal

</div>

<br/>

---

## Sobre este documento

Este README documenta el desarrollo completo de **StockVelia**, una app móvil construida con **React Native + Expo**, y funciona además como el **reporte oficial de pantallas** exigido por la Actividad 3, cumpliendo con:

| Requisito de la actividad | Estado |
|---|:---:|
| Finalizar todas las pantallas del proyecto | ✅ |
| Generar navegación funcional entre pantallas | ✅ |
| Página de inicio de sesión | ✅ |
| Página de registro | ✅ |
| Implementación de sensores (giroscopio/acelerómetro) | ✅ |
| Reporte en Markdown de las pantallas desarrolladas | ✅ (este archivo) |

<br/>

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Mapa de navegación](#mapa-de-navegación)
- [Reporte de pantallas](#reporte-de-pantallas-desarrolladas)
- [Sensores del dispositivo](#sensores-del-dispositivo)
- [Persistencia de datos](#persistencia-de-datos)
- [Permisos requeridos](#permisos-requeridos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Sistema de diseño](#sistema-de-diseño)
- [Roadmap](#roadmap)
- [Autores](#autores)

<br/>

---

## Descripción general

StockVelia centraliza la operación comercial de un negocio en cuatro pilares:

<table>
<tr>
<td width="25%" align="center"><br/><b>Inventario</b><br/><sub>Control de stock, SKU y alertas de reposición</sub></td>
<td width="25%" align="center"><br/><b>Captura asistida</b><br/><sub>Fotografía de productos nivelada con acelerómetro</sub></td>
<td width="25%" align="center"><br/><b>Módulos comerciales</b><br/><sub>Catálogo de soluciones escalables y cotizables</sub></td>
<td width="25%" align="center"><br/><b>Soporte 24/7</b><br/><sub>WhatsApp, correo, llamada y ubicación</sub></td>
</tr>
</table>

La app implementa un flujo de autenticación local (registro + login) que persiste la sesión activa del usuario mediante `AsyncStorage`, simulando el comportamiento de un backend real.

<br/>

---

## Stack tecnológico

<div align="center">

| Categoría | Tecnología |
|---|---|
| **Framework** | React Native · Expo |
| **Navegación** | `@react-navigation/native` · `native-stack` · `bottom-tabs` |
| **UI Kit** | `react-native-paper` (Material Design 3) |
| **Iconografía** | `@expo/vector-icons` — Feather · MaterialCommunityIcons |
| **Cámara** | `expo-camera` |
| **Galería** | `expo-image-picker` |
| **Sensores** | `expo-sensors` → `Accelerometer` |
| **Persistencia** | `@react-native-async-storage/async-storage` |
| **Integraciones externas** | `Linking` → WhatsApp · Mail · Tel · Google Maps |

</div>

<br/>

---

## Estructura del proyecto

```
StockVelia/
├── App.js                            # Entry point: tema, Stack + Tab Navigator
├── assets/
│   └── image.png                     # Logo de la aplicación
└── src/
    └── screens/
        ├── LoginScreen.js            # Inicio de sesión
        ├── RegisterScreen.js         # Registro de usuario / negocio
        ├── InicioScreen.js           # Dashboard principal
        ├── ProductosScreen.js        # Catálogo de módulos y soluciones
        ├── NuevoProductoScreen.js    # Registro de producto con cámara
        ├── ScannerLevelScreen.js     # Nivelador (acelerómetro) + cámara
        └── ContactoScreen.js         # Canales de contacto y soporte
```

<br/>

---

## Mapa de navegación

La navegación combina un **Stack Navigator** (flujo de autenticación) con un **Bottom Tab Navigator** anidado (módulo principal de la app), asegurando que cada pantalla sea alcanzable desde la interfaz.

```
Stack.Navigator (raíz)
│
├── Login                     → LoginScreen
├── Register                  → RegisterScreen
│
├── MainTabs                  → Tab.Navigator
│      ├── Inicio              → InicioScreen
│      ├── Productos           → ProductosScreen
│      ├── Nivelador           → ScannerLevelScreen
│      └── Contacto            → ContactoScreen
│
├── NuevoProducto             → NuevoProductoScreen
└── RegistrarProducto         → NuevoProductoScreen (alias)
```

**Flujo de usuario:**

1. La app arranca en `Login`.
2. Un usuario nuevo se dirige a `Register`; al completarse, regresa automáticamente a `Login`.
3. Con credenciales válidas, `navigation.replace('MainTabs', { user })` carga el módulo principal y pasa los datos del usuario a las pestañas.
4. Desde `Inicio` se puede saltar a `Productos` (con un producto preseleccionado) o abrir la tarjeta CTA hacia `NuevoProducto`.
5. Desde `Productos`, el **FAB** flotante también lleva a `NuevoProducto`.
6. El botón de logout en el header regresa a `Login` mediante `navigation.replace('Login')`.

<br/>

---

## Reporte de pantallas desarrolladas

> Detalle técnico de cada pantalla construida durante el proceso, tal como lo exige la actividad.

### 1. LoginScreen — Inicio de sesión
- Formulario de correo/contraseña con validación de campos vacíos.
- Verificación de credenciales contra `AsyncStorage` (`user_{email}`).
- Alertas diferenciadas: cuenta no encontrada vs. contraseña incorrecta.
- Persiste la sesión activa (`usuarioActivoEmail`) y redirige a `MainTabs`.
- Enlace directo a `Register`.

### 2. RegisterScreen — Registro de usuario
- Formulario: nombre, negocio, teléfono, correo, contraseña y confirmación.
- Validaciones de campos obligatorios, coincidencia de contraseñas y correo duplicado.
- Persistencia del nuevo usuario en `AsyncStorage`.
- Redirección a `Login` tras registro exitoso.

### 3. InicioScreen — Panel principal
- Saludo dinámico al usuario autenticado (por `route.params` o `AsyncStorage`).
- Tarjeta *hero* con métricas del sistema (Cloud Ready, Matriz ABC, Trazabilidad 24/7).
- Carrusel horizontal de productos destacados (imagen, SKU, precio, stock).
- Tarjetas de "Soluciones Integrales", cada una enlazando a su módulo.
- CTA para registrar un nuevo producto.

### 4. ProductosScreen — Catálogo de módulos
- Listado de módulos comerciales (existencias + QR, reposición automática, analítica ABC).
- Banner dinámico con el producto seleccionado desde `Inicio` (`route.params`).
- Acciones **Demo** (enlace externo) y **Cotizar** (WhatsApp con mensaje prellenado).
- FAB "Nuevo Producto" → `NuevoProductoScreen`.

### 5. NuevoProductoScreen — Registro de producto
- Captura de evidencia por **cámara** o **galería**, con solicitud de permisos en tiempo real.
- Vista previa de imagen con opción de descartarla.
- Formulario de detalles (nombre, SKU, precio, notas) con validación.
- Confirmación de guardado y limpieza automática del formulario.

### 6. ScannerLevelScreen (Nivelador) — Sensor de movimiento
La pantalla que resuelve el requisito de **sensores del dispositivo**:
- Lee el `Accelerometer` de `expo-sensors` cada 200 ms (ejes X/Y).
- Calcula nivelación en tiempo real (`|x| < 0.15` y `|y| < 0.15`).
- El marco guía y el estado cambian de color dinámicamente según la nivelación.
- Usa `CameraView` (`expo-camera`) y solo permite capturar cuando el dispositivo está nivelado.
- Flujo de precaptura con opciones **Repetir toma** / **Guardar producto**.
- Maneja permisos de cámara denegados con pantalla de fallback.

### 7. ContactoScreen — Contacto y soporte
- Cuatro canales inmediatos vía `Linking`: **WhatsApp**, **correo**, **llamada**, **ubicación** (Google Maps).
- Formulario de "Diagnóstico Operativo" (nombre, empresa, requerimiento) con validación y confirmación.

<br/>

---

## Sensores del dispositivo

```
Accelerometer (expo-sensors)
        │
        ▼
  Lectura X, Y cada 200ms
        │
        ▼
  ¿|x| < 0.15 y |y| < 0.15?
        │
   ┌────┴────┐
   ▼         ▼
 Sí         No
   │         │
   ▼         ▼
Habilita   Bloquea
captura    captura
(verde)    (rojo)
```

Este mecanismo garantiza que la evidencia fotográfica del inventario se capture **siempre nivelada**, mejorando la calidad de los registros visuales del sistema.

<br/>

---

## Persistencia de datos

El proyecto usa `AsyncStorage` para simular un backend local:

| Clave | Contenido |
|---|---|
| `user_{email}` | JSON con los datos del usuario (nombre, negocio, teléfono, email, password) |
| `usuarioActivoEmail` | Correo del usuario con sesión activa |

> **Nota de seguridad:** este esquema es funcional para fines académicos. En producción, las contraseñas nunca deben guardarse en texto plano; la autenticación debe delegarse a un backend con hashing y tokens (JWT, OAuth, etc.).

<br/>

---

## Permisos requeridos

| Permiso | Dónde se usa | Motivo |
|---|---|---|
| Cámara | `NuevoProductoScreen`, `ScannerLevelScreen` | Captura de evidencia fotográfica |
| Galería | `NuevoProductoScreen` | Selección de imágenes existentes |
| Sensores de movimiento | `ScannerLevelScreen` | Nivelación automática de la cámara |

Todos los permisos se solicitan en tiempo de ejecución y contemplan el caso de rechazo por parte del usuario.

<br/>

---

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/stockvelia.git
cd stockvelia

# 2. Instalar dependencias
npm install

# 3. Iniciar el proyecto con Expo
npx expo start
```

Escanea el QR con **Expo Go** (Android/iOS) o ejecuta en emulador:

```bash
npx expo start --android
# o
npx expo start --ios
```

<details>
<summary><b Dependencias principales (clic para expandir)</b></summary>
<br/>

```bash
npx expo install expo-camera expo-image-picker expo-sensors
npx expo install @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npm install react-native-paper react-native-safe-area-context react-native-screens
```

</details>

<br/>

---

## Sistema de diseño

<div align="center">

| Color | Muestra | Hex | Uso |
|---|:---:|---|---|
| Morado primario | 🟣 | `#6818A5` | Marca, botones principales |
| Morado oscuro | 🟪 | `#250146` | Header, tarjeta hero |
| Lila claro | 💜 | `#EBD3FF` | Fondos secundarios, bordes |
| Fondo general | ⬜ | `#FAF7FC` | Background de pantallas |
| Verde éxito | 🟢 | `#4CAF50` / `#00E676` | Estados positivos, disponibilidad |
| Naranja alerta | 🟠 | `#FF9800` | Stock bajo |

</div>

**Tipografía:** pesos entre `600` y `900`, con títulos en `letter-spacing` negativo para una estética moderna y compacta, siguiendo lineamientos de Material Design 3 vía `react-native-paper`.

<br/>

---

## Roadmap

- [ ] Migrar la autenticación local a un backend real (API + JWT).
- [ ] Cifrado de contraseñas antes de persistir en almacenamiento.
- [ ] Lectura real de códigos QR/barras integrada al flujo de inventario.
- [ ] Sincronización en la nube del catálogo de productos.
- [ ] Notificaciones push para alertas de stock bajo.

<br/>

---

## Autores

<div align="center">

**Proyecto Productivo**

Desarrollado integrando navegación completa, autenticación local y uso de sensores del dispositivo (acelerómetro) para la captura asistida de evidencia fotográfica de inventario.

<br/>

<img src="./assets/image.png" alt="StockVelia" width="48" height="48" />

**StockVelia** © 2026

</div>

* **Ivonne Dayana Sanchez Contreras**
* **Jaider Andrés González Ovalle**
* **Alan Felipe Caro Olaya**
* **Jonathan Andres Jimenez Aguilera**

**Ficha:** 3311976