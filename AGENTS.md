# Instrucciones para agentes — README-Template

Estas instrucciones se aplican a todo el repositorio. Léelas antes de investigar, modificar o generar archivos.

## 1. Identidad y alcance

README-Template es una plantilla visual y personalizable para presentar proyectos. El repositorio contiene cuatro README de muestra, recursos gráficos, generadores y una validación automática.

- Conserva la identidad visual y el tono cercanos del proyecto; no conviertas la plantilla en una página genérica.
- El directorio `res/` es la ubicación central para imágenes, SVG, configuración y automatización relacionados con los README.
- Mantén los nombres de archivos, scripts y comentarios nuevos en español siempre que no sean nombres exigidos por una herramienta.
- Los nombres estándar requeridos por herramientas (por ejemplo, `AGENTS.md`, `CLAUDE.md` y `SKILL.md`) conservan su forma oficial.

## 2. Fuente de verdad y estructura

Consulta el árbol del repositorio y el contenido actual antes de proponer rutas o reemplazos. Las referencias concretas pueden cambiar.

- `README.md`: versión principal en español.
- `README.en.md`, `README.jp.md`, `README.zh.md`: versiones en inglés, japonés y chino simplificado.
- `res/`: recursos usados por los README, incluidos `idiomas/` y `automatizacion/`.
- `res/automatizacion/configuracion-insignias.json`: configuración de las insignias generadas.
- `res/automatizacion/generar-barra-idiomas.mjs`: genera la navegación SVG de idiomas.
- `res/automatizacion/generar-insignias.mjs`: genera las insignias del encabezado.
- `res/automatizacion/validar-readme.mjs`: comprueba bloques y referencias locales.
- `.github/workflows/validar-readme.yml`: ejecuta la validación en GitHub Actions.

El README existente y sus recursos son la fuente de verdad para preservar la esencia del proyecto. No inventes contenido funcional del ejemplo Unity ni sustituyas sus imágenes originales sin que la tarea lo pida.

## 3. Idiomas y contenido

- Mantén sincronizadas las cuatro versiones cuando cambien estructura, secciones, enlaces de navegación, recursos comunes o instrucciones de la plantilla.
- Traduce el contenido visible de cada idioma de forma natural; no traduzcas identificadores, URLs ni nombres oficiales de productos.
- Conserva el orden de idiomas: español, inglés, japonés y chino simplificado.
- Comprueba que cada documento usa la ilustración localizada que le corresponde y que los textos alternativos describen la imagen en su idioma.
- No elimines `res/info.png` ni otros recursos preexistentes sin comprobar sus usos y sin que el cambio lo requiera.

## 4. Recursos y automatización

- Antes de modificar un recurso, busca todas sus referencias en los cuatro README y los scripts.
- Conserva los marcadores de bloques generados (`idiomas` e `insignias`); el bloque de insignias contiene dos elementos en una sola línea y la navegación usa `<pre align="center">`.
- Si modificas una plantilla de generación, regenera los SVG o bloques afectados y deja los archivos generados sincronizados.
- Mantén los textos, nombres y comentarios de los scripts en español; explica las secciones y decisiones no obvias con comentarios útiles.
- No añadas dependencias si Node.js y las herramientas existentes bastan.
- Evita rutas absolutas: las referencias locales deben funcionar desde la raíz del repositorio.
- El validador local se ejecuta con `node res/automatizacion/validar-readme.mjs`.

## 5. Forma de trabajo

Antes de editar:

1. Identifica los archivos y los idiomas afectados.
2. Lee las instrucciones específicas de la skill pertinente en `.agents/skills/`.
3. Comprueba las referencias actuales y los marcadores que mantienen los generadores.
4. Define el cambio mínimo que mantiene coherencia visual y traducciones.

Al terminar:

1. Revisa el diff completo y confirma que no se han perdido recursos ni secciones sin intención.
2. Ejecuta el validador cuando el cambio afecte a README, SVG, insignias, rutas o automatización.
3. Indica qué archivos cambiaste y qué comprobación ejecutaste. No afirmes que una comprobación pasó si no la ejecutaste.

## 6. Reglas de edición

- Conserva HTML, Markdown y estilos existentes cuando sean necesarios para la presentación en GitHub.
- Respeta las convenciones visuales de los archivos cercanos y usa nombres claros en español para los recursos nuevos.
- No reformatees o reescribas masivamente los README para resolver un cambio puntual.
- No cambies metadatos de insignias, configuración del proyecto ni enlaces externos por suposiciones.
- No publiques, hagas push ni abras una solicitud de cambios salvo que el usuario lo solicite.
