import {useEffect,useState} from 'react'
import {desbloqueado,faltante,fechaDia,modoPrueba} from '../utils/fechas'
import {leer,guardar} from '../utils/storage'
import Dias from './Dias'
const ICONOS=['🎂','🎟️','🎄','🎁','🃏','🫙','💌','🎶','🎡','🎆','💍']
export default function Calendario(){
  const [now,setNow]=useState(new Date());const [abierto,setAbierto]=useState(null);const [vistos,setVistos]=useState(leer('vistos',[]))
  useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[])
  const abrir=i=>{if(!desbloqueado(i,now))return;setAbierto(i);if(!vistos.includes(i)){const v=[...vistos,i];setVistos(v);guardar('vistos',v)}}
  const Dia=abierto!==null&&Dias[abierto]
  return <div className="relative z-10 p-4 pb-16">
    {modoPrueba()&&<div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50 bg-oro text-black text-xs font-bold px-3 py-1 rounded-full">MODO PRUEBA</div>}
    <h1 className="font-serif text-3xl text-oro text-center mt-6">Tu Calendario de Adviento</h1>
    <p className="text-center text-white/70 mb-6">22 de diciembre → 1 de enero</p>
    <div className="grid grid-cols-2 gap-3">
      {ICONOS.map((ic,i)=>{const ok=desbloqueado(i,now),f=faltante(i,now),fe=fechaDia(i)
        return <button key={i} onClick={()=>abrir(i)} className={`relative rounded-2xl p-4 h-32 border border-oro/40 bg-white/5 text-left ${i===10?'col-span-2':''}`}>
          <div className={ok?'':'blur-[3px] opacity-60'}>
            <div className="font-serif text-oro text-2xl">{fe.getDate()} {fe.toLocaleDateString('es',{month:'short'})}</div>
            <div className="text-4xl mt-2">{ic}</div></div>
          {vistos.includes(i)&&<span className="absolute top-2 right-3 text-oro">★</span>}
          {!ok&&<div className="absolute inset-0 flex flex-col items-center justify-center text-xs text-center"><span className="text-2xl">🔒</span>Se desbloquea en {f.d} d, {f.h} h<br/>{f.m}m {f.s}s</div>}
        </button>})}
    </div>
    {Dia&&<div className="fixed inset-0 z-40 overflow-y-auto bg-gradient-to-b from-vino to-noche p-5 max-w-[430px] mx-auto">
      <button onClick={()=>setAbierto(null)} className="text-oro mb-4">← Volver</button>
      <Dia/></div>}
  </div>
}
