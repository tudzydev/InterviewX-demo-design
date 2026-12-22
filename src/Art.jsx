import React, {useLayoutEffect, useRef} from 'react'

export default function Art({page, light}) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const canvas = ref.current
    let frame
    function draw() {
      cancelAnimationFrame(frame)
let ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2),wide=page==='Home'&&innerWidth>620,busy=page==='Busy',cx=wide?.76:.5,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,last=-100
canvas.width=w*ratio;canvas.height=h*ratio;ctx.scale(ratio,ratio)
let grad=ctx.createLinearGradient(0,0,w,0)
grad.addColorStop(0,'transparent');if(wide)grad.addColorStop(.34,'transparent')
grad.addColorStop(wide?.57:.22,'#358aff');grad.addColorStop(cx-.06,'#69e5ff');grad.addColorStop(cx+.07,'#9673ff');grad.addColorStop(1,'#ff87eb')
function paint(ms){
if(!reduce)frame=requestAnimationFrame(paint)
if(ms-last<32)return;last=ms
let t=ms*(busy?.003:.00065),pi=Math.PI
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation=light?'source-over':'lighter'
ctx.strokeStyle=grad;ctx.fillStyle=grad
for(let i=0;i<180;i++){
let x=(i*137.39%w),y=h*(.5+.44*Math.sin(i*i*45.2))+6*Math.cos(i+t),r=.55+(i%11)/10
ctx.globalAlpha=.35+.28*Math.sin(i+t*2);ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()
if(i%13===0){ctx.fillRect(x-4,y-.5,8,1);ctx.fillRect(x-.5,y-4,1,8)}
}
for(let j=0;j<3;j++){
for(let l=0;l<32;l++){
let u=l/31,phase=t*(j===1?-1:1)+j*2.3
ctx.beginPath();ctx.globalAlpha=(.065+.13*Math.pow(u,4))*(light?1.5:1);ctx.lineWidth=l===31?1.5:.75
for(let x=wide?w*.32:0;x<=w+5;x+=5){
let a=(x/w-cx)*(wide?15:10),y=h*(.5+(.09+.035*j+.065*u)*Math.sin(a+phase*.58+u*1.55)+.065*Math.sin(a*1.76-phase+u*.8)+.08*Math.cos(a*.53+phase+2*u))
ctx.lineTo(x,y)}
ctx.stroke()
}}
}
paint(0)}
    draw()
    window.addEventListener('resize', draw)
    return () => {
      window.removeEventListener('resize', draw)
      cancelAnimationFrame(frame)
    }
  }, [page, light])
  return <div className="art" aria-hidden="true">
    <canvas ref={ref}/>
    <div className="orb">{[14,30,50,36,22,39,17].map((h,i) =>
      <i key={i} style={{'--h': h+'%', '--d': -i*.42+'s'}}/>)}</div>
  </div>
}
