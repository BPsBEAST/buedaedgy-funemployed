import test from "node:test";
import assert from "node:assert/strict";
import {startGame,act,view} from "./engine.mjs";
const roster=Array.from({length:12},(_,i)=>({id:"p"+i,name:"Player "+i}));
const jobs=Array.from({length:24},(_,i)=>"Job "+i);
const cards=Array.from({length:60},(_,i)=>"Card "+i);
test("complete games for all supported sizes and cycles",()=>{
 for(let n=3;n<=12;n++)for(const cycles of [1,2]){
 let s=startGame(roster.slice(0,n),jobs,cards,cycles);
 const recruiters=new Map();
 while(s.phase!=="finish"){
 recruiters.set(s.recruiter,(recruiters.get(s.recruiter)||0)+1);
 assert.equal(new Set(Object.values(s.hands).flat()).size,(n-1)*4);
 while(s.phase==="interview"){
 const id=s.order[s.cursor];
 assert.equal(view(s,id).hand.length,4);
 for(const p of s.players.filter(p=>p.id!==id))assert.deepEqual(view(s,p.id).hand,[]);
 assert.throws(()=>act(s,s.recruiter,{type:"done",revision:s.revision}));
 s=act(s,id,{type:"done",revision:s.revision});
 }
 assert.throws(()=>act(s,s.recruiter,{type:"hire",candidate:s.recruiter,revision:s.revision}));
 s=act(s,s.recruiter,{type:"hire",candidate:s.order[0],revision:s.revision});
 assert.throws(()=>act(s,s.recruiter,{type:"hire",candidate:s.order[0],revision:s.revision}));
 s=act(s,s.recruiter,{type:"next",revision:s.revision});
 }
 assert.equal(s.players.reduce((sum,p)=>sum+p.score,0),n*cycles);
 assert.equal(recruiters.size,n);assert.ok([...recruiters.values()].every(x=>x===cycles));
 }
});
test("stale actions and outsiders rejected",()=>{const s=startGame(roster.slice(0,3),jobs,cards);assert.throws(()=>act(s,s.order[0],{type:"done",revision:-1}));assert.throws(()=>view(s,"outsider"));assert.throws(()=>act(s,"outsider",{type:"done",revision:0}));assert.equal(s.revision,0)});
