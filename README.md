# NutriPlan Pro v8 (Optimizado para iPhone 13 + Escala de Pantalla en Vivo)

## Correcciones clave en v8
1. **Pantalla completa real en iPhone (Safari y PWA instalada):**
   - Contenedor principal anclado a los 4 bordes (`position: fixed; inset: 0; width: 100%; height: 100%`) con `-webkit-text-size-adjust: 100%`.
   - Corrección de desbordamiento de inputs en iOS (`min-width: 0; max-width: 100%; width: 100%`), eliminando el problema donde los cuadros se cortaban o se veía con demasiado zoom.
   - Márgenes laterales ajustados al ancho real del iPhone 13 (390px) y *safe-areas* para Notch / Dynamic Island.
2. **4 niveles de escala y tamaño de letra con vista previa en vivo (`⚙️ Ajustes`):**
   - **Pequeña** (`12.5px`) · **iPhone** (`14px`, por defecto) · **Normal** (`15.5px`) · **Grande** (`17.5px`).
