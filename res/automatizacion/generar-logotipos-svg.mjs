import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Calcula la raíz del proyecto y carga el PNG original, que conserva la ilustración.
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rutaImagen = path.join(raiz, 'res', 'logo.png');
const imagenCodificada = (await readFile(rutaImagen)).toString('base64');

// Envuelve la ilustración original en SVG para preservar sus transparencias y detalle.
// La variante oscura añade un halo tenue para separarla del fondo oscuro de GitHub.
function crearSvg(temaOscuro) {
  const filtro = temaOscuro
    ? `  <defs>\n    <filter id="halo" x="-12%" y="-12%" width="124%" height="124%">\n      <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="desenfoque"/>\n      <feFlood flood-color="#e8fff1" flood-opacity="0.24"/>\n      <feComposite in2="desenfoque" operator="in"/>\n      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>\n    </filter>\n  </defs>\n`
    : '';
  const efecto = temaOscuro ? ' filter="url(#halo)"' : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="550" height="500" viewBox="0 0 550 500" role="img" aria-labelledby="titulo">\n` +
    `  <title id="titulo">README-Template</title>\n` + filtro +
    `  <image width="550" height="500" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${imagenCodificada}"${efecto}/>\n` +
    `</svg>\n`;
}

// Escribe las dos variantes que selecciona el elemento picture de los README.
await writeFile(path.join(raiz, 'res', 'logo-claro.svg'), crearSvg(false), 'utf8');
await writeFile(path.join(raiz, 'res', 'logo-oscuro.svg'), crearSvg(true), 'utf8');

console.log('Logotipos SVG claro y oscuro generados desde res/logo.png.');
