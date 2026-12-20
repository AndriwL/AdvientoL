import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Pause, Play, Sparkles } from 'lucide-react'
import C from './data/contenido'
import { esModoPrueba, obtenerFechaActual } from './utils/fechas'
import {
  guardarVelasApagadas,
  marcarCartaCumpleLeida,
  marcarDiaLeido,
  marcarSobreAbierto,
  obtenerCartaCumpleLeida,
  obtenerDiasLeidos,
  obtenerSobreAbierto,
  obtenerVelasApagadas,
  reiniciarProgreso,
} from './utils/storage'
import AmbienteMagico from './components/AmbienteMagico'
import BarraModoPrueba from './components/BarraModoPrueba'
import CartaCumpleanos from './components/CartaCumpleanos'
import PantallaBloqueadaEscritorio from './components/PantallaBloqueadaEscritorio'
import PastelCumpleanos, { TOTAL_VELAS } from './components/PastelCumpleanos'
import SeccionSorpresasDiarias from './components/SeccionSorpresasDiarias'
import SobreInicial from './components/SobreInicial'
import TarjetaMisteriosa from './components/TarjetaMisteriosa'

const COLORES_CONFETI = ['#e6c27a', '#f7df9c', '#fdf6ec', '#6e102c']

function lanzarConfetiDorado(cantidad = 110) {
  confetti({
    particleCount: cantidad,
    spread: 85,
    startVelocity: 36,
    origin: { y: 0.58 },
    colors: COLORES_CONFETI,
    disableForReducedMotion: true,
  })
}

