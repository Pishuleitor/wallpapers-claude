// Aquí viven los fondos. Para agregar uno nuevo, añade otra entrada a FONDOS
// con un nombre y un dibujo SVG (solo vectores: nada de fotos incrustadas).

import { SCENE as TREN } from './escena-tren.js'

// Números "al azar" pero siempre iguales, para que los libros no cambien.
function azar(semilla: number) {
  let s = semilla
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}

const TONOS_LIBROS = ['#7a2e1f', '#8c4a22', '#5e3a1c', '#9b6b2f', '#3f2a1a', '#6e2a2a', '#4a3b23', '#a3532b', '#2f3b2a', '#7d5a36']

// Un mueble de estantes con libros, en la posición x dada.
function estante(x: number, ancho: number, semilla: number): string {
  const r = azar(semilla)
  const partes: string[] = []
  partes.push(`<rect x="${x}" y="120" width="${ancho}" height="800" fill="#2a170c"/>`)
  const repisas = 6
  const alto = 800 / repisas
  for (let i = 0; i < repisas; i++) {
    const base = 120 + (i + 1) * alto - 14
    let cx = x + 14
    while (cx < x + ancho - 30) {
      const w = 14 + Math.floor(r() * 18)
      const h = alto - 40 - Math.floor(r() * 34)
      const color = TONOS_LIBROS[Math.floor(r() * TONOS_LIBROS.length)]
      partes.push(`<rect x="${cx}" y="${base - h}" width="${w - 2}" height="${h}" fill="${color}"/>`)
      if (r() > 0.6) {
        partes.push(`<rect x="${cx}" y="${base - h + 12}" width="${w - 2}" height="4" fill="#d9a85b" opacity="0.55"/>`)
      }
      cx += w
    }
    partes.push(`<rect x="${x}" y="${base}" width="${ancho}" height="14" fill="#4a2a14"/>`)
  }
  partes.push(`<rect x="${x}" y="120" width="14" height="800" fill="#3b2110"/>`)
  partes.push(`<rect x="${x + ancho - 14}" y="120" width="14" height="800" fill="#3b2110"/>`)
  return partes.join('')
}

// Una lámpara con su halo de luz que "respira" muy despacio.
function lampara(x: number, y: number, clase: string): string {
  return `<circle class="${clase}" cx="${x}" cy="${y}" r="260" fill="url(#halo)"/>` +
    `<path d="M${x - 26} ${y - 10}L${x + 26} ${y - 10}L${x + 16} ${y - 40}L${x - 16} ${y - 40}Z" fill="#c9893a"/>` +
    `<circle cx="${x}" cy="${y - 4}" r="9" fill="#ffd89a"/>`
}

function biblioteca(): string {
  const muebles =
    estante(0, 300, 11) + estante(300, 280, 23) +
    estante(1020, 280, 37) + estante(1300, 300, 41)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.luz1 { animation: respira 9s ease-in-out infinite; }
.luz2 { animation: respira 11s ease-in-out infinite; animation-delay: -4s; }
@keyframes respira { 0%, 100% { opacity: 0.85; } 50% { opacity: 1; } }
</style>
<defs>
<linearGradient id="pared" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#3a1f0f"/><stop offset="1" stop-color="#1c0f07"/>
</linearGradient>
<radialGradient id="halo">
<stop offset="0" stop-color="#ffb35c" stop-opacity="0.55"/>
<stop offset="0.5" stop-color="#e07b2a" stop-opacity="0.18"/>
<stop offset="1" stop-color="#e07b2a" stop-opacity="0"/>
</radialGradient>
<linearGradient id="centro" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#0d0704" stop-opacity="0"/>
<stop offset="0.3" stop-color="#0d0704" stop-opacity="0.82"/>
<stop offset="0.7" stop-color="#0d0704" stop-opacity="0.82"/>
<stop offset="1" stop-color="#0d0704" stop-opacity="0"/>
</linearGradient>
<linearGradient id="piso" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#4a2814"/><stop offset="1" stop-color="#22120a"/>
</linearGradient>
</defs>
<rect width="1600" height="1000" fill="url(#pared)"/>
${estante(600, 400, 53)}
${muebles}
<rect y="920" width="1600" height="80" fill="url(#piso)"/>
${lampara(300, 110, 'luz1')}
${lampara(1300, 110, 'luz2')}
<!-- franja oscura al centro, donde va el texto -->
<rect x="420" width="760" height="1000" fill="url(#centro)"/>
</svg>`
}

// Se dibujan una sola vez al cargar, para que sea liviano.
export const FONDOS: Record<string, { descripcion: string; svg: string }> = {
  biblioteca: { descripcion: 'Biblioteca cálida con lámparas', svg: biblioteca() },
  // "Night Train" de ClaudeFolio (licencia MIT, ver escena-tren.js).
  tren: {
    descripcion: 'Vagón de tren de noche mirando pasar la ciudad bajo la lluvia, con té sobre la repisa',
    svg: TREN,
  },
}

export const FONDO_INICIAL = 'biblioteca'
