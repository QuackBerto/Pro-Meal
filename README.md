# NutriPlan Pro (PWA + Google Apps Script + Gemini Vision)

## Estructura del proyecto
- `index.html`: Interfaz principal de la PWA.
- `css/styles.css`: Estilos modo oscuro, glassmorphism, animaciones y safe-area.
- `js/data.js`: Recetas, semáforo de alimentos, hábitos y lista del súper (edita aquí para agregar más contenido).
- `js/app.js`: Lógica de estado, sincronización con Google Sheets y compresión de cámara para el escáner IA.
- `manifest.json` y `sw.js`: Configuración PWA y caché offline.
- `backend/Code.gs`: Código para Google Apps Script (conexión con Google Sheets y API de Gemini).

## Instalación rápida
1. **Google Sheets + Apps Script:**
   - Crea una hoja de cálculo nueva en Google Sheets.
   - Ve a **Extensiones → Apps Script** y pega el contenido de `backend/Code.gs`.
   - En **Configuración del proyecto (⚙️) → Propiedades de la secuencia de comandos**, agrega:
     - Propiedad: `GEMINI_API_KEY`
     - Valor: Tu API Key de Google AI Studio.
   - Clic en **Implementar → Nueva implementación → Aplicación web** (Ejecutar como: *Yo*, Acceso: *Cualquier persona*). Copia la URL `/exec`.
2. **GitHub Pages:**
   - Sube todos los archivos (excepto `backend/`, aunque no estorba) a la raíz de tu repositorio.
   - Activa GitHub Pages en **Settings → Pages**.
   - Abre la app en tu teléfono, agrégala a la pantalla de inicio, toca el engrane (⚙️) y pega tu URL `/exec`.
