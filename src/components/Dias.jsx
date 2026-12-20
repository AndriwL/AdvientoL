import {useEffect,useRef,useState} from 'react'
import confetti from 'canvas-confetti'
import C from '../data/contenido'
import {D25,D26,D28,D29,D30,D31,D1} from './Dias2'
import {leer,guardar} from '../utils/storage'
const boom=()=>confetti({particleCount:160,spread:90,origin:{y:.6},colors:['#f5c542','#c1121f','#fff']})
const Typewriter=({text})=>{const [n,setN]=useState(0)
  useEffect(()=>{if(n<text.length){const t=setTimeout(()=>setN(n+1),35);return()=>clearTimeout(t)}},[n,text])
  return <p className="font-serif italic leading-relaxed text-lg">{text.slice(0,n)}<span className="animate-pulse">|</span></p>}

// 22 DIC — Pastel con velas
const Dia22=()=>{const [velas,setV]=useState([1,1,1,1]);const [h,setH]=useState([])
  const apagadas=!velas.some(Boolean)
  useEffect(()=>{if(apagadas)boom()},[apagadas])
  const soplar=i=>{if(!velas[i])return;setV(velas.map((v,j)=>j===i?0:v));setH([...h,i])}
  return <div className="text-center"><h2 className="font-serif text-2xl text-oro">Sopla las velas 🎂</h2>
    <svg viewBox="0 0 240 220" className="w-full mt-4">
      <rect x="30" y="120" width="180" height="80" rx="12" fill="#c1121f"/><rect x="30" y="120" width="180" height="22" rx="10" fill="#fff"/>
      <rect x="50" y="160" width="140" height="8" rx="4" fill="#f5c542"/>
      {velas.map((on,i)=>{const x=62+i*38;return <g key={i} onClick={()=>soplar(i)} style={{cursor:'pointer'}}>
        <rect x={x-5} y="85" width="10" height="38" fill="#f5c542"/>
        {on?<ellipse cx={x} cy="75" rx="6" ry="11" fill="#ffb703" className="latir"/>:h.includes(i)&&<circle cx={x} cy="70" r="6" fill="#aaa" className="humo"/>}
        <rect x={x-18} y="55" width="36" height="70" fill="transparent"/></g>})}
    </svg>
    {apagadas?<div className="pop mt-4"><p className="text-3xl mb-4">✨ ¡Pide un deseo! ✨</p><Typewriter text={C.cartaCumple}/></div>:<p className="text-white/70">Toca cada vela</p>}</div>}

// 23 DIC — Raspa y gana
const Dia23=()=>{const cv=useRef();const [rev,setRev]=useState(leer('cupon',false))
  useEffect(()=>{if(rev)return;const c=cv.current,x=c.getContext('2d')
    const g=x.createLinearGradient(0,0,c.width,c.height);g.addColorStop(0,'#f5c542');g.addColorStop(1,'#b8860b');x.fillStyle=g;x.fillRect(0,0,c.width,c.height)
    x.fillStyle='#3b0a18';x.font='20px Nunito';x.textAlign='center';x.fillText('✨ Raspa aquí ✨',c.width/2,c.height/2)},[rev])
  const raspar=e=>{if(rev||e.buttons===0&&e.pointerType==='mouse')return;const c=cv.current,x=c.getContext('2d'),r=c.getBoundingClientRect()
    x.globalCompositeOperation='destination-out';x.beginPath();x.arc((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height,24,0,7);x.fill()
    const d=x.getImageData(0,0,c.width,c.height).data;let t=0;for(let i=3;i<d.length;i+=160)if(!d[i])t++
    if(t/(d.length/160)>.55){setRev(true);guardar('cupon',true);boom()}}
  return <div className="text-center"><h2 className="font-serif text-2xl text-oro mb-4">Raspa y gana 🎟️</h2>
    <div className="relative mx-auto w-full h-52 rounded-2xl overflow-hidden bg-white text-vino flex flex-col items-center justify-center p-4">
      <p className="font-serif text-2xl font-bold">{C.cupon.titulo}</p><p className="mt-2 text-sm">{C.cupon.detalle}</p>
      {!rev&&<canvas ref={cv} width={360} height={208} onPointerMove={raspar} onPointerDown={raspar} className="absolute inset-0 w-full h-full" style={{touchAction:'none'}}/>}</div></div>}

// 24 DIC — Árbol con esferas
const POS=[[120,70],[95,110],[145,115],[75,155],[120,150],[165,160],[100,195],[140,200]]
const Dia24=()=>{const [on,setOn]=useState([]);const [txt,setTxt]=useState('Toca las esferas')
  return <div className="text-center"><h2 className="font-serif text-2xl text-oro">Nochebuena 🎄</h2>
    <svg viewBox="0 0 240 260" className="w-full">
      <polygon points="120,20 55,120 185,120" fill="#14532d"/><polygon points="120,70 40,170 200,170" fill="#166534"/><polygon points="120,120 25,225 215,225" fill="#15803d"/>
      <rect x="108" y="225" width="24" height="25" fill="#7c4a1e"/><text x="108" y="30" fontSize="26">⭐</text>
      {POS.slice(0,C.cualidades.length).map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" fill={on.includes(i)?'#f5c542':'#555'} style={{filter:on.includes(i)?'drop-shadow(0 0 8px #f5c542)':'none',cursor:'pointer'}} onClick={()=>{setOn([...new Set([...on,i])]);setTxt(C.cualidades[i])}}/>)}
    </svg><p className="font-serif text-xl text-oro h-8">{txt}</p>
    {on.length===C.cualidades.length&&<p className="pop mt-3">Y mil cosas más 💛</p>}</div>}

// 27 DIC — Frasco de motivos
const Dia27=()=>{const [m,setM]=useState(null);const [k,setK]=useState(0)
  const sacar=()=>{let i;do{i=Math.floor(Math.random()*C.motivos.length)}while(C.motivos.length>1&&i===m);setM(i);setK(k+1)}
  return <div className="text-center"><h2 className="font-serif text-2xl text-oro">Frasco de motivos 🫙</h2>
    <svg viewBox="0 0 200 220" className="w-48 mx-auto mt-4 latir" onClick={sacar} style={{cursor:'pointer'}}>
      <rect x="55" y="10" width="90" height="25" rx="6" fill="#f5c542"/><path d="M60 35h80c20 20 25 40 25 80v70a20 20 0 0 1-20 20H55a20 20 0 0 1-20-20v-70c0-40 5-60 25-80z" fill="rgba(255,255,255,.12)" stroke="#fff" strokeOpacity=".5"/>
      {[[70,150,-20],[100,170,10],[120,140,25],[85,120,-8],[115,110,15]].map(([x,y,r],i)=><rect key={i} x={x} y={y} width="26" height="16" fill={i%2?'#f5c542':'#fda4af'} transform={`rotate(${r} ${x} ${y})`}/>)}
    </svg>
    {m===null?<p className="text-white/70 mt-4">Toca el frasco</p>:<div key={k} className="pop mt-6 bg-oro text-vino rounded-xl p-5 font-serif text-lg rotate-1">{C.motivos[m]}</div>}
    {m!==null&&<button onClick={sacar} className="mt-5 border border-oro text-oro rounded-full px-5 py-2">Sacar otro</button>}</div>}

export default [Dia22,Dia23,Dia24,D25,D26,Dia27,D28,D29,D30,D31,D1]