export default function App() {
  const [esEscritorio, setEsEscritorio] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 768 : false
  )
  const [sobreAbierto, setSobreAbierto] = useState(() => obtenerSobreAbierto())
  const [velasApagadas, setVelasApagadas] = useState(() => obtenerVelasApagadas())
  const [cartaLeida, setCartaLeida] = useState(() => obtenerCartaCumpleLeida())
  const [diasLeidos, setDiasLeidos] = useState(() => obtenerDiasLeidos())
  const [musicaActiva, setMusicaActiva] = useState(false)

  // Reloj en vivo y simulador secreto (?modo=prueba)
  const modoPruebaActivo = esModoPrueba()
  const [indiceSimulado, setIndiceSimulado] = useState(() => (modoPruebaActivo ? 0 : null))
  const [ahoraReal, setAhoraReal] = useState(() => new Date())

  const audioRef = useRef(null)
  const timeoutAperturaRef = useRef(null)

  useEffect(() => {
    const actualizarAncho = () => setEsEscritorio(window.innerWidth > 768)
    window.addEventListener('resize', actualizarAncho)
    return () => window.removeEventListener('resize', actualizarAncho)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setAhoraReal(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutAperturaRef.current) clearTimeout(timeoutAperturaRef.current)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const iniciarMusicaDesdeGesto = () => {
    try {
      if (!audioRef.current) {
        const audio = new Audio(C.musica)
        audio.loop = true
        audio.preload = 'auto'
        audioRef.current = audio
      }
      const promesa = audioRef.current.play()
      if (promesa && typeof promesa.then === 'function') {
        promesa
          .then(() => setMusicaActiva(true))
          .catch(() => setMusicaActiva(false))
      } else {
        setMusicaActiva(true)
      }
    } catch {
      setMusicaActiva(false)
    }
  }

  const alternarMusica = () => {
    if (!audioRef.current || audioRef.current.paused) {
      iniciarMusicaDesdeGesto()
      return
    }
    audioRef.current.pause()
    setMusicaActiva(false)
  }

  const manejarAbrirSobre = () => {
    // Dispara audio.play() directamente dentro del onClick (compatible con iOS/Android)
    iniciarMusicaDesdeGesto()
    lanzarConfetiDorado(130)

    timeoutAperturaRef.current = setTimeout(() => {
      marcarSobreAbierto()
      setSobreAbierto(true)
    }, 850)
  }

  const manejarApagarVela = (indiceVela) => {
    if (velasApagadas.includes(indiceVela)) return
    const nuevas = [...velasApagadas, indiceVela]
    setVelasApagadas(nuevas)
    guardarVelasApagadas(nuevas)

    if (nuevas.length === TOTAL_VELAS) {
      lanzarConfetiDorado(140)
    }
  }

  const manejarMarcarCartaLeida = () => {
    marcarCartaCumpleLeida()
    setCartaLeida(true)
  }

  const manejarMarcarDiaLeido = (diaIndex) => {
    const actualizados = marcarDiaLeido(diaIndex)
    setDiasLeidos(actualizados)
  }

  const manejarReiniciarPrueba = () => {
    if (timeoutAperturaRef.current) clearTimeout(timeoutAperturaRef.current)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setMusicaActiva(false)
    }
    reiniciarProgreso()
    setSobreAbierto(false)
    setVelasApagadas([])
    setCartaLeida(false)
    setDiasLeidos([])
    setIndiceSimulado(0)
  }

  if (esEscritorio) {
    return <PantallaBloqueadaEscritorio />
  }

  const fechaActual = obtenerFechaActual(indiceSimulado, ahoraReal)
  const cartaCumpleDesbloqueada = velasApagadas.length >= TOTAL_VELAS

  return (
    <div className="relative min-h-[100dvh] w-full max-w-[430px] mx-auto overflow-x-hidden">
      <AmbienteMagico />

      {modoPruebaActivo && (
        <BarraModoPrueba
          indiceSimulado={indiceSimulado}
          onSeleccionarDia={setIndiceSimulado}
          onReiniciar={manejarReiniciarPrueba}
        />
      )}

      {/* Botón flotante minimalista para pausar/reanudar la música */}
      {sobreAbierto && (
        <motion.button
          type="button"
          onClick={alternarMusica}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          aria-label={musicaActiva ? 'Pausar música' : 'Reproducir música'}
          className={`fixed right-4 z-50 w-10 h-10 rounded-full bg-medianoche/65 backdrop-blur-md border border-champan/40 flex items-center justify-center text-champanClaro shadow-[0_4px_20px_rgba(0,0,0,0.45)] active:scale-95 transition ${
            modoPruebaActivo ? 'top-[86px]' : 'top-4'
          }`}
        >
          {musicaActiva ? (
            <Pause className="w-4 h-4" strokeWidth={1.7} />
          ) : (
            <Play className="w-4 h-4 translate-x-[1px]" strokeWidth={1.7} />
          )}
        </motion.button>
      )}

      <AnimatePresence mode="wait">
        {!sobreAbierto ? (
          <SobreInicial key="sobre" onAbrir={manejarAbrirSobre} />
        ) : (
          <motion.main
            key="principal"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 px-5 pt-10 pb-14 space-y-7"
          >
            {/* 1. Encabezado romántico de feliz cumpleaños */}
            <header className="text-center pt-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="inline-flex items-center gap-2 rounded-full border border-champan/30 bg-white/[0.04] backdrop-blur-md px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-champanClaro"
              >
                <Sparkles className="w-3 h-3" strokeWidth={1.6} />
                <span>{C.cumple.fechaEtiqueta}</span>
                <span className="text-champan/45">·</span>
                <span className="font-display normal-case tracking-wider text-champanClaro">
                  {C.monograma}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="font-display text-[2.1rem] leading-[1.18] font-medium brillo-oro-texto mt-4"
              >
                {C.cumple.encabezado}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="mt-3 text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto"
              >
                {C.cumple.subtitulo}
              </motion.p>
            </header>

            {/* 2. Pastel interactivo en SVG */}
            <PastelCumpleanos
              velasApagadas={velasApagadas}
              onApagarVela={manejarApagarVela}
            />

            {/* 3. Carta principal de cumpleaños (se desbloquea al apagar todas las velas) */}
            <AnimatePresence>
              {cartaCumpleDesbloqueada && (
                <CartaCumpleanos
                  desbloqueada={cartaCumpleDesbloqueada}
                  yaLeida={cartaLeida}
                  onMarcarLeida={manejarMarcarCartaLeida}
                />
              )}
            </AnimatePresence>

            {/* 4. Espacio preparado para futuras fases (23 Dic - 1 Ene) + Tarjeta misteriosa */}
            <SeccionSorpresasDiarias
              fechaActual={fechaActual}
              diasLeidos={diasLeidos}
              onMarcarLeido={manejarMarcarDiaLeido}
            />

            <TarjetaMisteriosa fechaActual={fechaActual} />

            <footer className="pt-2 text-center">
              <div className="inline-flex items-center gap-2.5 text-champan/55">
                <span className="h-px w-7 bg-gradient-to-r from-transparent to-champan/40" />
                <span className="font-display text-xs tracking-[0.22em] text-champanClaro/75">
                  {C.monograma}
                </span>
                <span className="h-px w-7 bg-gradient-to-l from-transparent to-champan/40" />
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  )
}
