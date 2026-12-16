---
name: recursos-y-automatizacion
description: >
  Mantiene los recursos de /res, los SVG, insignias, generadores y validación
  automática de README-Template. Úsala al cambiar imágenes, configuración,
  scripts o flujos de GitHub Actions relacionados con los README.
---

# Recursos y automatización del README

## Objetivo

Modificar recursos y generación automática sin dejar referencias rotas ni archivos generados desactualizados.

## Ubicaciones

- Recursos gráficos y de idiomas: `res/` y `res/idiomas/`.
- Generadores, configuración y validador: `res/automatizacion/`.
- Flujo de integración continua: `.github/workflows/validar-readme.yml`.

Comprueba siempre el árbol real y busca referencias antes de mover, renombrar o eliminar cualquier recurso.

## Procedimiento

1. Busca los usos del recurso en los cuatro README, scripts y flujos.
2. Mantén nombres nuevos en español y rutas relativas a la raíz del repositorio.
3. Si cambias el generador de idiomas o insignias, regenera los bloques/SVG afectados.
4. Comprueba que los marcadores de inicio y fin siguen presentes en los cuatro documentos.
5. Ejecuta `node res/automatizacion/validar-readme.mjs`.
6. Revisa el diff para confirmar que los SVG generados reflejan los cambios del generador.

## Criterios

- Mantén los scripts legibles y comentados en español.
- No edites a mano un bloque generado si el cambio debe hacerse en su generador.
- Conserva recursos originales y arte personal salvo petición explícita de reemplazo.
- No agregues dependencias, secretos ni credenciales al repositorio.
- Mantén las acciones de CI limitadas a validar y sincronizar los recursos del README.
