import {test} from 'node:test'
import assert from 'node:assert/strict'
import {initial,levels,move,solve} from './rules.mjs'
import {at,center} from './paint.mjs'
const pars=[6,7,14,11,9,15,17,17,22,19,21,22]
for (const [i,l] of levels.entries())test(l.title+' is solvable at par',()=>{
 const steps=solve(l)
 assert.equal(steps.length,pars[i])
 let s=initial(l)
 const path=[l.start]
 for(const step of steps){
  const before=s.trail.slice()
  const next=move(l,s,step)
  assert.ok(next)
  assert.deepEqual(s.trail,before)
  path.push(next.trail[3])
  assert.equal(next.trail[0],path[Math.max(0,path.length-4)])
  if(l.grid[next.trail[3]]==='G')assert.equal(next.trail[0],l.moon)
  s=next
 }
 assert.equal(s.trail[3],l.arch);assert.equal(s.trail[0],l.sun)
 assert.equal(s.lights,l.all);assert.equal(move(l,s,'wait'),null)
})
test('blocked arch, unlit bridge, open water, wrapping and missing light',()=>{
 assert.equal(move(levels[0],{trail:[0,0,0,5],lights:0},'right'),null)
 assert.equal(move(levels[3],{trail:[0,0,0,17],lights:0},'up'),null)
 assert.equal(move(levels[0],initial(levels[0]),'down')?.trail[3],23)
 assert.equal(move(levels[0],initial(levels[0]),'constructor'),null)
 assert.equal(move(levels[0],{trail:[0,0,0,2],lights:0},'right'),null)
 assert.equal(move(levels[0],{trail:[0,0,0,13],lights:0},'right'),null)
 assert.equal(move(levels[2],{trail:[0,levels[2].sun,0,5],lights:1},'right'),null)
 for(let i=0;i<28;i++)assert.equal(at(...center(i)),i)
})
