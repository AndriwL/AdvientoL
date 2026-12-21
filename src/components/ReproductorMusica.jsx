import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import C from '../data/contenido'
import { construirColaAudio } from '../utils/audioCola'
import { obtenerDiasDesbloqueados } from '../utils/fechas'
import { guardarPreferenciasAudio } from '../utils/storage'

const DURACION_AVISO_MS = 5500

/**
 * Controlador único de audio dependiente del día activo (sin lista ni nombres visibles).
 * - Botón flotante único Play/Pause en esquina inferior derecha.
 * - Aviso temporal al entrar o abrir el sobre; se oculta tras unos segundos o al pulsar.
 * - Encadena hacia atrás los días anteriores desbloqueados al finalizar cada pista.
 */
const ReproductorMusica = forwardRef(function ReproductorMusica(
  { indiceDiaActivo, fechaActual, sobreAbierto },
  ref
) {
  const [reproduciendo, setReproduciendo] = useState(false)
  const [mostrarAviso, setMostrarAviso] = useState(true)

  const audioRef = useRef(null)
  const colaRef = useRef([])
  const indiceColaRef = useRef(0)
  const actualUrlRef = useRef('')
  const reproduciendoRef = useRef(false)
  const quererReproducirRef = useRef(false)
  const urlsFallidasRef = useRef(new Set())
  const timerAvisoRef = useRef(null)
  const sobrePrevioRef = useRef(sobreAbierto)

  // Clave estable para evitar recalcular la cola en cada tick del reloj
  const desbloqueadosClave = obtenerDiasDesbloqueados(fechaActual)
    .map((d) => d.index)
    .join(',')

  const cola = useMemo(
    () => construirColaAudio(indiceDiaActivo, fechaActual),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [indiceDiaActivo, desbloqueadosClave]
  )

  const programarOcultarAviso = useCallback(() => {
    if (timerAvisoRef.current) clearTimeout(timerAvisoRef.current)
    setMostrarAviso(true)
    timerAvisoRef.current = setTimeout(() => {
      setMostrarAviso(false)
    }, DURACION_AVISO_MS)
  }, [])

  const ocultarAvisoAhora = useCallback(() => {
    if (timerAvisoRef.current) clearTimeout(timerAvisoRef.current)
    setMostrarAviso(false)
  }, [])

  const resolverUrlItem = useCallback((item) => {
    if (!item) return null
    if (item.url && !urlsFallidasRef.current.has(item.url)) {
      return item.url
    }
    if (item.fallbackUrl && !urlsFallidasRef.current.has(item.fallbackUrl)) {
      return item.fallbackUrl
    }
    return null
  }, [])

  const obtenerUrlValidaDesde = useCallback(
    (lista, inicio = 0) => {
      for (let i = inicio; i < lista.length; i++) {
        const url = resolverUrlItem(lista[i])
        if (url) {
          return { url, index: i }
        }
      }
      return { url: null, index: 0 }
    },
    [resolverUrlItem]
  )

  const reproducirEnElemento = useCallback(
    (url, idx) => {
      const audio = audioRef.current
      if (!audio || !url) {
        setReproduciendo(false)
        reproduciendoRef.current = false
        return
      }

      if (actualUrlRef.current !== url) {
        actualUrlRef.current = url
        audio.src = url
        audio.load()
      }
      indiceColaRef.current = idx

      try {
        const promesa = audio.play()
        if (promesa && typeof promesa.then === 'function') {
          promesa
            .then(() => {
              reproduciendoRef.current = true
              setReproduciendo(true)
              ocultarAvisoAhora()
            })
            .catch(() => {
              reproduciendoRef.current = false
              setReproduciendo(false)
              // Respeta bloqueo de autoplay y conserva el aviso hasta que expire o se pulse
            })
        } else {
          reproduciendoRef.current = true
          setReproduciendo(true)
          ocultarAvisoAhora()
        }
      } catch {
        reproduciendoRef.current = false
        setReproduciendo(false)
      }
    },
    [ocultarAvisoAhora]
  )

  // Inicializa la instancia única de Audio y listeners
  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'auto'
    audioRef.current = audio

    const alTerminar = () => {
      const lista = colaRef.current
      if (!lista.length) return

      const siguienteInicio = (indiceColaRef.current + 1) % lista.length
      let candidato = obtenerUrlValidaDesde(lista, siguienteInicio)
      if (!candidato.url && siguienteInicio > 0) {
        candidato = obtenerUrlValidaDesde(lista, 0)
      }

      if (!candidato.url) {
        reproduciendoRef.current = false
        setReproduciendo(false)
        return
      }

      if (candidato.url === actualUrlRef.current) {
        audio.currentTime = 0
        reproducirEnElemento(candidato.url, candidato.index)
        return
      }

      reproducirEnElemento(candidato.url, candidato.index)
    }

    const alError = () => {
      const urlFallida = actualUrlRef.current
      if (urlFallida) {
        urlsFallidasRef.current.add(urlFallida)
      }

      const lista = colaRef.current
      const itemActual = lista[indiceColaRef.current]
      const urlFallbackMismoDia = resolverUrlItem(itemActual)

      let siguiente = urlFallbackMismoDia
        ? { url: urlFallbackMismoDia, index: indiceColaRef.current }
        : obtenerUrlValidaDesde(lista, indiceColaRef.current + 1)

      if (!siguiente.url || siguiente.url === urlFallida) {
        reproduciendoRef.current = false
        setReproduciendo(false)
        return
      }

      actualUrlRef.current = siguiente.url
      indiceColaRef.current = siguiente.index
      audio.src = siguiente.url
      audio.load()

      if (quererReproducirRef.current) {
        reproducirEnElemento(siguiente.url, siguiente.index)
      }
    }

    audio.addEventListener('ended', alTerminar)
    audio.addEventListener('error', alError)

    // Muestra aviso temporal al entrar
    programarOcultarAviso()

    return () => {
      if (timerAvisoRef.current) clearTimeout(timerAvisoRef.current)
      audio.removeEventListener('ended', alTerminar)
      audio.removeEventListener('error', alError)
      audio.pause()
      audioRef.current = null
    }
  }, [obtenerUrlValidaDesde, programarOcultarAviso, reproducirEnElemento, resolverUrlItem])

  // Sincroniza cambios de día activo / modal abierto
  useEffect(() => {
    colaRef.current = cola
    const { url, index } = obtenerUrlValidaDesde(cola, 0)
    if (!url || !audioRef.current) return

    if (actualUrlRef.current === url) {
      indiceColaRef.current = index
      return
    }

    actualUrlRef.current = url
    indiceColaRef.current = index
    audioRef.current.src = url
    audioRef.current.load()

    if (reproduciendoRef.current && quererReproducirRef.current) {
      reproducirEnElemento(url, index)
    }
  }, [cola, obtenerUrlValidaDesde, reproducirEnElemento])

  // Si abre el sobre y el audio sigue pausado, muestra nuevamente el aviso breve
  useEffect(() => {
    if (!sobrePrevioRef.current && sobreAbierto && !reproduciendoRef.current) {
      programarOcultarAviso()
    }
    sobrePrevioRef.current = sobreAbierto
  }, [sobreAbierto, programarOcultarAviso])

  useImperativeHandle(
    ref,
    () => ({
      iniciarDesdeGesto() {
        quererReproducirRef.current = true
        guardarPreferenciasAudio({ pausadoManual: false })

        const lista = colaRef.current.length ? colaRef.current : cola
        const { url, index } = obtenerUrlValidaDesde(lista, 0)
        if (!url) {
          programarOcultarAviso()
          return
        }
        reproducirEnElemento(url, index)
      },
      reiniciarAudio() {
        quererReproducirRef.current = false
        reproduciendoRef.current = false
        setReproduciendo(false)
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.currentTime = 0
        }
        programarOcultarAviso()
      },
    }),
    [cola, obtenerUrlValidaDesde, programarOcultarAviso, reproducirEnElemento]
  )

  const alternarReproduccion = () => {
    const audio = audioRef.current
    if (!audio) return

    if (reproduciendoRef.current && !audio.paused) {
      quererReproducirRef.current = false
      reproduciendoRef.current = false
      audio.pause()
      setReproduciendo(false)
      guardarPreferenciasAudio({ pausadoManual: true })
      ocultarAvisoAhora()
      return
    }

    quererReproducirRef.current = true
    guardarPreferenciasAudio({ pausadoManual: false })
    ocultarAvisoAhora()

    const { url, index } = obtenerUrlValidaDesde(colaRef.current, indiceColaRef.current)
    const objetivo = url || obtenerUrlValidaDesde(colaRef.current, 0).url
    if (!objetivo) return

    reproducirEnElemento(objetivo, index)
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-2.5">
      <AnimatePresence>
        {mostrarAviso && !reproduciendo && (
          <motion.button
            type="button"
            onClick={alternarReproduccion}
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="rounded-full bg-medianoche/85 backdrop-blur-md border border-champan/40 px-3.5 py-2 text-[11px] tracking-wide text-champanClaro shadow-[0_8px_24px_rgba(0,0,0,0.5)] whitespace-nowrap"
          >
            {C.avisoMusica}
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={alternarReproduccion}
        whileTap={{ scale: 0.93 }}
        aria-label={reproduciendo ? 'Pausar música' : 'Activar música'}
        className="w-11 h-11 rounded-full bg-medianoche/80 backdrop-blur-md border border-champan/45 flex items-center justify-center text-champanClaro shadow-[0_8px_26px_rgba(0,0,0,0.55)] hover:border-champan/70 transition"
      >
        {reproduciendo ? (
          <Pause className="w-4 h-4" strokeWidth={1.8} />
        ) : (
          <Play className="w-4 h-4 translate-x-[1px]" strokeWidth={1.8} />
        )}
      </motion.button>
    </div>
  )
})

export default ReproductorMusica
