# WebView APK automático con GitHub Actions

Copia la carpeta **`.github/`** completa en la raíz de cualquier repositorio web o de GitHub Pages. No necesitas ninguna otra carpeta ni instalar Android Studio en tu PC.

## Estructura incluida

- `.github/webview-config.json` — Configuración de tu app (modo online/offline, nombre, icono, URL o carpeta web).
- `.github/workflows/build-webview-apk.yml` — Workflow de GitHub Actions que compila y sube el `.apk`.
- `.github/webview-template/` — Proyecto Android WebView mínimo en Kotlin (usa `WebViewAssetLoader` para que el modo offline funcione incluso con módulos ES y `fetch`).

## Cómo usarlo

1. Copia la carpeta `.github/` a la raíz de tu repositorio.
2. Edita `.github/webview-config.json`:
   - **Modo en tiempo real (`online`)**:
     ```json
     {
       "mode": "online",
       "url": "https://tu-usuario.github.io/tu-repo/"
     }
     ```
     Si dejas `"url": ""`, el workflow detecta automáticamente la URL de GitHub Pages del repositorio.
   - **Modo offline (`offline`)**:
     ```json
     {
       "mode": "offline",
       "web_dir": ".",
       "entry_file": "index.html",
       "build_command": ""
     }
     ```
     Si tu web se compila con Vite/React/etc., pon por ejemplo `"web_dir": "dist"` y `"build_command": "npm ci && npm run build"`.
3. Sube los cambios a `main` o `master`, o ve a **Actions → Build WebView APK → Run workflow**.
   - Desde **Run workflow** también puedes sobrescribir temporalmente el `mode`, la `url`, el `web_dir`, el `app_name` y marcar `create_release`.
4. Descarga el `.apk` desde **Artifacts** (en la página de ejecución del workflow) o desde **Releases** si activaste `create_release`.

## Opciones de `.github/webview-config.json`

| Campo | Qué hace |
| :--- | :--- |
| `app_name` | Nombre visible de la app en Android. |
| `package_id` | Identificador único (ej. `com.tunombre.miapp`). |
| `version_name` / `version_code` | Versión visible y código entero de actualización. |
| `mode` | `"online"` (web en tiempo real) o `"offline"` (empaquetar la web en el APK). |
| `url` | URL para modo `online` (vacío = GitHub Pages automático). |
| `web_dir` | Carpeta con la web para modo `offline` (ej. `.`, `docs`, `dist`, `public`). |
| `entry_file` | Archivo HTML inicial en modo `offline` (normalmente `index.html`). |
| `build_command` | Comando opcional antes de empaquetar en modo `offline`. |
| `icon_path` | Ruta a un PNG cuadrado en tu repo (ej. `assets/icon.png`). Si se deja vacío, genera un icono limpio automático. |
| `theme_color` | Color hexadecimal para barra de estado y navegación. |
| `pull_to_refresh` | Activar deslizar para recargar (solo modo `online`). |
| `allow_external_links` | Abrir dominios externos en el navegador del teléfono. |
| `keep_screen_on` | Mantener la pantalla encendida mientras la app está abierta. |
| `create_release` | Publicar el APK en GitHub Releases además de Artifacts. |

## Firma de release propia (opcional)

Por defecto el APK se firma con la clave debug para que puedas instalarlo al instante. Si quieres actualizaciones firmadas con tu propia clave en Google Play o para no reinstalar, agrega estos **Repository Secrets**:

- `ANDROID_KEYSTORE_BASE64` (tu archivo `.keystore` convertido a base64)
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`
