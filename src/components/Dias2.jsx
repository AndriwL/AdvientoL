import {useEffect,useMemo,useRef,useState} from 'react'
import confetti from 'canvas-confetti'
import C from '../data/contenido'
import {leer,guardar} from '../utils/storage'
const boom=()=>confetti({particleCount:160,spread:90,origin:{y:.6},colors:['#f5c542','#c1121f','#fff']})
const T=({children})=><h2 className="font-serif text-2xl text-oro text-center mb-4">{children}</h2>

// 25 DIC — Flip cards
export const D25=()=>{const [f,setF]=useState([])
  return <div><T>Regalos de Navidad 🎁</T><div className="grid grid-cols-2 gap-3">
    {C.deseos.map((d,i)=><div key={i} onClick={()=>setF(f.includes(i)?f:[...f,i])} style={{perspective:600}} className="h-36">
      <div className="relative w-full h-full transition-transform duration-700" style={{transformStyle:'preserve-3d',transform:f.includes(i)?'rotateY(180deg)':'none'}}>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-800 to-vino border-2 border-oro flex items-center justify-center" style={{backfaceVisibility:'hidden'}}>
          <svg viewBox="0 0 60 60" className="w-16"><rect x="8" y="22" width="44" height="32" fill="#c1121f" stroke="#f5c542" strokeWidth="2"/><rect x="27" y="22" width="6" height="32" fill="#f5c542"/><path d="M30 22c-12-14-20 0-8 0zM30 22c12-14 20 0 8 0z" fill="none" stroke="#f5c542" strokeWidth="2.5"/></svg></div>
        <div className="absolute inset-0 rounded-2xl bg-oro text-vino p-3 text-sm font-serif flex items-center text-center" style={{backfaceVisibility:'hidden',transform:'rotateY(180deg)'}}>{d}</div>
      </div></div>)}</div></div>}

// 26 DIC — Memorama
const EM=['❤️','🎄','⭐','🎁','🔔','❄️']
export const D26=()=>{const deck=useMemo(()=>[...EM,...EM].map((e,i)=>({e,i})).sort(()=>Math.random()-.5),[])
  const [sel,setSel]=useState([]);const [ok,setOk]=useState([]);const win=ok.length===deck.length
  useEffect(()=>{if(win)boom()},[win])
  const tap=i=>{if(sel.length===2||sel.includes(i)||ok.includes(i))return;const n=[...sel,i];setSel(n)
    if(n.length===2){const [a,b]=n;if(deck[a].e===deck[b].e){setOk([...ok,a,b]);setSel([])}else setTimeout(()=>setSel([]),800)}}
  return <div><T>Memorama 🃏</T><div className="grid grid-cols-3 gap-3">
    {deck.map((c,i)=><button key={i} onClick={()=>tap(i)} className={`h-24 rounded-xl text-4xl border border-oro/50 ${sel.includes(i)||ok.includes(i)?'bg-white/90':'bg-vino'}`}>{sel.includes(i)||ok.includes(i)?c.e:'💛'}</button>)}</div>
    {win&&<p className="pop mt-6 p-4 bg-oro text-vino rounded-xl font-serif text-center">{C.mensajeSecreto}</p>}</div>}

