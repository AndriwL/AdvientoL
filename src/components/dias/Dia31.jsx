import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import { calcularFaltante } from '../../utils/fechas'

const PALETA_FUEGOS = ['#f7df9c', '#e6c27a', '#fdf6ec', '#f4b8c8', '#e89eb3']

function formatearDosDigitos(valor) {
  return String(valor).padStart(2, '0')
}

/**
 * 31 de Diciembre - Víspera de Año Nuevo
 * Cielo nocturno interactivo en Canvas con fuegos artificiales en oro, champán y rosa suave,
 * carta emotiva y cuenta regresiva hacia las 00:00 del 1 de enero.
 */
export default function Dia31({ fechaActual = new Date() }) {
  const canvasRef = useRef(null)
  const particulasRef = useRef([])

  const lanzarEstallido = (x, y) => {
    const colorPrincipal = PALETA_FUEGOS[Math.floor(Math.random() * PALETA_FUEGOS.length)]
    const colorSecundario = PALETA_FUEGOS[Math.floor(Math.random() * PALETA_FUEGOS.length)]

    // Corona exterior elegante
    const total = 46
    for (let i = 0; i < total; i++) {
      const angulo = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.14
      const velocidad = 1.6 + Math.random() * 2.5
      particulasRef.current.push({
        x,
        y,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        vida: 1,
        decaimiento: 0.011 + Math.random() * 0.008,
        radio: 1.3 + Math.random() * 1.4,
        color: i % 3 === 0 ? colorSecundario : colorPrincipal,
      })
    }

    // Centro luminoso delicado
    for (let i = 0; i < 16; i++) {
      const angulo = Math.random() * Math.PI * 2
      const velocidad = 0.5 + Math.random() * 1.2
      particulasRef.current.push({
        x,
        y,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        vida: 1,
        decaimiento: 0.018 + Math.random() * 0.008,
        radio: 1 + Math.random() * 0.9,
        color: '#fdf6ec',
      })
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId = 0

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.offsetWidth || 340
      const h = canvas.offsetHeight || 280
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    ajustar()
    window.addEventListener('resize', ajustar)

    const estrellasFondo = Array.from({ length: 34 }, () => ({
      x: Math.random() * (canvas.offsetWidth || 340),
      y: Math.random() * (canvas.offsetHeight || 280),
      r: 0.6 + Math.random() * 1.1,
      fase: Math.random() * Math.PI * 2,
    }))

    // Estallidos iniciales sutiles de bienvenida
    const t1 = setTimeout(() => {
      const w = canvas.offsetWidth || 340
      const h = canvas.offsetHeight || 280
      lanzarEstallido(w * 0.35, h * 0.38)
    }, 250)
    const t2 = setTimeout(() => {
      const w = canvas.offsetWidth || 340
      const h = canvas.offsetHeight || 280
      lanzarEstallido(w * 0.68, h * 0.32)
    }, 750)

    const loop = (tiempo) => {
      const w = canvas.offsetWidth || 340
      const h = canvas.offsetHeight || 280

      // Estela suave nocturna
      ctx.fillStyle = 'rgba(9, 13, 22, 0.24)'
      ctx.fillRect(0, 0, w, h)

      // Estrellas discretas en el cielo
      for (let i = 0; i < estrellasFondo.length; i++) {
        const s = estrellasFondo[i]
        const alpha = 0.2 + 0.35 * Math.sin(tiempo * 0.0018 + s.fase)
        ctx.fillStyle = `rgba(253, 246, 236, ${alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Actualizar y dibujar partículas
      const vivas = []
      for (let i = 0; i < particulasRef.current.length; i++) {
        const p = particulasRef.current[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.985
        p.vy = p.vy * 0.985 + 0.028
        p.vida -= p.decaimiento

        if (p.vida > 0.02) {
          vivas.push(p)
          ctx.save()
          ctx.globalAlpha = Math.max(0, p.vida)
          ctx.fillStyle = p.color
          ctx.shadowBlur = 10
          ctx.shadowColor = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }
      particulasRef.current = vivas

      animId = requestAnimationFrame(loop)
    }

    animId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(animId)
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('resize', ajustar)
    }
  }, [])

  const alTocarCielo = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    lanzarEstallido(x, y)
  }

  const medianocheAnioNuevo = new Date(C.anio + 1, 0, 1, 0, 0, 0, 0)
  const { dias, horas, minutos, segundos, totalSegundos } = calcularFaltante(
    medianocheAnioNuevo,
    fechaActual
  )

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia31.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia31.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[310px] mx-auto">
          {C.dia31.subtitulo}
        </p>
      </header>

      {/* Cielo nocturno interactivo en Canvas */}
      <div className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/45 via-champan/20 to-champan/35 shadow-[0_16px_45px_rgba(0,0,0,0.55)]">
        <div className="relative rounded-[23px] overflow-hidden bg-medianoche">
          <canvas
            ref={canvasRef}
            onPointerDown={alTocarCielo}
            style={{ touchAction: 'none' }}
            className="w-full h-72 block cursor-pointer"
          />
          <div className="pointer-events-none absolute bottom-3 inset-x-0 text-center">
            <span className="inline-block rounded-full bg-medianoche/65 backdrop-blur-sm border border-champan/25 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-champanClaro/85">
              {C.dia31.instruccionCielo}
            </span>
          </div>
        </div>
      </div>

      {/* Carta emotiva de fin de año */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/40 via-champan/15 to-champan/30"
      >
        <div className="relative rounded-[23px] bg-gradient-to-b from-[#170b14]/95 via-[#120b15]/95 to-[#0b0e18]/95 px-6 py-7 space-y-4">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

          <p className="relative font-script text-[2.05rem] leading-tight text-champanClaro">
            {C.dia31.saludo}
          </p>
          <div className="relative space-y-3.5 text-[15px] leading-[1.82] text-marfil/90 font-light">
            {C.dia31.parrafos.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Cuenta regresiva especial hacia las 00:00 del 1 de enero */}
      <div className="tarjeta-cristal rounded-3xl px-6 py-6 text-center space-y-3">
        <div className="mx-auto w-10 h-10 rounded-full border border-champan/35 bg-champan/10 flex items-center justify-center">
          <Clock className="w-4 h-4 text-champanClaro" strokeWidth={1.6} />
        </div>

        <p className="font-display italic text-base text-champanClaro/95 leading-relaxed max-w-[280px] mx-auto">
          {totalSegundos > 0 ? C.dia31.textoCuentaRegresiva : C.dia31.textoMedianoche}
        </p>

        {totalSegundos > 0 && (
          <div className="inline-flex items-baseline justify-center gap-2 font-display text-2xl text-marfil tabular-nums tracking-wider pt-1">
            {dias > 0 && (
              <>
                <span className="text-champanClaro">{dias}d</span>
                <span className="text-champan/45 text-lg">:</span>
              </>
            )}
            <span className="text-champanClaro">{formatearDosDigitos(horas)}h</span>
            <span className="text-champan/45 text-lg">:</span>
            <span className="text-champanClaro">{formatearDosDigitos(minutos)}m</span>
            <span className="text-champan/45 text-lg">:</span>
            <span className="text-champanClaro">{formatearDosDigitos(segundos)}s</span>
          </div>
        )}
      </div>
    </div>
  )
}
