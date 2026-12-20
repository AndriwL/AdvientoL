import { useEffect, useRef } from 'react'

/**
 * Fondo atmosférico navideño de lujo:
 * Combina halos radiales suaves, copos de nieve sutiles y polvo dorado
 * flotando lentamente en 3 planos de profundidad.
 */
export default function AmbienteMagico() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId = 0

    const ajustarTamano = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    ajustarTamano()
    window.addEventListener('resize', ajustarTamano)

    // 3 planos de profundidad: fondo (0), medio (1), primer plano (2)
    const crearParticula = (yInicialAleatoria = true) => {
      const capa = Math.random() < 0.45 ? 0 : Math.random() < 0.78 ? 1 : 2
      const esDorada = Math.random() < 0.42
      const escala = capa === 0 ? 0.55 : capa === 1 ? 0.9 : 1.35
      const w = window.innerWidth
      const h = window.innerHeight

      return {
        x: Math.random() * w,
        y: yInicialAleatoria ? Math.random() * h : -12,
        radio: (esDorada ? 0.7 + Math.random() * 1.1 : 0.9 + Math.random() * 1.4) * escala,
        velocidadY: (esDorada ? 0.14 + Math.random() * 0.22 : 0.24 + Math.random() * 0.36) * escala,
        amplitudX: (0.2 + Math.random() * 0.45) * escala,
        frecuencia: 0.008 + Math.random() * 0.012,
        fase: Math.random() * Math.PI * 2,
        esDorada,
        capa,
        opacidadBase:
          capa === 0 ? 0.16 + Math.random() * 0.18 : capa === 1 ? 0.28 + Math.random() * 0.25 : 0.42 + Math.random() * 0.3,
        pulsoVel: 0.0012 + Math.random() * 0.002,
      }
    }

    const cantidad = window.innerWidth > 768 ? 72 : 56
    const particulas = Array.from({ length: cantidad }, () => crearParticula(true))

    const dibujar = (tiempo) => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i]
        p.y += p.velocidadY
        p.x += Math.sin(p.y * p.frecuencia + p.fase) * p.amplitudX * 0.35

        if (p.y > h + 14) {
          p.y = -10
          p.x = Math.random() * w
        }
        if (p.x > w + 12) p.x = -12
        if (p.x < -12) p.x = w + 12

        const destello = p.esDorada
          ? 0.55 + 0.45 * Math.sin(tiempo * p.pulsoVel + p.fase)
          : 0.8 + 0.2 * Math.sin(tiempo * p.pulsoVel * 0.6 + p.fase)

        const alpha = p.opacidadBase * destello

        if (p.esDorada) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radio * 3.4)
          grad.addColorStop(0, `rgba(247, 223, 156, ${alpha})`)
          grad.addColorStop(0.45, `rgba(230, 194, 122, ${alpha * 0.55})`)
          grad.addColorStop(1, 'rgba(230, 194, 122, 0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radio * 3.4, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(253, 246, 236, ${alpha})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2)
          ctx.fill()

          if (p.capa === 2 && p.radio > 1.7) {
            ctx.fillStyle = `rgba(253, 246, 236, ${alpha * 0.22})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.radio * 2.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      animationId = requestAnimationFrame(dibujar)
    }

    animationId = requestAnimationFrame(dibujar)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', ajustarTamano)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Resplandor nocturno superior en oro champán */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[360px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(230,194,122,0.22) 0%, rgba(9,13,22,0) 70%)',
        }}
      />
      {/* Resplandor vino profundo inferior */}
      <div
        className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[540px] h-[400px] rounded-full opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(110,16,44,0.45) 0%, rgba(38,7,17,0) 72%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
