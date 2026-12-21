import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Sparkles } from 'lucide-react'
import C from './data/contenido'
import {
  esModoPrueba,
  obtenerDiasDesbloqueados,
  obtenerFechaActual,
} from './utils/fechas'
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
import ReproductorMusica from './components/ReproductorMusica'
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
  const [diaModalAbierto, setDiaModalAbierto] = useState(null)

  // Reloj en vivo y simulador secreto (?modo=prueba)
  const modoPruebaActivo = esModoPrueba()
  const [indiceSimulado, setIndiceSimulado] = useState(() => (modoPruebaActivo ? 0 : null))
  const [ahoraReal, setAhoraReal] = useState(() => new Date())

  const reproductorRef = useRef(null)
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
    }
  }, [])

  const manejarAbrirSobre = () => {
    // Dispara audio.play() directamente dentro del onClick (compatible con iOS/Android)
    reproductorRef.current?.iniciarDesdeGesto()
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
    reproductorRef.current?.reiniciarAudio()
    reiniciarProgreso()
    setSobreAbierto(false)
    setVelasApagadas([])
    setCartaLeida(false)
    setDiasLeidos([])
    setDiaModalAbierto(null)
    setIndiceSimulado(0)
  }

  if (esEscritorio) {
    return <PantallaBloqueadaEscritorio />
  }

  const fechaActual = obtenerFechaActual(indiceSimulado, ahoraReal)
  const cartaCumpleDesbloqueada = velasApagadas.length >= TOTAL_VELAS
  const diasDesbloqueados = obtenerDiasDesbloqueados(fechaActual)
  const ultimoDiaDesbloqueado =
    diasDesbloqueados.length > 0
      ? diasDesbloqueados[diasDesbloqueados.length - 1].index
      : 0
  const indiceDiaActivo =
    diaModalAbierto !== null ? diaModalAbierto : ultimoDiaDesbloqueado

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

      {/* Botón único de Play/Pause en esquina inferior derecha + aviso temporal */}
      <ReproductorMusica
        ref={reproductorRef}
        indiceDiaActivo={indiceDiaActivo}
        fechaActual={fechaActual}
        sobreAbierto={sobreAbierto}
      />

      <AnimatePresence mode="wait">
        {!sobreAbierto ? (
          <SobreInicial key="sobre" onAbrir={manejarAbrirSobre} />
        ) : (
          <motion.main
            key="principal"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 px-5 pt-10 pb-20 space-y-7"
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

            {/* 4. Sobres diarios desbloqueados + tarjeta misteriosa */}
            <SeccionSorpresasDiarias
              fechaActual={fechaActual}
              diasLeidos={diasLeidos}
              onMarcarLeido={manejarMarcarDiaLeido}
              onCambioDiaAbierto={setDiaModalAbierto}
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
