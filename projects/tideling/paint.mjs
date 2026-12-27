// Logical board is 1400 × 960. The film calls this same renderer.
const TAU=Math.PI*2
export function center(i){return [112+(i%7)*196,260+Math.floor(i/7)*186]}
export function at(x,y){
 const col=Math.round((x-112)/196),row=Math.round((y-260)/186)
 return col>=0&&col<7&&row>=0&&row<4?col+row*7:-1
}
export function painter(ctx){
 let c=ctx
 const surfaces=new Map()
 function path(d,fill,edge,w=2){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 function oval(x,y,w,h,fill,edge,lw=2){
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}
 }
 function glow(x,y,r,color){
  let g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'transparent');oval(x,y,r,r,g)
 }
 function grad(y0,y1,...colors){const g=c.createLinearGradient(0,y0,0,y1);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g}
 function stone(i,bridge,open){
  let seed=962*i+1363
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  c.save()
  if(bridge&&!open)c.globalAlpha=.62
  const shape='M-88 -75L-73 -87L71 -88L91 -73L93 65L76 85L-78 84L-93 69Z'
  c.translate(0,12);path(shape,'#0a232b','#2d6465',3);c.translate(0,-12)
  path(shape,bridge?'#224f63':grad(-90,113,i%3?'#4a7277':'#4c7875','#30505a','#223f49'),bridge?'#81ddff':'#799b92',3)
  c.clip(new Path2D(shape))
  for(let k=0;k<100;k++){
   const x=rand()*190-95,y=rand()*190-95
   oval(x,y,rand()*19,rand()*10,k%2?'#9de0ca09':'#0c203113')
  }
  if(i%3!==1)path(i%2?'M-34 88L-12 55L-15 40L23 14L20 7M-15 40L-28 29':'M-98 -9L-62 -20L-57 -36L-28 -49L-14 -93',null,'#142f3882',3)
  c.scale(i%2?1:-1,i%4?1:-1)
  for(let n=0;n<65;n++){
   const x=-90+rand()**2*94,y=-89+rand()**2*(87-(x+90)*.76)
   oval(x,y,rand()*8+1,rand()*7+1,['#273f2eab','#58733caa','#8c9349c9','#376348ab'][n%4])
  }
  c.restore()
  if(bridge){
   for(const x of [-46,-23,0,23,46]){
    path('M'+x+' -63v126',null,open?'#eeffff':'#86cad8',7)
   }
   if(!open)path('M-67 -6H67M-67 6H67',null,'#18303c',7)
  }
 }
 function symbol(isSun,on,t){
  const color=isSun?'#ffce78':'#91e4fa'
  c.save();if(on){glow(0,0,125,isSun?'#f39429':'#47e1ff');c.shadowColor=color;c.shadowBlur=18}
  oval(0,0,72,72,'#1025318c',color,4)
  oval(0,0,63,63,null,color,1.7)
  if(isSun){
   c.rotate(t*.12)
   for(let i=0;i<12;i++){path('M-7 -27Q0 -31 1 -53Q10 -33 6 -27Z',color);c.rotate(TAU/12)}
   oval(0,0,24,24,grad(-23,23,'#fffad7','#fca938'))
  }else path('M14 -43C-19 -27 -9 26 40 20A45 45 0 1 1 14 -43',color)
  c.restore()
 }
 function arch(on,t){
  c.save()
  glow(0,-53,125,on?'#ffc043':'#ebb46da1')
  const a='M-87 55V-62A87 87 0 0 1 87 -62V55Z'
  path(a,grad(-158,64,'#a09667','#334b49','#163036'),'#cdc287',4)
  for(let k=0;k<11;k++){
   c.save();c.translate(0,-62);c.rotate(-Math.PI/2+Math.PI*k/10);path('M0 -88V-61',null,'#303b34',4);c.restore()
  }
  path('M-63 52V-62A63 63 0 0 1 63 -62V52Z',grad(-112,52,on?'#bc7829':'#142625',on?'#fff5b7':'#6e5533',on?'white':'#f6cf79'),'#ffce7f',4)
  for(let i=0;i<3;i++)path('M'+(-70-i*8)+' '+(43+i*13)+'h'+(140+i*16),null,i===0?'#fff8b7':'#b39360',9)
  path('M-91 -14h27M64 -14h27M-90 24h26M64 24h27',null,'#c2b474',4)
  for(let k=0;k<35;k++)oval(-89+8*Math.sin(k*15)+k*.95,-11-k*2.9,8,5,k%2?'#7f953d':'#425f31')
  path('M0 -165L19 -145L13 -119H-13L-19 -145Z','#5d654c','#ffe495',3)
  oval(0,-141,7,7,on?'white':'#ffca55')
  for(let j=0;j<13;j++){
   const y=30-((t*24+(j*51))%120)
   oval(Math.sin(j*77)*42,y,1+j%3,2+j%3,'#ffe88d')
  }
  if(on)glow(0,-14,144,'#fff9ac')
  c.restore()
 }
 function fox(x,y,ghost,dir,t,hop){
  c.save();c.translate(x,y)
  const alt=ghost?Math.sin(t*3)*5-6:Math.sin(t*3.6)*2
  oval(0,45,59-hop*9,13,ghost?'#b4fffa67':'#00191f85')
  if(ghost){glow(0,-10,119,'#3feade93');c.shadowColor='#69ffff';c.shadowBlur=12;c.globalAlpha=.87}
  c.scale(dir,1)
  c.translate(0,alt-41*hop)
  const ink=ghost?'#deffff':'#77301c',light=ghost?'#e0ffff':'#ffeed0'
  const fur=ghost?grad(-75,40,'#bafffe','#46dbdc','#1a818a'):grad(-68,36,'#ffb65f','#f27626','#b5401b')
  const paw=ghost?'#87ffff':'#542b28'
  c.save();c.translate(-18,14);c.rotate(Math.sin(t*4)*.15+hop*.6)
  path('M6 10C-35 44-78 12-81 -41C-55 -21-27 -51-12 -16Z',fur,ink,3)
  path('M-81 -41C-65 -29-52 -35-39 -32L-54 -27L-40 -14L-62 -13L-58 11Q-81 -8-81 -41',light);c.restore()
  for(const dx of [-23,17]){c.save();c.translate(dx,20);c.rotate((dx>0?-1:1)*hop*.55)
   path('M-10 -5L-8 20Q-10 28 9 24L10 -5Z',paw,ink);c.restore()}
  path('M-27 30C-59 -6-9 -35 20 -25Q56 0 27 29Z',fur,ink,3)
  path('M3 2L29 -9L28 16L21 15L17 32L4 20Z',light)
  c.translate(8,0)
  path('M-36 -40Q-52 -60-43 -93Q-21 -85-8 -66L23 -67Q31 -82 50 -92L53 -48Q57 -23 65 -19Q50 9 10 8Q-18 4-41 -16L-34 -20L-47 -28Z',fur,ink,3)
  path('M-32 -48Q-42 -68-37 -81L-17 -63ZM33 -64L45 -82L46 -54Z',paw)
  path('M-41 -16Q-12 -37 24 -14Q44 -30 63 -19Q47 6 17 8Q-14 6-41 -16Z',light)
  for(const eye of [9,45]){
   oval(eye,-34,5,Math.sin(t*2.4)>.993?1:7,'#11262e')
   oval(eye+1,-36,1.7,1.7,'#fff7da')
  }
  path('M25 -17Q35 -22 42 -17Q33 -5 25 -17','#15282c')
  c.restore()
 }
 function render(l,s,prev,t,u=1,facing=1,aim=-1){
  const [echo,next,,player]=s.trail
  const mix=u*u*(3-2*u),jump=4*u*(1-u)
  function pos(index){
   const a=center((prev||s).trail[index]),b=center(s.trail[index])
   return a.map((v,k)=>v+(b[k]-v)*mix)
  }
  c.save();c.lineCap='round';c.lineJoin='round'
  for(let i=0;i<28;i++){
   let [x,y]=center(i)
   c.save();c.translate(x,y)
   if(l.grid[i]==='#'){
    for(let k=0;k<3;k++){
     const u=(t*.44+i*.31+k/3)%1
     c.globalAlpha=(1-u)*.55;oval(0,13,u*96,u*33,null,'#63d3cd',2)
    }
   }else{
    const bridge=l.grid[i]==='G',open=bridge&&next===l.moon,key=i+'-'+bridge+'-'+open
    if(!surfaces.has(key)){
     const tile=document.createElement('canvas')
     tile.width=210;tile.height=212
     c=tile.getContext('2d');c.translate(105,102);c.lineJoin='round';c.lineCap='round'
     stone(i,bridge,open);c=ctx;surfaces.set(key,tile)
    }
    c.drawImage(surfaces.get(key),-105,-102)
    if(l.grid[i]==='S'||l.grid[i]==='M')symbol(i===l.sun,i===next||i===echo,t)
    let j=l.stars.indexOf(i)
    if(j!==-1&&!(s.lights>>j&1)){
     c.translate(0,Math.sin(i+t*3)*9);glow(0,0,86,'#ffcc39')
     oval(-13,-8,13,6,'#fcf9c7c9');oval(13,-8,13,6,'#fcf9c7c9')
     oval(0,4,10,17,'#fffbd5','#ffe899',3)
    }
    if(i===aim){c.strokeStyle='#fff4c2';c.lineWidth=8;c.beginPath();c.roundRect(-84,-80,168,158,12);c.stroke()}
   }
   c.restore()
  }
  c.save();c.translate(...center(l.arch));arch(next===l.sun&&s.lights===l.all||player===l.arch,t);c.restore()
  c.save();c.shadowBlur=15;c.shadowColor='#5bfff7'
  // Each pair of historic positions defines a full leg of the illuminated trail.
  for(let j=0;j<3;j++){
   const a=pos(j),b=center(s.trail[j]),d=pos(j+1)
   for(let [from,to] of [[a,b],[b,d]]){
    const n=Math.round(Math.hypot(from[0]-to[0],from[1]-to[1])/33)
    for(let k=0;k<n;k++){
     const x=from[0]+(to[0]-from[0])*k/n,y=from[1]+(to[1]-from[1])*k/n
     oval(x,y,5,5,'#c9fff4')
    }
   }
  }
  c.restore()
  const f=pos(3),e=pos(0),same=Math.hypot(f[0]-e[0],f[1]-e[1])<65
  const ef=next%7<echo%7?-1:1
  if(same){c.save();c.translate(e[0]-35,e[1]-24);c.scale(.72,.72);fox(0,0,true,-facing,t,0);c.restore()}
  else fox(...e,true,ef,t,jump*.68)
  fox(...f,false,facing,t,jump)
  for(let j=0;j<29;j++){
   const x=710+Math.cos(j*453)*678+Math.cos(t*.76+j)*27,y=430+Math.sin(j*27)*379+Math.sin(t*.82+j)*30
   c.globalAlpha=.57+.42*Math.sin(t*1.4+j*.8);glow(x,y,19,'#f4b347bf');oval(x,y,2.4,2.4,'#fff4b7')
  }
  c.restore()
 }
 return render
}
