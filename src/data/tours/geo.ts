// Proiezione semplice lat/lon → coordinate della mappa schematica (larghezza utile 352 px, da x=14).
// Serve solo a mettere tappe e canali nella posizione giusta l'una rispetto all'altra.
export function makeGeo(box: { n: number; s: number; w: number; e: number }, h: number, pad = 18) {
  const k = Math.cos(((box.n + box.s) / 2) * (Math.PI / 180))
  const sx = (352 - 2 * pad) / ((box.e - box.w) * k)
  const sy = (h - 2 * pad) / (box.n - box.s)
  const sc = Math.min(sx, sy)
  const ox = 14 + (352 - (box.e - box.w) * k * sc) / 2
  const oy = (h - (box.n - box.s) * sc) / 2
  const xy = (lat: number, lon: number) => ({ x: +(ox + (lon - box.w) * k * sc).toFixed(1), y: +(oy + (box.n - lat) * sc).toFixed(1) })
  return {
    /** posizione del segnaposto (il cerchio viene disegnato 8 px più in basso) */
    pin: (lat: number, lon: number) => { const p = xy(lat, lon); return { x: p.x, y: +(p.y - 8).toFixed(1) } },
    xy,
    path: (pts: [number, number][]) => pts.map(([a, b], i) => { const p = xy(a, b); return `${i ? 'L' : 'M'}${p.x},${p.y}` }).join(' '),
  }
}
