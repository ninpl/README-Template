import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Calcula la raíz del repositorio a partir de la ubicación de este script.
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const carpetaSvg = path.join(raiz, 'res', 'idiomas');

// Cada entrada relaciona el nombre visible, el archivo README y el prefijo
// español que se usará para nombrar los SVG generados.
const idiomas = [
  { codigo: 'es', nombre: 'Español', actual: 'Español (idioma actual)', archivo: 'README.md', prefijo: 'espanol' },
  { codigo: 'en', nombre: 'English', actual: 'English (current language)', archivo: 'README.en.md', prefijo: 'ingles' },
  { codigo: 'jp', nombre: '日本語', actual: '日本語（現在の言語）', archivo: 'README.jp.md', prefijo: 'japones' },
  { codigo: 'zh', nombre: '简体中文', actual: '简体中文（当前语言）', archivo: 'README.zh.md', prefijo: 'chino' },
];

const temas = ['claro', 'oscuro'];
const estados = ['activo', 'inactivo'];

// Escapa caracteres que podrían romper el texto XML de un SVG.
function escaparXml(texto) {
  return texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// Crea una insignia independiente para cada idioma, estado y tema visual.
function crearSvg(idioma, estado, tema) {
  const activo = estado === 'activo';
  const oscuro = tema === 'oscuro';
  const fondo = activo ? (oscuro ? '#f0f6fc' : '#24292f') : (oscuro ? '#161b22' : '#ffffff');
  const texto = activo ? (oscuro ? '#24292f' : '#ffffff') : (oscuro ? '#c9d1d9' : '#57606a');
  const borde = activo ? fondo : (oscuro ? '#30363d' : '#d0d7de');
  const descripcion = escaparXml(activo ? idioma.actual : idioma.nombre);
  const etiqueta = escaparXml(idioma.nombre);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="32" viewBox="0 0 112 32" role="img" aria-labelledby="titulo">\n` +
    `  <title id="titulo">${descripcion}</title>\n` +
    `  <rect x=".5" y=".5" width="111" height="31" rx="8" fill="${fondo}" stroke="${borde}"/>\n` +
    `  <text x="56" y="21" fill="${texto}" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="600" text-anchor="middle">${etiqueta}</text>\n` +
    `</svg>\n`;
}

// Genera los 16 SVG: cuatro idiomas por dos estados y dos temas.
await mkdir(carpetaSvg, { recursive: true });
for (const idioma of idiomas) {
  for (const estado of estados) {
    for (const tema of temas) {
      const nombre = `${idioma.prefijo}-${estado}-${tema}.svg`;
      await writeFile(path.join(carpetaSvg, nombre), crearSvg(idioma, estado, tema), 'utf8');
    }
  }
}

// Inserta en cada README los enlaces e imágenes que corresponden a su idioma.
for (const idiomaActual of idiomas) {
  const rutaReadme = path.join(raiz, idiomaActual.archivo);
  const contenido = await readFile(rutaReadme, 'utf8');
  const salto = contenido.includes('\r\n') ? '\r\n' : '\n';
  const enlaces = idiomas.map((idioma) => {
    const estado = idioma.codigo === idiomaActual.codigo ? 'activo' : 'inactivo';
    const destino = idioma.codigo === idiomaActual.codigo ? '#readme-template' : `./${idioma.archivo}`;
    const imagenOscura = `./res/idiomas/${idioma.prefijo}-${estado}-oscuro.svg`;
    const imagenClara = `./res/idiomas/${idioma.prefijo}-${estado}-claro.svg`;
    const nombre = escaparXml(idioma.nombre);
    return `  <a href="${destino}"><picture><source media="(prefers-color-scheme: dark)" srcset="${imagenOscura}"><img src="${imagenClara}" alt="${nombre}" height="32"></picture></a>`;
  }).join(salto);
  const bloque = `<!-- idiomas:inicio · node res/automatizacion/generar-barra-idiomas.mjs -->${salto}${enlaces}${salto}<!-- idiomas:fin -->`;
  const actualizado = contenido.replace(/<!--[ ]*idiomas:inicio[^\n]*-->[\s\S]*?<!--[ ]*idiomas:fin[ ]*-->/, bloque);

  if (actualizado === contenido && !contenido.includes('<!-- idiomas:inicio')) {
    throw new Error(`Faltan los marcadores de idiomas en ${idiomaActual.archivo}`);
  }
  if (actualizado !== contenido) await writeFile(rutaReadme, actualizado, 'utf8');
}

console.log(`Barra de idiomas generada: ${idiomas.map(({ codigo }) => codigo).join(', ')}.`);
