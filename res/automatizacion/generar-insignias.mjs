import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Calcula la carpeta raíz del repositorio desde la ubicación del generador.
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rutaConfiguracion = path.join(path.dirname(fileURLToPath(import.meta.url)), 'configuracion-insignias.json');
const configuracion = JSON.parse(await readFile(rutaConfiguracion, 'utf8'));

// Relaciona cada idioma con su README y su código de traducción.
const documentos = [
  { codigo: 'es', archivo: 'README.md' },
  { codigo: 'en', archivo: 'README.en.md' },
  { codigo: 'jp', archivo: 'README.jp.md' },
  { codigo: 'zh', archivo: 'README.zh.md' },
];

// Escapa caracteres especiales para que las etiquetas sean texto HTML válido.
function escaparHtml(texto) {
  return texto.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// Construye una URL de Shields.io a partir del repositorio y la configuración.
function crearUrlInsignia(insignia, etiqueta) {
  const ruta = `https://img.shields.io/${insignia.ruta}/${configuracion.repositorio}${insignia.sufijo}`;
  const parametros = new URLSearchParams({ style: 'flat', label: etiqueta, ...insignia.parametros });
  return `${ruta}?${parametros.toString()}`;
}

// Genera la fila traducida y la inserta entre los marcadores de cada README.
for (const documento of documentos) {
  const rutaDocumento = path.join(raiz, documento.archivo);
  const contenido = await readFile(rutaDocumento, 'utf8');
  const salto = contenido.includes('\r\n') ? '\r\n' : '\n';
  const imagenes = configuracion.insignias.map((insignia) => {
    const etiqueta = insignia.etiquetas[documento.codigo];
    if (!etiqueta) throw new Error(`Falta la etiqueta ${documento.codigo} para ${insignia.ruta}`);
    const urlImagen = crearUrlInsignia(insignia, etiqueta);
    const urlDestino = `https://github.com/${configuracion.repositorio}/${insignia.destino}`;
    const textoAlternativo = escaparHtml(etiqueta);
    return `<a href="${urlDestino}"><img src="${urlImagen}" alt="${textoAlternativo}" title="${textoAlternativo}"></a>`;
  }).join('&nbsp;');
  const bloque = `<!-- insignias:inicio · node res/automatizacion/generar-insignias.mjs -->${salto}${imagenes}${salto}<!-- insignias:fin -->`;
  const actualizado = contenido.replace(/<!--[ ]*insignias:inicio[^\n]*-->[\s\S]*?<!--[ ]*insignias:fin[ ]*-->/, bloque);

  if (actualizado === contenido && !contenido.includes('<!-- insignias:inicio')) {
    throw new Error(`Faltan los marcadores de insignias en ${documento.archivo}`);
  }
  if (actualizado !== contenido) await writeFile(rutaDocumento, actualizado, 'utf8');
}

console.log('Insignias dinámicas generadas para los cuatro README.');
