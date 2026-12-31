// Pure authoritative game state. No browser or database dependencies.
export function shuffle(items, random=Math.random){
 const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
function requireRule(ok,message){if(!ok)throw new Error(message)}
export function startGame(roster, jobs, cards, cycles=1, random=Math.random){
 requireRule(Array.isArray(roster)&&roster.length>=3&&roster.length<=12,"Invalid roster");
 requireRule(roster.every(p=>typeof p.id==="string"&&p.id&&typeof p.name==="string"&&p.name.trim()),"Invalid player");
 requireRule(new Set(roster.map(p=>p.id)).size===roster.length,"Duplicate player");
 requireRule([1,2].includes(cycles),"Invalid cycles");
 requireRule(new Set(jobs).size>=roster.length*cycles,"Insufficient jobs");
 requireRule(new Set(cards).size>=4*(roster.length-1),"Insufficient cards");
 const s={players:shuffle(roster.map(p=>({id:p.id,name:p.name,score:0})),random),round:0,total:roster.length*cycles,jobs:shuffle([...new Set(jobs)],random),pool:[...new Set(cards)],deck:shuffle([...new Set(cards)],random),phase:"interview",revision:0};
 return deal(s,random);
}
function deal(s,random){
 s.recruiter=s.players[s.round%s.players.length].id;
 s.order=s.players.filter(p=>p.id!==s.recruiter).map(p=>p.id);
 s.job=s.jobs.pop();s.cursor=0;s.winner=null;s.phase="interview";s.hands=Object.create(null);
 const need=s.order.length*4;
 if(s.deck.length<need)s.deck.push(...shuffle(s.pool.filter(c=>!s.deck.includes(c)),random));
 for(const id of s.order)s.hands[id]=s.deck.splice(0,4);
 return s;
}
export function act(state,actor,action,random=Math.random){
 requireRule(state.players.some(p=>p.id===actor),"Unknown player");
 requireRule(action&&action.revision===state.revision,"Stale action");
 const s=JSON.parse(JSON.stringify(state));
 if(action.type==="done"){
  requireRule(s.phase==="interview"&&s.order[s.cursor]===actor,"Not your interview");
  s.cursor++;if(s.cursor===s.order.length)s.phase="judge";
 }else if(action.type==="hire"){
  requireRule(s.phase==="judge"&&actor===s.recruiter,"Not the recruiter");
  requireRule(s.order.includes(action.candidate),"Invalid candidate");
  s.players.find(p=>p.id===action.candidate).score++;s.winner=action.candidate;s.phase="result";
 }else if(action.type==="next"){
  requireRule(s.phase==="result"&&actor===s.recruiter,"Cannot advance");
  s.round++;if(s.round===s.total){s.phase="finish";s.hands={};s.job=null;s.order=[];s.cursor=0}else deal(s,random);
 }else throw new Error("Unknown action");
 s.revision++;return s;
}
export function view(state,actor){
 requireRule(state.players.some(p=>p.id===actor),"Unknown player");
 return {players:state.players.map(p=>({...p})),round:state.round,total:state.total,job:state.job,recruiter:state.recruiter,active:state.phase==="interview"?state.order[state.cursor]:null,phase:state.phase,winner:state.winner,revision:state.revision,hand:state.phase==="interview"&&state.order[state.cursor]===actor?[...state.hands[actor]]:[]};
}
