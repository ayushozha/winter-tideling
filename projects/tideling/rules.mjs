// Both the hint system and the game use this turn transition.
export const dirs={right:1,up:-7,left:-1,down:7,wait:0}
const fields=[
 ['The shallows',  '...#..A','.#..S..','..F.#..','.....#.'],
 ['A still moment','.#..S.A','..##..#','..F..#.','.....#.'],
 ['Two lights',    '...#..A','..#.S.#','F.....*','.#.*#..'],
 ['Moon bridge',   '..#..SA','..#G#..','F.M.###','..####.'],
 ['The narrows',   '...#..A','..#G.S.','FM..###','..#.###'],
 ['Low water',     '.*..#.A','..##S..','#.FG...','..M#.##'],
 ['Twilight',      'A..#..*','..SG...','.*.#M.F','..##..#'],
 ['Mirror pool',   '*..G..A','.#M##.S','F.##.*.','...#..#'],
 ['Firelight',     '*#.A#..','..S#...','F#..G.*','..#.M..'],
 ['Drowned stair', 'A..#..*','S.GM.#.','..#..F.','*.#..#.'],
 ['Broken halo',   '.*.G..*','.#M#S..','..F.#.A','.*##..#'],
 ['Morning star',  '*..G.S.','.#M##.A','*.#..*.','F.##..*']
]
export const levels=fields.map(([title,...rows])=>{
 const grid=rows.join(''), stars=Array.from(grid,(tile,i)=>tile==='*'?i:-1).filter(i=>i>=0)
 if(rows.some(r=>r.length!==7)||grid.length!==28)throw Error(title)
 return {title,grid,stars,all:(1<<stars.length)-1,start:grid.indexOf('F'),sun:grid.indexOf('S'),arch:grid.indexOf('A'),moon:grid.indexOf('M')}
})
export function initial(level){return {trail:Array(4).fill(level.start),lights:0}}
export function move(l,s,d){
 if(!(Object.hasOwn(dirs,d))||s.trail[3]===l.arch)return null
 const [a,b,c,fox]=s.trail,next=fox+dirs[d]
 if(!l.grid[next]||l.grid[next]==='#'||Math.abs(next%7-fox%7)>1)return null
 if(l.grid[next]==='G'&&b!==l.moon)return null
 if(next===l.arch&&(b!==l.sun||s.lights!==l.all))return null
 const j=l.stars.indexOf(next)
 return {trail:[b,c,fox,next],lights:s.lights|(j>=0?1<<j:0)}
}
export function solve(l,start=initial(l)){
 const queue=[[start,[]]], seen=new Set()
 for(let i=0;i<queue.length;i++){
  const [s,steps]=queue[i], key=s.trail.join(',')+':'+s.lights
  if(seen.has(key))continue
  if(s.trail[3]===l.arch)return steps
  seen.add(key)
  for(const d of Object.keys(dirs)){
   const next=move(l,s,d)
   if(next)queue.push([next,[...steps,d]])
  }
 }
 return null
}
