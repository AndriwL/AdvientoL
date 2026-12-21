import C from '../data/contenido'
import { DIAS_EXPERIENCIA, obtenerDiasDesbloqueados } from './fechas'

/**
 * Construye internamente la cola de reproducción según el día activo:
 * empieza en la pista del día activo y encadena hacia atrás los días anteriores
 * ya desbloqueados hasta el primer día ('12-22').
 * Si aún no está dentro del rango del calendario, inicia con '12-22'.
 * Nunca expone ni incluye días futuros bloqueados.
 */
export function construirColaAudio(indiceDiaActivo, fechaActual = new Date()) {
  const desbloqueados = obtenerDiasDesbloqueados(fechaActual).map((d) => d.index)
  const limiteSuperior =
    typeof indiceDiaActivo === 'number' && indiceDiaActivo >= 0
      ? indiceDiaActivo
      : desbloqueados.length > 0
        ? desbloqueados[desbloqueados.length - 1]
        : 0

  const disponibles = Array.from(new Set([0, ...desbloqueados]))
    .filter((idx) => idx >= 0 && idx <= limiteSuperior)
    .sort((a, b) => b - a)

  const cola = []
  const urlsVistas = new Set()

  for (const idx of disponibles) {
    const clave = DIAS_EXPERIENCIA[idx]?.clave
    if (!clave) continue
    const url = C.pistasPorDia?.[clave]
    if (!url || urlsVistas.has(url)) continue

    urlsVistas.add(url)
    cola.push({
      clave,
      url,
      fallbackUrl: C.fallbacksPorDia?.[clave] || null,
    })
  }

  return cola
}
