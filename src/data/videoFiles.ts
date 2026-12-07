// Video della guida di Bruxelles, compressi per il telefono (720×1280, H.264) e pubblicati con l'app in public/video/.
// Originali: forniti da United Network.
const local = new Set<string>([])

export function videoFile(id: string): { src: string; poster: string } | undefined {
  return local.has(id) ? { src: `/video/${id}.mp4`, poster: `/video/${id}.jpg` } : undefined
}

export const VIDEO_MB = 0
