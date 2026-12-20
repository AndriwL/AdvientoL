import { FlaskConical, RotateCcw } from 'lucide-react'
import { DIAS_EXPERIENCIA } from '../utils/fechas'

/**
 * Barra discreta superior exclusiva para ?modo=prueba.
 * Permite simular cualquier fecha del 22 Dic al 1 Ene y probar en tiempo real.
 */
export default function BarraModoPrueba({ indiceSimulado, onSeleccionarDia, onReiniciar }) {
  return (
    <div className="sticky top-2 z-40 mx-auto max-w-[414px] px-2 pt-2">
      <div className="rounded-2xl bg-medianoche/85 backdrop-blur-md border border-champan/35 px-3 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-champanClaro font-semibold">
            <FlaskConical className="w-3 h-3" strokeWidth={1.8} />
            <span>Simulador de fechas</span>
          </div>

          <button
            type="button"
            onClick={onReiniciar}
            title="Reiniciar sobre, velas y cartas leídas"
            className="inline-flex items-center gap-1 text-[10px] text-marfil/70 hover:text-champanClaro transition"
          >
            <RotateCcw className="w-3 h-3" strokeWidth={1.7} />
            <span>Reiniciar</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-oculta pb-0.5">
          {DIAS_EXPERIENCIA.map((dia) => {
            const activo = indiceSimulado === dia.index
            return (
              <button
                key={dia.index}
                type="button"
                onClick={() => onSeleccionarDia(dia.index)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  activo
                    ? 'bg-champan text-medianoche font-semibold shadow-[0_0_12px_rgba(230,194,122,0.45)]'
                    : 'bg-white/[0.06] text-marfil/80 hover:bg-white/[0.12] border border-champan/20'
                }`}
              >
                {dia.etiquetaCorta}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
