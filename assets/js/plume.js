/* Decorative rising plume. Dimensionless, advected noise field, not experimental or CFD data.
   Render the same field in Node for a motion-free fallback. */
(function () {
  "use strict";
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => (x = clamp(x), x*x*(3-2*x));
  let seed = 919;
  const rand = () => ((seed = Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
  const field = Float32Array.from({length:65536}, () => rand()*2-1);
  function noise(x,y){
    let i=Math.floor(x), j=Math.floor(y);
    x-=i; y-=j;
    x=x*x*(3-2*x); y=y*y*(3-2*y);
    const a=i&255,b=(i+1)&255,c=(j&255)<<8,d=((j+1)&255)<<8;
    return (field[c+a]*(1-x)+field[c+b]*x)*(1-y)+(field[d+a]*(1-x)+field[d+b]*x)*y;
  }
  // The palette is ordered by illustrative intensity, not calibrated temperature.
  const stops=[[0,3,13,29],[.045,7,23,52],[.115,22,49,113],[.21,59,70,156],[.32,140,56,129],[.45,206,60,75],[.60,249,97,37],[.76,255,166,47],[.92,255,224,121],[1,255,250,211]];
  const palette=new Uint8Array(4096);
  for(let i=0,j=1;i<1024;i++){
    let v=i/1023;
    while(v>stops[j][0]) j++;
    const a=stops[j-1], b=stops[j], f=(v-a[0])/(b[0]-a[0]);
    for(let k=0;k<3;k++)palette[4*i+k]=Math.round(a[k+1]+(b[k+1]-a[k+1])*f);
    palette[4*i+3]=255;
  }
  function render(buf,w,h,t,hand){
    const aspect=w/h;
    for(let j=0;j<h;j++){
      const z=1-(j+.5)/h, y=z*5.0-t*1.22;
      const fade=smooth((1-z)/.15)*smooth((z-.018)/.056);
      const spread=.102+.149*z;
      const displacement=.016*Math.sin(11*z-2.2*t)+.12*z*Math.sin(y*1.8+.5*t)+.06*z;
      for(let i=0;i<w;i++){
        let x=((i+.5)/w-.5)*aspect;
        if(hand){
          const dx=x-hand.x,dy=z-hand.z;
          const force=hand.strength*Math.exp(-22*(dx*dx+dy*dy));
          x-=force*(hand.vx+dy*1.45);
        }
        let u=x-displacement;
        const a=5*x+.29*t;
        let n=noise(a,y);
        let v=noise(a+18.4,y+3.1);
        let A=a+.9*v, B=y+1.1*n;
        let eddy=noise(1.95*A+5.9,1.82*B-.34*t);
        let fine=noise(4*A+eddy,3.65*B+v);
        let tip=noise(8.1*A+fine,7.3*B+.38*t);
        let micro=noise(16.5*A,14*B+eddy);
        let ripple=.126*n+.116*eddy+.055*fine+.022*tip+.009*micro;
        let wrinkled=u+ripple*(.13+1.34*z);
        let r=Math.abs(wrinkled)/spread;
        let core=Math.exp(-r*r*1.2);
        let temp=(1.18-1.04*z+.12*v+.18*eddy+.12*fine+.05*tip+.024*micro);
        let sheet=Math.exp(-Math.abs(r-.77)*6)*(.19+.22*z);
        let flame=(core*temp+sheet+Math.exp(-r*r*.42)*.08)*(1-smooth((z-.5)/.52)*.58);
        let sheath=Math.exp(-Math.abs(r-1.35)*4)*.15*(1-z);
        let glow=.065*Math.exp(-8*(x*x+(z-.38)*(z-.38)));
        let value=clamp((flame+glow+sheath)*fade*smooth((.64-Math.abs(x))/.19));
        let col=Math.round(value*1023)*4, k=4*(j*w+i);
        buf[k]=palette[col];buf[k+1]=palette[col+1];buf[k+2]=palette[col+2];buf[k+3]=255;
      }
    }
  }
  if(typeof document==='undefined'){module.exports=render;return}
  const box=document.querySelector('.plume'), canvas=box.querySelector('canvas');
  const context=canvas.getContext('2d',{alpha:false});
  if(!context)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const pause=box.querySelector('button');
  const hero=box.parentElement;
  let paused=motion.matches, visible=true, image, hand=null, last=0, time=3.35, request=0, level=0, resizePending=false;
  function setResolution(){
    const s=clamp(window.scrollY/(hero.offsetHeight*.65));
    level=Math.round(s*12)/12;
    const h=paused?220:Math.round(89+level*126);
    if(image&&h===canvas.height)return;
    canvas.width=Math.round(h*1.35); canvas.height=h;
    image=context.createImageData(canvas.width,h);
    canvas.style.imageRendering=level<.58&&!paused?'pixelated':'auto';
    box.style.setProperty('--mesh',paused ? .035:.12*(1-level));
  }
  function draw(){
    render(image.data,canvas.width,canvas.height,time,hand);
    context.putImageData(image,0,0);
  }
  function loop(now){
    request=0;
    if(paused||!visible||document.hidden)return;
    if(now-last>40){
      if(resizePending){setResolution();resizePending=false}
      time+=Math.min(.075,(now-last)*.00078);
      last=now;
      if(hand && (hand.strength*=.927)<.01)hand=null;
      draw();
    }
    request=requestAnimationFrame(loop);
  }
  function start(){
    if(!request&&visible&&!paused&&!document.hidden) request=requestAnimationFrame(loop);
  }
  function state(){
    pause.setAttribute('aria-label',paused?'Play flame animation':'Pause flame animation');
    pause.title=pause.getAttribute('aria-label');
    pause.classList.toggle('paused',paused);
    setResolution();draw();start();
  }
  pause.addEventListener('click',()=>{paused=!paused;hand=null;state()});
  motion.addEventListener('change',()=>{paused=motion.matches;state()});
  box.addEventListener('pointermove',e=>{
    if(paused||e.pointerType==='touch')return;
    const rect=canvas.getBoundingClientRect();
    const x=((e.clientX-rect.left)/rect.width-.5)*1.35;
    hand={x,z:1-(e.clientY-rect.top)/rect.height,strength:1,vx:Math.max(-.16,Math.min(.16,e.movementX*.009))};
  });
  window.addEventListener('scroll',()=>{if(!paused&&visible)resizePending=true},{passive:true});
  document.addEventListener('visibilitychange',start);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible){resizePending=true;start()}
  }).observe(box);
  state();canvas.hidden=false;pause.hidden=false;
})();
