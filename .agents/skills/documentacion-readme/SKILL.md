---
name: documentacion-readme
description: >
  Mantiene los README de README-Template y su coherencia entre español,
  inglés, japonés y chino. Úsala al editar estructura, contenido, enlaces,
  navegación o traducciones de los documentos principales.
---

# Documentación de los README

## Objetivo

Actualizar los README preservando la identidad visual y el carácter personal de la plantilla, con contenido equivalente y natural en los cuatro idiomas.

## Documentos

| Archivo | Idioma |
|---|---|
| `README.md` | Español |
| `README.en.md` | Inglés |
| `README.jp.md` | Japonés |
| `README.zh.md` | Chino simplificado |

## Procedimiento

1. Lee los cuatro archivos y localiza las secciones correspondientes antes de editar.
2. Identifica si el cambio debe propagarse a todos los idiomas o solo a uno.
3. Mantén equivalentes la estructura, la navegación y los enlaces entre idiomas.
4. Traduce el texto visible con naturalidad, respetando la intención original.
5. Comprueba que anclas, enlaces relativos, imágenes y textos alternativos son correctos.
6. Conserva el estilo existente de HTML/Markdown que permite presentar el encabezado en GitHub.
7. Ejecuta `node res/automatizacion/validar-readme.mjs` cuando el cambio afecte referencias o bloques generados.

## Criterios

- Español es el idioma base y referencia editorial.
- No dejes secciones nuevas sin reflejo en los otros idiomas cuando sean parte de la plantilla común.
- No traduzcas nombres de archivos, comandos, marcas o identificadores de herramientas.
- Respeta las imágenes localizadas y sus textos alternativos.
- Evita alterar el contenido de muestra del proyecto más allá de lo necesario.
