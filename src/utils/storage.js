const STORAGE_KEY = 'adviento_lujo_v1'

const ESTADO_INICIAL = {
  sobreAbierto: false,
  velasApagadas: [],
  cartaCumpleLeida: false,
  diasLeidos: [],
  cupon23Raspado: false,
  esferas24Encendidas: [],
  carta25Abierta: false,
  motivo26Actual: null,
  latidos27Revelados: 1,
  promesas29Volteadas: [],
  audioPreferencias: {
    pausadoManual: false,
  },
}

function leerTodo() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...ESTADO_INICIAL }
    return { ...ESTADO_INICIAL, ...JSON.parse(raw) }
  } catch {
    return { ...ESTADO_INICIAL }
  }
}

function guardarTodo(nuevoEstado) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevoEstado))
  } catch {
    // Silencioso si localStorage está restringido
  }
}

export function leerEstado() {
  return leerTodo()
}

export function guardarCampo(clave, valor) {
  const actual = leerTodo()
  const actualizado = { ...actual, [clave]: valor }
  guardarTodo(actualizado)
  return actualizado
}

export function obtenerSobreAbierto() {
  return Boolean(leerTodo().sobreAbierto)
}

export function marcarSobreAbierto() {
  return guardarCampo('sobreAbierto', true)
}

export function obtenerVelasApagadas() {
  const val = leerTodo().velasApagadas
  return Array.isArray(val) ? val : []
}

export function guardarVelasApagadas(indices) {
  return guardarCampo('velasApagadas', indices)
}

export function obtenerCartaCumpleLeida() {
  return Boolean(leerTodo().cartaCumpleLeida)
}

export function marcarCartaCumpleLeida() {
  return guardarCampo('cartaCumpleLeida', true)
}

export function obtenerDiasLeidos() {
  const val = leerTodo().diasLeidos
  return Array.isArray(val) ? val : []
}

export function marcarDiaLeido(diaIndex) {
  const actuales = obtenerDiasLeidos()
  if (actuales.includes(diaIndex)) return actuales
  const nuevos = [...actuales, diaIndex]
  guardarCampo('diasLeidos', nuevos)
  return nuevos
}

export function obtenerCupon23Raspado() {
  return Boolean(leerTodo().cupon23Raspado)
}

export function marcarCupon23Raspado() {
  return guardarCampo('cupon23Raspado', true)
}

export function obtenerEsferas24Encendidas() {
  const val = leerTodo().esferas24Encendidas
  return Array.isArray(val) ? val : []
}

export function guardarEsferas24Encendidas(indices) {
  return guardarCampo('esferas24Encendidas', indices)
}

export function obtenerCarta25Abierta() {
  return Boolean(leerTodo().carta25Abierta)
}

export function marcarCarta25Abierta() {
  return guardarCampo('carta25Abierta', true)
}

export function obtenerMotivo26Actual() {
  const val = leerTodo().motivo26Actual
  return typeof val === 'number' && Number.isInteger(val) ? val : null
}

export function guardarMotivo26Actual(indice) {
  return guardarCampo('motivo26Actual', indice)
}

export function obtenerLatidos27Revelados() {
  const n = Number(leerTodo().latidos27Revelados)
  return Number.isFinite(n) && n >= 1 ? n : 1
}

export function guardarLatidos27Revelados(cantidad) {
  return guardarCampo('latidos27Revelados', cantidad)
}

export function obtenerPromesas29Volteadas() {
  const val = leerTodo().promesas29Volteadas
  return Array.isArray(val) ? val : []
}

export function guardarPromesas29Volteadas(indices) {
  return guardarCampo('promesas29Volteadas', indices)
}

export function obtenerPreferenciasAudio() {
  const prefs = leerTodo().audioPreferencias
  return {
    pausadoManual: Boolean(prefs?.pausadoManual),
  }
}

export function guardarPreferenciasAudio(parcial) {
  const actual = obtenerPreferenciasAudio()
  return guardarCampo('audioPreferencias', { ...actual, ...parcial })
}

export function reiniciarProgreso() {
  guardarTodo({ ...ESTADO_INICIAL })
}
