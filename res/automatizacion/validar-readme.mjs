import { access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Calcula la raíz del proyecto y enumera los README que forman parte de la plantilla.
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const documentos = ['README.md', 'README.en.md', 'README.jp.md', 'README.zh.md'];
const errores = [];

// Comprueba que una ruta local del README apunta a un archivo del repositorio.
async function validarReferencia(documento, referencia) {
  const destino = path.resolve(raiz, referencia);
  const relativo = path.relative(raiz, destino);
  if (relativo.startsWith('..') || path.isAbsolute(relativo)) {
    errores.push(`${documento}: la ruta sale del repositorio: ${referencia}`);
    return;
  }
  try {
    await access(destino);
  } catch {
    errores.push(`${documento}: no existe el recurso local: ${referencia}`);
  }
}

// Revisa los marcadores y el número de enlaces que los generadores deben insertar.
function validarBloque(documento, contenido, nombre, cantidadEsperada) {
  const expresion = new RegExp(`<!--[ ]*${nombre}:inicio[^\\n]*-->([\\s\\S]*?)<!--[ ]*${nombre}:fin[ ]*-->`);
  const bloque = contenido.match(expresion);
  if (!bloque) {
    errores.push(`${documento}: faltan los marcadores del bloque ${nombre}`);
    return;
  }
  const cantidad = [...bloque[1].matchAll(/<a\s+href=/g)].length;
  if (cantidad !== cantidadEsperada) {
    errores.push(`${documento}: el bloque ${nombre} contiene ${cantidad} enlaces; se esperaban ${cantidadEsperada}`);
  }
  if (nombre === 'insignias' && (bloque[1].match(/<a\s+href=/g) ?? []).length > 0) {
    const lineasConInsignias = bloque[1].split(/\r?\n/).filter((linea) => /<a\s+href=/.test(linea)).length;
    if (lineasConInsignias !== 1) {
      errores.push(`${documento}: las insignias deben aparecer en una sola línea`);
    }
  }
}

for (const documento of documentos) {
  let contenido;
  try {
    contenido = await readFile(path.join(raiz, documento), 'utf8');
  } catch {
    errores.push(`No se encontró ${documento}`);
    continue;
  }

  validarBloque(documento, contenido, 'idiomas', 4);
  validarBloque(documento, contenido, 'insignias', 2);

  // Valida destinos de imágenes, hojas de idioma y enlaces relativos en HTML/Markdown.
  const referenciasHtml = [...contenido.matchAll(/(?:href|src|srcset)="(\.[^"]+)"/g)].map((coincidencia) => coincidencia[1]);
  const referenciasMarkdown = [...contenido.matchAll(/\]\((\.[^)]+)\)/g)].map((coincidencia) => coincidencia[1]);
  for (const referencia of [...referenciasHtml, ...referenciasMarkdown]) {
    await validarReferencia(documento, referencia);
  }
}

if (errores.length > 0) {
  console.error(errores.join('\n'));
  process.exitCode = 1;
} else {
  console.log('README validados: los cuatro idiomas, bloques generados y referencias locales están correctos.');
}
