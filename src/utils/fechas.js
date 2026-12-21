import C from '../data/contenido'

/**
 * Definición interna de los días de la experiencia (22 de diciembre al 1 de enero).
 * Nunca se expone al usuario cuántos días faltan ni la lista de días futuros.
 */
export const DIAS_EXPERIENCIA = Array.from({ length: 11 }, (_, index) => {
  const esEnero = index === 10
  const fecha = esEnero
    ? new Date(C.anio + 1, 0, 1, 0, 0, 0, 0)
    : new Date(C.anio, 11, 22 + index, 0, 0, 0, 0)

  const clave = esEnero ? '01-01' : `12-${22 + index}`
  const etiquetaCorta = esEnero ? '1 Ene' : `${22 + index} Dic`
  const etiquetaLarga = esEnero ? '1 de enero' : `${22 + index} de diciembre`

  return {
    index,
    clave,
    fecha,
    etiquetaCorta,
    etiquetaLarga,
  }
})

/**
 * Detecta si se activó el simulador secreto con ?modo=prueba
 */
export function esModoPrueba() {
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('modo') === 'prueba'
}

/**
 * Genera una fecha simulada para un día elegido (0..10) manteniendo la hora actual
 * para que la cuenta regresiva hacia las 00:00 del día siguiente avance en vivo.
 */
export function obtenerFechaSimulada(diaIndex, ahoraReal = new Date()) {
  const dia = DIAS_EXPERIENCIA[diaIndex] || DIAS_EXPERIENCIA[0]
  return new Date(
    dia.fecha.getFullYear(),
    dia.fecha.getMonth(),
    dia.fecha.getDate(),
    ahoraReal.getHours(),
    ahoraReal.getMinutes(),
    ahoraReal.getSeconds(),
    ahoraReal.getMilliseconds()
  )
}

/**
 * Devuelve la fecha efectiva de la aplicación (simulada si está en modo prueba y se eligió un día).
 */
export function obtenerFechaActual(indiceSimulado, ahoraReal = new Date()) {
  if (esModoPrueba() && indiceSimulado !== null && indiceSimulado !== undefined) {
    return obtenerFechaSimulada(indiceSimulado, ahoraReal)
  }
  return ahoraReal
}

/**
 * Comprueba si un día específico (index 0..10) está desbloqueado para la fecha actual.
 */
export function estaDesbloqueadoDia(index, fechaActual = new Date()) {
  const item = DIAS_EXPERIENCIA[index]
  if (!item) return false
  return fechaActual.getTime() >= item.fecha.getTime()
}

/**
 * Devuelve únicamente los días ya desbloqueados hasta la fecha actual.
 * Nunca incluye días futuros.
 */
export function obtenerDiasDesbloqueados(fechaActual = new Date()) {
  return DIAS_EXPERIENCIA.filter((dia) => fechaActual.getTime() >= dia.fecha.getTime())
}

/**
 * Indica si ya se alcanzó el último día de la experiencia (1 de enero).
 * A partir de ese momento desaparece la tarjeta misteriosa de "Vuelve mañana".
 */
export function esUltimoDia(fechaActual = new Date()) {
  const ultimo = DIAS_EXPERIENCIA[DIAS_EXPERIENCIA.length - 1]
  return fechaActual.getTime() >= ultimo.fecha.getTime()
}

/**
 * Obtiene la fecha exacta de las 00:00 del próximo secreto a desbloquear.
 * Si aún estamos antes del 23 de diciembre, apunta al 23 de diciembre 00:00.
 * Si ya llegó el 1 de enero, devuelve null (la tarjeta misteriosa desaparece).
 */
export function obtenerProximoDesbloqueo(fechaActual = new Date()) {
  if (esUltimoDia(fechaActual)) return null

  const siguiente = DIAS_EXPERIENCIA.find(
    (dia) => dia.index >= 1 && dia.fecha.getTime() > fechaActual.getTime()
  )
  return siguiente ? siguiente.fecha : null
}

/**
 * Calcula días, horas, minutos y segundos restantes hasta la fecha objetivo.
 */
export function calcularFaltante(fechaObjetivo, fechaActual = new Date()) {
  if (!fechaObjetivo) {
    return { dias: 0, horas: 0, minutos: 0, segundos: 0, totalSegundos: 0 }
  }
  const totalSegundos = Math.max(
    0,
    Math.floor((fechaObjetivo.getTime() - fechaActual.getTime()) / 1000)
  )
  const dias = Math.floor(totalSegundos / 86400)
  const horas = Math.floor((totalSegundos % 86400) / 3600)
  const minutos = Math.floor((totalSegundos % 3600) / 60)
  const segundos = totalSegundos % 60

  return { dias, horas, minutos, segundos, totalSegundos }
}
