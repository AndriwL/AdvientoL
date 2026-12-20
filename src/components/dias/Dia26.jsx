import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import C from '../../data/contenido'
import { guardarMotivo26Actual, obtenerMotivo26Actual } from '../../utils/storage'

const PAPELITOS_INTERIOR = [
  { x: 66, y: 150, rot: -18, oro: true },
  { x: 96, y: 162, rot: 12, oro: false },
  { x: 124, y: 146, rot: 22, oro: true },
  { x: 76, y: 124, rot: -10, oro: false },
  { x: 112, y: 120, rot: 16, oro: true },
  { x: 88, y: 176, rot: -6, oro: true },
  { x: 120, y: 174, rot: -24, oro: false },
]

/**
 * 26 de Diciembre - Frasco de motivos
 * Frasco de cristal en SVG con destellos y papelitos dorados que salen volando al tocarlo.
 */
export default function Dia26() {
  const motivos = C.dia26.motivos
  const bolsaRef = useRef([])
  const motivoGuardado = obtenerMotivo26Actual()
  const ultimoIndiceRef = useRef(motivoGuardado)

  const [seleccionado, setSeleccionado] = useState(motivoGuardado)
  const [contador, setContador] = useState(0)
  const [sacudiendo, setSacudiendo] = useState(false)

  const sacarMotivo = () => {
    if (motivos.length === 0) return

    // Rellena y baraja la bolsa cuando se agotan todos, evitando repetir el último mostrado
    if (bolsaRef.current.length === 0) {
      const indices = motivos.map((_, i) => i)
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[indices[i], indices[j]] = [indices[j], indices[i]]
      }
      if (indices.length > 1 && indices[indices.length - 1] === ultimoIndiceRef.current) {
        const primero = indices.shift()
        indices.push(primero)
      }
      bolsaRef.current = indices
    }

    const siguiente = bolsaRef.current.pop()
    ultimoIndiceRef.current = siguiente
    setSeleccionado(siguiente)
    guardarMotivo26Actual(siguiente)
    setContador((prev) => prev + 1)
    setSacudiendo(true)
    setTimeout(() => setSacudiendo(false), 360)
  }

  return (
    <div className="space-y-6 pb-8">
      <header className="text-center space-y-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-champan/85">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>{C.dia26.fecha}</span>
        </p>
        <h2 className="font-display text-3xl font-medium brillo-oro-texto">
          {C.dia26.titulo}
        </h2>
        <p className="text-sm text-marfil/75 leading-relaxed max-w-[300px] mx-auto">
          {C.dia26.subtitulo}
        </p>
      </header>

      {/* Frasco de cristal interactivo en SVG */}
      <div className="tarjeta-cristal rounded-3xl px-5 pt-6 pb-7 text-center relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(247,223,156,0.35) 0%, rgba(9,13,22,0) 70%)',
          }}
        />

        <motion.button
          type="button"
          onClick={sacarMotivo}
          aria-label={C.dia26.instruccionFrasco}
          whileTap={{ scale: 0.96 }}
          animate={sacudiendo ? { rotate: [0, -3.5, 3.5, -2, 0] } : { rotate: 0 }}
          transition={{ duration: 0.35 }}
          className="relative mx-auto w-52 focus:outline-none cursor-pointer block select-none"
        >
          <svg viewBox="0 0 210 230" className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id="tapaFrascoOro" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9c7026" />
                <stop offset="30%" stopColor="#f7df9c" />
                <stop offset="58%" stopColor="#e6c27a" />
                <stop offset="85%" stopColor="#f7df9c" />
                <stop offset="100%" stopColor="#8d6526" />
              </linearGradient>
              <linearGradient id="cristalFrasco" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fdf6ec" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#e6c27a" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#fdf6ec" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="papelDorado" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff4d1" />
                <stop offset="50%" stopColor="#e6c27a" />
                <stop offset="100%" stopColor="#b98a3b" />
              </linearGradient>
            </defs>

            {/* Sombra base */}
            <ellipse cx="105" cy="216" rx="60" ry="6" fill="#04050a" fillOpacity="0.55" />

            {/* Tapa dorada y cuello */}
            <rect x="64" y="16" width="82" height="22" rx="6" fill="url(#tapaFrascoOro)" />
            <line x1="69" y1="22" x2="141" y2="22" stroke="#fff9e8" strokeOpacity="0.55" strokeWidth="1" />
            <rect x="72" y="38" width="66" height="8" rx="3" fill="#e6c27a" fillOpacity="0.35" />

            {/* Cuerpo de cristal */}
            <path
              d="M72 46 L138 46 C155 64 164 82 164 114 L164 186 C164 200 153 210 138 210 L72 210 C57 210 46 200 46 186 L46 114 C46 82 55 64 72 46 Z"
              fill="url(#cristalFrasco)"
              stroke="#e6c27a"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />

            {/* Papelitos dorados dentro del frasco */}
            {PAPELITOS_INTERIOR.map((p, idx) => (
              <g key={idx} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
                <rect
                  x="-13"
                  y="-7"
                  width="26"
                  height="14"
                  rx="2.5"
                  fill={p.oro ? 'url(#papelDorado)' : '#fdf6ec'}
                  fillOpacity={p.oro ? 0.88 : 0.72}
                />
                <line x1="-8" y1="0" x2="8" y2="0" stroke="#260711" strokeOpacity="0.22" strokeWidth="0.9" />
              </g>
            ))}

            {/* Destellos flotando en el interior */}
            {[
              { cx: 82, cy: 92, delay: 0 },
              { cx: 126, cy: 98, delay: 0.6 },
              { cx: 104, cy: 138, delay: 1.2 },
            ].map((d, idx) => (
              <motion.circle
                key={idx}
                cx={d.cx}
                cy={d.cy}
                r="2.2"
                fill="#f7df9c"
                animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -6, 0] }}
                transition={{ duration: 2.4, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}

            {/* Reflejo vertical del cristal */}
            <path
              d="M60 92 C56 106 56 154 60 184"
              fill="none"
              stroke="#fdf6ec"
              strokeOpacity="0.28"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M148 86 C152 104 152 132 150 150"
              fill="none"
              stroke="#f7df9c"
              strokeOpacity="0.18"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>

        <p className="mt-3 text-xs tracking-[0.16em] uppercase text-champan/80">
          {C.dia26.instruccionFrasco}
        </p>
      </div>

      {/* Papelito volando fuera del frasco */}
      <AnimatePresence mode="wait">
        {seleccionado !== null && (
          <motion.div
            key={`${seleccionado}-${contador}`}
            initial={{ opacity: 0, y: -44, scale: 0.72, rotate: -3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl p-[1px] bg-gradient-to-b from-champan/55 via-champan/20 to-champan/45 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
          >
            <div className="rounded-[23px] bg-gradient-to-b from-[#1a0b15] via-[#130a14] to-[#0b0e18] px-6 py-7 text-center relative">
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-champan/15" />

              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-champan/80 mb-3">
                <Heart className="w-3 h-3 text-champanClaro" strokeWidth={1.8} />
                <span>{C.dia26.etiquetaMotivo}</span>
              </div>

              <p className="font-display italic text-lg leading-relaxed text-marfil/95">
                “{motivos[seleccionado]}”
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