// 28 DIC — Quiz
export const D28=()=>{const [q,setQ]=useState(0);const [pts,setPts]=useState(0);const [fb,setFb]=useState(null);const [fin,setFin]=useState(leer('quiz',null))
  const resp=i=>{if(fb!==null)return;const g=i===C.quiz[q].ok;setFb(g);const np=pts+(g?1:0)
    setTimeout(()=>{setFb(null);if(q+1<C.quiz.length){setQ(q+1);setPts(np)}else{setPts(np);setFin(np);guardar('quiz',np);if(np>=3)boom()}},1100)}
  if(fin!==null){const m=C.quizFinal[fin>=C.quiz.length?2:fin>=3?1:0];return <div className="text-center pop"><T>Resultado 💌</T><p className="text-5xl text-oro font-serif">{fin}/{C.quiz.length}</p><p className="mt-5 font-serif text-lg">{m}</p>
    <button onClick={()=>{setFin(null);setQ(0);setPts(0);guardar('quiz',null)}} className="mt-6 border border-oro text-oro rounded-full px-5 py-2">Repetir</button></div>}
  const it=C.quiz[q];return <div><T>Quiz {q+1}/{C.quiz.length}</T><p className="font-serif text-xl text-center mb-5">{it.p}</p>
    <div className="space-y-3">{it.o.map((o,i)=><button key={i} onClick={()=>resp(i)} className={`w-full p-3 rounded-xl border border-oro/50 ${fb!==null&&i===it.ok?'bg-green-600':'bg-white/5'}`}>{o}</button>)}</div>
    {fb!==null&&<p className="pop text-center text-2xl mt-5">{fb?'🥰 ¡Correcto!':'🙈 ¡Uy, casi!'}</p>}</div>}

// 29 DIC — Vinilo
export const D29=()=><div className="text-center"><style>{`@keyframes giro{to{transform:rotate(360deg)}}@keyframes onda{0%,100%{height:8px}50%{height:40px}}`}</style><T>Nuestra canción 🎶</T>
  <svg viewBox="0 0 200 200" className="w-56 mx-auto" style={{animation:'giro 4s linear infinite'}}><circle cx="100" cy="100" r="95" fill="#111"/>
    {[80,65,50].map(r=><circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#333"/>)}<circle cx="100" cy="100" r="32" fill="#c1121f"/><circle cx="100" cy="100" r="5" fill="#0b132b"/><text x="100" y="104" fontSize="12" textAnchor="middle" fill="#f5c542">♥</text></svg>
  <div className="flex gap-1 justify-center items-end h-12 mt-4">{Array.from({length:14}).map((_,i)=><div key={i} className="w-1.5 bg-oro rounded" style={{animation:`onda ${0.6+i%5*.15}s ease-in-out infinite`,animationDelay:`${i*.07}s`}}/>)}</div>
  <p className="font-serif text-xl mt-4 text-oro">{C.cancion.titulo}</p><p className="text-white/70">{C.cancion.artista}</p><p className="mt-4 italic font-serif">{C.cancion.nota}</p></div>

// 30 DIC — Ruleta
export const D30=()=>{const n=C.citas.length,a=360/n;const [rot,setRot]=useState(0);const [res,setRes]=useState(null);const [busy,setBusy]=useState(false);const [hist,setHist]=useState(leer('citas',[]))
  const pt=(deg,r)=>[100+r*Math.sin(deg*Math.PI/180),100-r*Math.cos(deg*Math.PI/180)]
  const girar=()=>{if(busy)return;setBusy(true);setRes(null);const i=Math.floor(Math.random()*n);const tgt=(360-(i*a+a/2)+360)%360
    setRot(rot+360*5+((tgt-rot%360)+360)%360)
    setTimeout(()=>{setRes(C.citas[i]);setBusy(false);const h=[...hist,C.citas[i]];setHist(h);guardar('citas',h);boom()},4200)}
  return <div className="text-center"><T>Ruleta de citas 🎡</T><div className="relative w-64 mx-auto"><div className="absolute left-1/2 -top-2 -translate-x-1/2 text-3xl z-10">🔻</div>
    <svg viewBox="0 0 200 200" style={{transform:`rotate(${rot}deg)`,transition:'transform 4s cubic-bezier(.15,.7,.1,1)'}}>
      {C.citas.map((c,i)=>{const [x1,y1]=pt(i*a,98),[x2,y2]=pt((i+1)*a,98),[tx,ty]=pt(i*a+a/2,62)
        return <g key={i}><path d={`M100 100L${x1} ${y1}A98 98 0 0 1 ${x2} ${y2}Z`} fill={i%2?'#c1121f':'#7a1230'} stroke="#f5c542"/>
        <text x={tx} y={ty} fontSize="14" textAnchor="middle" transform={`rotate(${i*a+a/2} ${tx} ${ty})`}>{c.split(' ').pop()}</text></g>})}
      <circle cx="100" cy="100" r="10" fill="#f5c542"/></svg></div>
    <button onClick={girar} disabled={busy} className="mt-6 bg-oro text-vino font-bold rounded-full px-8 py-3 disabled:opacity-50">Girar</button>
    {res&&<p className="pop mt-5 font-serif text-xl text-oro">{res}</p>}
    {hist.length>0&&<p className="mt-4 text-xs text-white/60">Tus citas: {hist.join(' · ')}</p>}</div>}

// 31 DIC — Fuegos artificiales + cuenta regresiva
export const D31=()=>{const cv=useRef();const ps=useRef([]);const [t,setT]=useState({h:0,m:0,s:0})
  useEffect(()=>{const c=cv.current,x=c.getContext('2d');c.width=c.offsetWidth;c.height=c.offsetHeight;let id
    const loop=()=>{x.fillStyle='rgba(11,19,43,.25)';x.fillRect(0,0,c.width,c.height)
      ps.current=ps.current.filter(p=>p.l>0);ps.current.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.l--;x.globalAlpha=p.l/70;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill()});x.globalAlpha=1;id=requestAnimationFrame(loop)};loop()
    const k=setInterval(()=>{const d=new Date(C.anio+1,0,1)-new Date(),s=Math.max(0,d/1000|0);setT({h:s/3600|0,m:s%3600/60|0,s:s%60})},1000)
    return()=>{cancelAnimationFrame(id);clearInterval(k)}},[])
  const fire=e=>{const r=cv.current.getBoundingClientRect(),cl=`hsl(${Math.random()*360},100%,65%)`
    for(let i=0;i<70;i++){const a=Math.random()*6.28,v=Math.random()*3.5+.5;ps.current.push({x:e.clientX-r.left,y:e.clientY-r.top,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:70,c:cl})}}
  return <div className="text-center"><T>Año Nuevo 🎆</T><p className="text-white/70 text-sm">Toca la pantalla</p>
    <canvas ref={cv} onPointerDown={fire} className="w-full h-80 rounded-2xl border border-oro/40 my-4" style={{touchAction:'none'}}/>
    <p className="text-white/70">Faltan para la medianoche y nuestro aniversario</p>
    <p className="font-serif text-4xl text-oro">{String(t.h).padStart(2,'0')}:{String(t.m).padStart(2,'0')}:{String(t.s).padStart(2,'0')}</p></div>}

