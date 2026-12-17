# Plan 7 Baby Steps: app instalable con sincronización en Google Drive

La configuración se hace **una sola vez** (unos 20–30 minutos en total).

---

## 1. Guarda tus datos actuales
En la versión que usas hoy (el archivo `index.html` en tu computadora):
**⚙️ Perfil → ⬇ Exportar respaldo (JSON)**. Guarda ese archivo; lo vas a importar en el paso 6.

## 2. Publica la app en GitHub Pages (gratis)
1. Crea una cuenta en **github.com** si no tienes una.
2. Botón **+ → New repository**. Nombre: `babysteps`, visibilidad: **Public**, y **Create repository**.
3. En el repositorio vacío: **uploading an existing file**. Arrastra **todo el contenido** de esta carpeta (`index.html`, `config.js`, `manifest.json`, `sw.js` y la carpeta `assets`), no la carpeta contenedora. Luego **Commit changes**.
4. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, luego la rama **main** y la carpeta **/ (root)**, y **Save**.
5. Espera 1–2 minutos. Tu app quedará en: `https://TU-USUARIO.github.io/babysteps/`

> El repositorio público solo contiene el **código**. Tus datos financieros nunca se suben a GitHub.

## 3. Crea tu ID de cliente de Google
1. Entra a **console.cloud.google.com** con tu Gmail y crea un proyecto (ej. "Baby Steps").
2. Menú ☰ → **APIs y servicios → Biblioteca** → busca **Google Drive API** → **Habilitar**.
3. Menú ☰ → **Google Auth Platform** (o "Pantalla de consentimiento de OAuth") → **Comenzar**. Pon el nombre "Baby Steps" y tu correo, elige el público **Externo** y crea.
4. En **Público** (Audience) → **Usuarios de prueba → Agregar usuarios** → tu Gmail.
5. En **Clientes** → **Crear cliente**. Tipo: **Aplicación web**. En **Orígenes de JavaScript autorizados** agrega:
   `https://TU-USUARIO.github.io`  ← sin `/babysteps` y sin barra al final.
   Luego **Crear**.
6. Copia el **ID de cliente** (termina en `.apps.googleusercontent.com`).

## 4. Pega el ID en config.js
En GitHub abre `config.js` → ícono del lápiz ✏️ → pega el ID entre las comillas:
```js
googleClientId: '123456-abc.apps.googleusercontent.com'
```
→ **Commit changes**. Así queda configurado para todos tus dispositivos.

## 5. En la computadora
1. Abre `https://TU-USUARIO.github.io/babysteps/`
2. **⚙️ Perfil → ⬆ Importar respaldo** → elige el archivo del paso 1.
3. **⚙️ Perfil → Conectar con Google Drive** → elige tu cuenta. Google mostrará *"Google no verificó esta app"*: toca **Continuar** (es tu propia app) y **permite** el acceso.
4. (Opcional) En Chrome o Edge aparece **📲 Instalar** arriba, para tenerla como app de escritorio.

## 6. En el teléfono
1. Abre la misma dirección:
   - **Android (Chrome):** menú ⋮ → **Instalar app** (o "Agregar a pantalla de inicio").
   - **iPhone (Safari):** botón Compartir → **Agregar a inicio**.
2. Abre la app desde el ícono → **⚙️ Perfil → Conectar con Google Drive**. Tus datos se descargan solos.

---

## Cómo funciona la sincronización
- Cada cambio se sube a Drive a los pocos segundos. Al abrir la app o volver a ella, baja lo más reciente.
- Los datos van en una **carpeta oculta de la app** dentro de tu Drive: no aparecen entre tus documentos y ninguna otra app puede leerlos. Puedes ver o quitar el acceso en Google Drive → ⚙️ Configuración → **Administrar apps**.
- Por seguridad, Google pide confirmar la sesión aproximadamente cada hora de uso. Si ves arriba el botón ámbar **☁ Sincronizar**, tócalo (es un toque, sin contraseña).
- Sin internet la app sigue funcionando. Los cambios se suben cuando vuelvas a tener conexión.
- Si editaste en dos dispositivos sin sincronizar, la app te pregunta qué versión conservar. La otra queda como **copia descartada** descargable.
- **iPhone:** Safari puede borrar los datos locales de apps que no abres en semanas. Con Drive conectado basta con volver a conectar, y tus datos regresan.

## Actualizaciones
Cuando recibas una versión nueva, en GitHub sube y reemplaza `index.html` (y lo que cambie). La app toma la nueva versión al abrirse con internet. **No reemplaces `config.js`**, porque ahí está tu ID.
