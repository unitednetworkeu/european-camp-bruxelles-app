// Video della guida di Bruxelles, compressi per il telefono (720×1280, H.264) e pubblicati con l'app in public/video/.
// Versione definitiva con sottotitoli (14/12/2026): cartella "Hotspot Bruxelles" (…_HOTSPOTS_CAPTIONS.mov).
// Il suffisso -v2 forza i telefoni che avevano scaricato i video vecchi a prendere quelli nuovi.
const local = new Set([
  'bruxelles', 'grand-place', 'manneken-pis', 'murales', 'patatine', 'bruges', 'gand',
])

export function videoFile(id: string): { src: string; poster: string } | undefined {
  return local.has(id) ? { src: `/video/${id}-v2.mp4`, poster: `/video/${id}.jpg` } : undefined
}

export const VIDEO_MB = 86
