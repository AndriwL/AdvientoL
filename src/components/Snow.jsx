import {useEffect,useRef} from 'react'
export default function Snow(){
  const r=useRef()
  useEffect(()=>{
    const c=r.current,x=c.getContext('2d');let id
    const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit)
    const p=Array.from({length:70},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2.5+.5,v:Math.random()+.3,o:Math.random(),g:Math.random()<.2}))
    const f=()=>{x.clearRect(0,0,c.width,c.height)
      p.forEach(a=>{a.y+=a.v;a.x+=Math.sin(a.y/40)*.4;if(a.y>c.height){a.y=-5;a.x=Math.random()*c.width}
        x.globalAlpha=a.g?.5+.5*Math.sin(Date.now()/400+a.o*6):.8;x.fillStyle=a.g?'#f5c542':'#fff';x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill()})
      id=requestAnimationFrame(f)};f()
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',fit)}
  },[])
  return <canvas ref={r} className="fixed inset-0 pointer-events-none z-0"/>
}
