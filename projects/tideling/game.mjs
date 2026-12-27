import {dirs,levels,move,solve,initial} from './rules.mjs'
import {at,painter} from './paint.mjs'
let dirty=true
const $=s=>document.querySelector(s), board=$('#board'), render=painter(board.getContext('2d'))
const arr=['left','right','up','down'],pad=n=>String(n).padStart(2,'0')
let best=[], sound=true, audio, index=0, l, history=[], prev=null, face=1, last=-1000, aim=-1, fin
try{
 const saved=JSON.parse(localStorage.getItem('tideling-1')||'{}')
 if(Array.isArray(saved.best))best=saved.best.map(v=>Number.isInteger(v)&&v>0?v:null)
 sound=saved.sound!==false
}catch{}
function store(){try{localStorage.setItem('tideling-1',JSON.stringify({best,sound}))}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function sfx(kind){
 if(!sound||!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume().catch(()=>{})
 const t=audio.currentTime,osc=audio.createOscillator(),vol=audio.createGain()
 const [a,b,end]=({hop:[280,95,.145],glow:[530,1180,.52],no:[117,58,.14],wait:[480,230,.34],undo:[120,270,.18]})[kind]
 osc.type='sine';osc.frequency.setValueAtTime(a,t);osc.frequency.exponentialRampToValueAtTime(b,t+end)
 vol.gain.setValueAtTime(.001,t);vol.gain.exponentialRampToValueAtTime(.105,t+.009);vol.gain.exponentialRampToValueAtTime(.0001,t+end)
 osc.connect(vol).connect(audio.destination);osc.start(t);osc.stop(t+end+.01)
}
function s(){return history.at(-1)}
function count(){return history.length-1}
function left(){return l.stars.filter((v,j)=>!(s().lights>>j&1)).length}
function report(t){dirty=true;$('#message').textContent=t}
function tell(){
 if(s().trail[3]===l.arch)return 'The arch is open.'
 if(s().trail[1]===l.sun&&!left())return 'Your echo reaches the sun next turn. Enter the arch!'
 if(count()===0&&index===1)return 'The door is close. Wait once after the sun.'
 if(count()===0&&index===0)return 'Walk to the sun. Your echo follows three turns behind.'
 if(left())return 'Collect '+left()+' more '+(left()===1?'firefly':'fireflies')+' before entering the arch.'
 if(l.moon!==-1&&count()<4)return 'Step onto the blue bridge as your echo lands on the moon.'
 return 'Enter the arch as your echo lands on the sun.'
}
function update(){
 const [echo,,,fox]=s().trail
 $('#moves').textContent=pad(count())
 $('#undo').disabled=!count()
 $('#audio').setAttribute('aria-pressed',String(sound))
 const xy=n=>'column '+(n%7+1)+', row '+(1+Math.floor(n/7))
 const opts=Object.keys(dirs).filter(d=>move(l,s(),d)).join(', ')
 board.setAttribute('aria-label','Fox at '+xy(fox)+'. Echo at '+xy(echo)+'. Sun at '+xy(l.sun)+'. Arch at '+xy(l.arch)+'. Available moves '+opts+'.')
 aim=-1;report(tell())
}
function start(j){
 clearTimeout(fin);index=j;l=levels[index];history=[initial(l)];face=1;prev=null;last=-1000
 $('#n').textContent=pad(j+1);$('#name').textContent=l.title;update()
}
function undo(){
 clearTimeout(fin)
 if(!count())return
 prev=history.pop();last=performance.now();sfx('undo');update()
}
function open(id){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 $(id).showModal()
}
function finish(){
 const par=solve(l).length
 best[index]=Math.min(best[index]||Infinity,count());store()
 const done=levels.filter((_,i)=>best[i]).length
 $('#cleared').textContent=done===levels.length?'Home at last':count()===par?'A perfect crossing':'Across the water'
 $('#result').textContent=count()+' moves · Best '+best[index]+' · Shortest '+par+'\n'+done+' of 12 crossings complete'
 $('#advance').textContent=index===levels.length-1?'All crossings':'Next crossing →'
 fin=setTimeout(()=>open('#clear'),650)
}
function play(d){
 if(!l||$('dialog[open]')||s().trail[3]===l.arch)return
 const next=move(l,s(),d)
 if(!next){
  const tile=l.grid[s().trail[3]+dirs[d]]
  sfx('no')
  report(tile==='A'?(left()?'Catch every firefly first.':'Too soon or too late. Try waiting or undo a step.'):tile==='G'?'Cross three turns after stepping on the moon.':'Open water. Try another way.')
  return
 }
 prev=s();history.push(next);last=performance.now()
 if(d==='left'||d==='right')face=d==='left'?-1:1
 update()
 const win=next.trail[3]===l.arch
 sfx(win||next.lights!==prev.lights?'glow':d==='wait'?'wait':'hop')
 if(win)finish()
}
function menu(){
 const names=$('#levels');names.replaceChildren()
 levels.forEach((level,i)=>{
  const b=document.createElement('button')
  b.setAttribute('aria-current',String(i===index))
  b.textContent=pad(i+1)+'  '+level.title
  const score=document.createElement('span')
  if(best[i])score.textContent=(best[i]===solve(level).length?'✧ ':'✓ ')+best[i]
  b.append(score)
  b.onclick=()=>{$('#menu').close();start(i)}
  names.append(b)
 })
 $('#summary').textContent=levels.filter((v,i)=>best[i]).length+' / 12 complete · ✧ Shortest path'
 open('#menu')
}
function hint(){
 const d=solve(l,s())?.[0]
 if(!d)return report('No route from here. Undo a step or restart.')
 aim=s().trail[3]+dirs[d];report(d==='wait'?'Wait on this stone for one turn.':'Move one stone '+d+'.')
}
$('#wait').onclick=()=>play('wait')
$('#restart').onclick=()=>start(index)
$('#audio').onclick=()=>{sound=!sound;store();$('#audio').setAttribute('aria-pressed',String(sound));sfx('hop')}
$('#hint').onclick=hint
$('#undo').onclick=undo
$('#picker').onclick=menu
$('#help').onclick=()=>open('#guide')
$('#advance').onclick=()=>{$('#clear').close();if(index===levels.length-1)menu();else start(index+1)}
$('#replay').onclick=()=>{$('#clear').close();start(index)}
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close()
for(const b of document.querySelectorAll('[data-key]'))b.onclick=()=>play(b.dataset.key)
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||$('dialog[open]'))return
 const key=e.key.toLowerCase(),d=({arrowleft:'left',arrowright:'right',arrowup:'up',arrowdown:'down',w:'up',a:'left',s:'down',d:'right',' ':'wait'})[key]
 if(d||key==='r'||key==='z'){
  if(key===' '&&e.target.closest('button')&&e.target.matches(':focus-visible'))return
  e.preventDefault()
  if(e.repeat)return
  if(d)play(d)
  else if(key==='z')undo()
  else start(index)
 }
})
let startPt
board.onpointerdown=e=>{startPt=[e.clientX,e.clientY];board.setPointerCapture(e.pointerId)}
board.onpointercancel=()=>{startPt=null}
board.onpointerup=e=>{
 if(!startPt)return
 const dx=e.clientX-startPt[0],dy=e.clientY-startPt[1]
 startPt=null
 if(Math.hypot(dx,dy)>25)return play(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up')
 const box=board.getBoundingClientRect()
 const i=at(1400*(e.clientX-box.left)/box.width,960*(e.clientY-box.top)/box.height)
 if(i<0)return
 const d=arr.find(d=>s().trail[3]+dirs[d]===i)
 if(d)play(d)
 else if(i===s().trail[3])play('wait')
 else report('Tap a neighboring stone, or swipe to move.')
}
let frame=-Infinity
function paint(now){
 if(dirty||!reduced.matches&&now-frame>32){
  renderFrame(now)
  dirty=false
  frame=now
 }
 requestAnimationFrame(paint)
}
function renderFrame(now){
 const c=board.getContext('2d');c.clearRect(0,0,board.width,board.height)
 render(l,s(),prev,reduced.matches?0:now*.001,reduced.matches?1:Math.min(1,Math.max(0,(now-last)/215)),face,aim)
}
reduced.addEventListener('change',()=>{dirty=true})
start(0);requestAnimationFrame(paint)
