import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Gift, Heart, Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import { marcarCupon23Raspado, obtenerCupon23Raspado } from '../../utils/storage'

const COLORES_ORO = ['#e6c27a', '#f7df9c', '#fdf6ec', '#6e102c']

/**
 * 23 de Diciembre - Una promesa oculta
 * Tarjeta raspa y gana en lámina dorada sobre Canvas táctil para móvil.
 */
export default function Dia23() {
  const canvasRef = useRef(null)
  const ultimoPuntoRef = useRef(null)
  const raspandoRef = useRef(false)
  const [raspado, setRaspado] = useState(() => obtenerCupon23Raspado())

  useEffect(() => {
    if (raspado) return
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const ancho = 340
    const alto = 210
    canvas.width = ancho
    canvas.height = alto

    // Lámina dorada metálica
    const grad = ctx.createLinearGradient(0, 0, ancho, alto)
    grad.addColorStop(0, '#b38333')
    grad.addColorStop(0.28, '#f7df9c')
    grad.addColorStop(0.55, '#e6c27a')
    grad.addColorStop(0.8, '#f4d98e')
    grad.addColorStop(1, '#9d7028')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, ancho, alto)

    // Destellos diagonales sutiles
    ctx.save()
    ctx.strokeStyle = 'rgba(255, 251, 235, 0.22)'
    ctx.lineWidth = 1.2
    for (let x = -alto; x < ancho + alto; x += 22) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x + alto * 0.7, alto)
      ctx.stroke()
    }
    ctx.restore()

    // Marco interior fino en vino oscuro
    ctx.strokeStyle = 'rgba(38, 7, 17, 0.35)'
    ctx.lineWidth = 1.5
    ctx.strokeRect(12, 12, ancho - 24, alto - 24)

    // Texto de invitación sobre la lámina (con ajuste a dos líneas en móvil)
    ctx.fillStyle = '#260711'
    ctx.textAlign = 'center'
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif'
    ctx.fillText(C.dia23.etiquetaVale.toUpperCase(), ancho / 2, alto / 2 - 22)

    ctx.font = '500 13.5px "Plus Jakarta Sans", sans-serif'
    ctx.fillStyle = 'rgba(38, 7, 17, 0.88)'
    const palabras = C.dia23.instruccionRaspa.split(' ')
    const mitad = Math.ceil(palabras.length / 2)
    ctx.fillText(palabras.slice(0, mitad).join(' '), ancho / 2, alto / 2 + 4)
    ctx.fillText(palabras.slice(mitad).join(' '), ancho / 2, alto / 2 + 24)
  }, [raspado])

  const obtenerCoordenadas = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    }
  }

  const verificarProgreso = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let transparentes = 0
    let muestreados = 0

    // Muestreo rápido cada 24 píxeles para mantener 60fps en móvil
    for (let i = 3; i < data.length; i += 96) {
      muestreados++
      if (data[i] < 40) transparentes++
    }

    if (muestreados > 0 && transparentes / muestreados >= 0.52) {
      setRaspado(true)
      marcarCupon23Raspado()
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.55 },
        colors: COLORES_ORO,
        disableForReducedMotion: true,
      })
    }
  }

  const trazarBorrado = (punto) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 42

    const previo = ultimoPuntoRef.current || punto
    ctx.beginPath()
    ctx.moveTo(previo.x, previo.y)
    ctx.lineTo(punto.x, punto.y)
    ctx.stroke()

    ultimoPuntoRef.current = punto
    verificarProgreso()
  }

  const alPresionar = (e) => {
    if (raspado) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    raspandoRef.current = true
    const punto = obtenerCoordenadas(e)
    ultimoPuntoRef.current = punto
    trazarBorrado(punto)
  }

  const alMover = (e) => {
    if (raspado || !raspandoRef.current) return
    trazarBorrado(obtenerCoordenadas(e))
  }

  const alSoltar = () => {
    raspandoRef.current = false
    ultimoPuntoRef.current = null
  }

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia23.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia23.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[300px] mx-auto">
          {C.dia23.subtitulo}
        </p>
      </header>

      {/* Tarjeta Raspa y Gana */}
      <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-champan/55 via-champan/25 to-champan/45 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
        <div className="relative rounded-[23px] overflow-hidden bg-gradient-to-b from-[#1a0a14] via-[#120a13] to-[#0a0d16] min-h-[245px] flex flex-col items-center justify-center px-6 py-8 text-center">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/20" />

          <div className="w-10 h-10 rounded-full border border-champan/35 bg-champan/10 flex items-center justify-center mb-3">
            <Gift className="w-4 h-4 text-champanClaro" strokeWidth={1.6} />
          </div>

          <p className="text-[10px] uppercase tracking-[0.24em] text-champan/80 mb-1.5">
            {C.dia23.etiquetaVale}
          </p>
          <h3 className="font-display text-xl text-champanClaro font-medium leading-snug">
            {C.dia23.promesaTitulo}
          </h3>
          <p className="mt-2.5 text-sm text-marfil/85 leading-relaxed font-light">
            {C.dia23.promesaDetalle}
          </p>

          {/* Capa dorada raspable */}
          <AnimatePresence>
            {!raspado && (
              <motion.canvas
                ref={canvasRef}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.45 }}
                onPointerDown={alPresionar}
                onPointerMove={alMover}
                onPointerUp={alSoltar}
                onPointerCancel={alSoltar}
                style={{ touchAction: 'none' }}
                className="absolute inset-0 w-full h-full cursor-pointer"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nota de amor revelada al terminar de raspar */}
      <AnimatePresence>
        {raspado && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="tarjeta-cristal rounded-3xl px-6 py-6 text-center space-y-3"
          >
            <Heart className="w-4 h-4 text-champanClaro mx-auto" strokeWidth={1.6} />
            <p className="font-display italic text-base leading-relaxed text-marfil/90">
              “{C.dia23.notaAmor}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
