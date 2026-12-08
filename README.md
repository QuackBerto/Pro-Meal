# NutriPlan Pro v4 (Multi-Usuario con PIN + Contador de Calorías IA)

## Qué incluye esta versión
- **URL `/exec` ya integrada** por defecto en `js/data.js`: `https://script.google.com/macros/s/AKfycbzaNefAA9szElDITz1Im4eS6RmlrbGv9sbC6gm3_flGa9aG_yYLmSJGJs3BJFbgKX9QOg/exec`
- **2 Perfiles Independientes con PIN:**
  - Usuario 1 (PIN inicial `1234`, meta 2,100 kcal)
  - Usuario 2 (PIN inicial `5678`, meta 1,800 kcal)
  - Al entrar, cada persona puede cambiar su **nombre, PIN de 4 dígitos, meta de calorías, agua y peso** desde el engrane (⚙️).
- **Diario de Comidas y Contador de Calorías (Pestaña Hoy):**
  - Escribe lo que comiste y presiona **`✨ IA`** para que Gemini estime automáticamente las calorías y gramos de proteína, o regístralo manual.
  - También puedes tocar **`+ Comí`** en cualquier receta del recetario para sumarla al instante.
  - Barra visual que te avisa cuántas calorías te quedan (verde / amarillo / rojo si te pasas).

## Importante al actualizar Google Apps Script
1. Copia el nuevo `backend/Code.gs` en tu proyecto de Apps Script.
2. Ve a **Implementar → Administrar implementaciones → Editar (lápiz) → Nueva versión** para que tu enlace `/exec` actualice a la versión multi-usuario.