// 1 ENE — Línea de tiempo + carta + tarjeta
export const D1=()=>{useEffect(()=>{boom()},[])
  return <div><T>Nuestra historia 💍</T><div className="relative border-l-2 border-oro/60 ml-4 space-y-6">
    {C.linea.map((l,i)=><div key={i} className="pop pl-6 relative" style={{animationDelay:`${i*.4}s`,animationFillMode:'backwards'}}>
      <span className="absolute -left-[18px] top-0 w-8 h-8 rounded-full bg-vino border border-oro flex items-center justify-center">{l.icono}</span>
      <p className="text-oro text-sm">{l.fecha}</p><p className="font-serif text-lg">{l.texto}</p></div>)}</div>
    <p className="font-serif italic text-lg leading-relaxed mt-10">{C.cartaAniversario}</p>
    <p className="text-center text-white/60 text-xs mt-10 mb-2">📸 Toma captura de esta tarjeta</p>
    <div className="rounded-xl p-1 bg-gradient-to-br from-oro to-yellow-700"><div className="rounded-lg bg-[#fdf6e3] text-vino text-center p-6 border-2 border-vino/30">
      <p className="text-3xl">💛</p><p className="font-serif text-2xl font-bold">{C.tarjeta.titulo}</p><p className="my-3 text-sm">{C.tarjeta.texto}</p>
      <p className="font-serif italic">{C.tarjeta.firma}</p><p className="text-xs mt-3">1 de enero de {C.anio+1}</p></div></div></div>}
