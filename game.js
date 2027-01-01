
"use strict";
let cards=funnyCards;
const app=document.querySelector("#app");let players=[],round=0,total=3,order=[],cursor=0,hands={},job="",usedJobs=[],deck=[],phase="setup",timerId=null,seconds=60;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function show(html){clearInterval(timerId);app.innerHTML=html;document.querySelector("#exit").hidden=false;window.scrollTo(0,0);app.focus({preventScroll:true})} document.querySelector("#exit").onclick=()=>{if(remoteControls){remoteControls.leave();return}if(phase==="setup"||phase==="finish"){menu();return}if(phase==="menu"){if(window.parent!==window)window.parent.location.hash="biblioteca";else menu();return}const quit=document.querySelector('#quit');quit.returnValue='';quit.onclose=()=>{if(quit.returnValue==='exit')setup()};quit.showModal()};
function setup(){phase="setup";show('<small>Party / 3–12 jogadores</small><h1>Funemployed<span>.</span></h1><p>Uma entrevista. Quatro cartas. Convence o recrutador.</p><section><h2>Nova partida</h2><label>Jogadores <select id="count">'+Array.from({length:10},(_,i)=>'<option>'+ (i+3)+'</option>').join("")+'</select></label><div id="names"></div><label>Baralho <select id="pack"><option value="funny">Engraçadas</option><option value="all">Tudo (+18)</option><option value="adult">Sem filtro (+18)</option></select></label><label>Rondas <select id="rounds"><option value="cycle">Uma volta completa</option><option value="double">Duas voltas completas</option></select></label><label>Tempo por entrevista <select id="seconds"><option value="60">60 segundos</option><option value="30">30 segundos</option><option value="90">90 segundos</option><option value="0">Sem limite</option></select></label><div class="actions"><button id="start">Começar</button></div><p id="error" role="alert"></p></section><section><h2>Como jogar</h2><p>Um recrutador anuncia a profissão. Cada candidato recebe quatro qualificações e improvisa a sua entrevista. O recrutador escolhe o vencedor, que recebe um ponto.</p></section>');const count=document.querySelector("#count");function names(){const old=[...document.querySelectorAll(".name")].map(x=>x.value);document.querySelector("#names").innerHTML=Array.from({length:+count.value},(_,i)=>'<label>Jogador '+(i+1)+'<input class="name" maxlength="24" value="'+esc(old[i]||"")+'" placeholder="Nome"></label>').join("")}count.onchange=names;names();document.querySelector("#start").onclick=()=>{let n=[...document.querySelectorAll(".name")].map(x=>x.value.trim());if(n.some(x=>!x)||new Set(n.map(x=>x.toLowerCase())).size!==n.length){document.querySelector("#error").textContent="Preenche nomes diferentes para todos os jogadores.";return}players=n.map(name=>({name,score:0}));const pack=document.querySelector("#pack").value;cards=pack==="funny"?funnyCards:pack==="adult"?adultCards:[...funnyCards,...adultCards];total=players.length*(document.querySelector("#rounds").value==="double"?2:1);seconds=+document.querySelector("#seconds").value;round=0;usedJobs=shuffle(jobs);players=shuffle(players);deck=shuffle(cards);nextRound()}}
function recruiter(){return round%players.length}
function nextRound(){if(round>=total){finish();return}job=usedJobs.pop();order=players.map((_,i)=>i).filter(i=>i!==recruiter());if(deck.length<order.length*4){const remaining=[...deck];deck=[...remaining,...shuffle(cards.filter(x=>!remaining.includes(x)))];}hands={};order.forEach(i=>hands[i]=deck.splice(0,4));cursor=0;pass()}
function heading(){return '<small>Ronda '+(round+1)+' / '+total+'</small><h1>'+esc(job)+'</h1><p>Recrutador: '+esc(players[recruiter()].name)+'</p>'}
function pass(){phase="pass";show(heading()+'<section><h2>Passa o dispositivo a '+esc(players[order[cursor]].name)+'</h2><p>As qualificações estão escondidas até estares pronto.</p><button id="reveal">Ver as minhas cartas</button></section>');document.querySelector("#reveal").onclick=interview}
function hand(values){
 return '<div class="handHead"><p>Marca cada qualificação à medida que a usas.</p><strong id="used" aria-live="polite">0 / 4</strong></div><div class="grid hand">'+values.map((c,i)=>'<button type="button" class="card" aria-pressed="false" data-number="0'+(i+1)+'">'+esc(c)+'</button>').join('')+'</div>';
}
function enableHand(){
 const buttons=[...app.querySelectorAll('.card')];
 for(const button of buttons)button.onclick=()=>{
  button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
  document.getElementById('used').textContent=buttons.filter(b=>b.getAttribute('aria-pressed')==='true').length+' / '+buttons.length;
 };
}
function startTimer(duration){
 const timer=document.getElementById('timer'),until=Date.now()+duration;
 function tick(){
  const t=Math.max(0,Math.ceil((until-Date.now())/1000));
  timer.textContent=duration===null?'∞':String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  if(t===0&&duration!==null){timer.classList.add('expired');clearInterval(timerId)}
 }
 if(duration>0)timerId=setInterval(tick,250);tick();
}
function interview(){
 phase='interview';
 show(heading()+'<section><div class="timer" id="timer" aria-label="Tempo restante"></div><h2>Entrevista de '+esc(players[order[cursor]].name)+'</h2>'+hand(hands[order[cursor]])+'<div class="actions"><button id="done">Terminar entrevista</button></div></section>');
 enableHand();startTimer(seconds?seconds*1000:null);
 document.querySelector('#done').onclick=()=>{cursor++;cursor<order.length?pass():judge()};
}
function judge(){phase="judge";show(heading()+'<section><h2>Quem fica com o emprego?</h2><p>O recrutador escolhe um candidato.</p><div class="grid">'+order.map(i=>'<button class="secondary pick" data-i="'+i+'">'+esc(players[i].name)+'</button>').join("")+'</div></section>');document.querySelectorAll(".pick").forEach(b=>b.onclick=()=>{if(phase!=="judge")return;phase="result";const i=+b.dataset.i;players[i].score++;show(heading()+'<section class="winner"><small>Contratado!</small><h2>'+esc(players[i].name)+'</h2>'+scores()+'<div class="actions"><button id="next">'+(round+1===total?"Ver resultados":"Próxima ronda")+'</button></div></section>');document.querySelector("#next").onclick=()=>{round++;nextRound()}})}
function scores(){return [...players].sort((a,b)=>b.score-a.score).map(p=>'<div class="score"><span>'+esc(p.name)+'</span><strong>'+p.score+'</strong></div>').join("")}
function finish(){phase="finish";let max=Math.max(...players.map(p=>p.score));show('<small>Fim da partida</small><h1>'+players.filter(p=>p.score===max).map(p=>esc(p.name)).join(" &amp; ")+'</h1><section><h2>Classificação final</h2>'+scores()+'<div class="actions"><button id="restart">Nova partida</button></div></section>');document.querySelector("#restart").onclick=setup}
document.querySelector('#accountPreview').onclick=()=>document.querySelector('#identity').showModal();
document.querySelector("#help").onclick=()=>document.querySelector("#rules").showModal();

let remoteControls=null;
function menu(){
 phase='menu';remoteControls=null;
 show('<div class="intro"><small>Party / Entrevistas</small><h1>Funemployed<span>.</span></h1><p>Quatro qualificações. Uma vaga. Convence o recrutador.</p></div><div class="modes"><h2>Escolhe o modo</h2><p>3–12 jogadores · Uma entrevista de cada vez.</p><div class="choices"><button class="choice" id="local"><svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg><strong>Local.</strong><span>Um dispositivo</span></button><button class="choice" id="playOnline"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3Q4 12 12 21Q20 12 12 3"/></svg><strong>Online.</strong><span>Sala privada</span></button></div></div>');
 document.getElementById('local').onclick=setup;
 document.getElementById('playOnline').onclick=()=>{
  if(!window.openGameRoom){location.href='https://buedaedgy.pages.dev/#biblioteca/funemployed/sala';return}
  window.openGameRoom('funemployed',onlineInterview,menu);
 };
}
function onlineInterview(d,controls){
 remoteControls=controls;phase='online';
 players=d.players.map((p,i)=>({name:p.name,score:d.scores[i]}));
 const name=i=>esc(players[i].name),mine=d.current===d.side,judge=d.judge===d.side;
 const intro='<small>Ronda '+(d.round+1)+' / '+(d.rounds??players.length)+'</small><h1>'+esc(d.job)+'</h1><p>Recrutador · '+name(d.judge)+'</p>';
 const act=(action,data={})=>controls.send('action',{action,...data});
 const pitches=Object.entries(d.pitches).map(([i,text])=>'<div class="pitch"><strong>'+name(i)+'</strong><p>'+esc(text||'Apresentação oral')+'</p>'+(judge&&d.phase==='judge'?'<button data-hire="'+i+'">Contratar '+name(i)+'</button>':'')+'</div>').join('');
 if(d.phase==='interview'){
  show(intro+'<section><div class="timer" id="timer"></div><h2>'+ (mine?'É a tua vez':'Entrevista de '+name(d.current))+'</h2>'+(mine?hand(d.hand)+'<label>Apresentação por escrito ou em voz alta<textarea maxlength="500" placeholder="Porque mereces este emprego?"></textarea></label><button id="done">Terminar entrevista</button>':'<p>Aguarda que o candidato termine a apresentação.</p>')+'</section>'+pitches);
  startTimer(Math.max(0,d.deadline-d.serverNow));
  if(mine){enableHand();document.getElementById('done').onclick=()=>act('submit',{text:app.querySelector('textarea').value})}
 }else if(d.phase==='judge'){
  show(intro+'<section><h2>'+(judge?'Quem fica com o emprego?':'O recrutador está a decidir.')+'</h2>'+pitches+'</section>');
  app.querySelectorAll('[data-hire]').forEach(b=>b.onclick=()=>act('pick',{index:Number(b.dataset.hire)}));
 }else{
  const end=d.phase==='end',best=Math.max(...d.scores);
  show(intro+'<section><small>Contratado · '+name(d.hired)+'</small><h2>'+(end?'Vitória · '+players.filter(p=>p.score===best).map(p=>esc(p.name)).join(' e '):'Classificação')+'</h2>'+scores()+((end?d.host:judge)?'<button id="next">'+(end?'Nova partida':'Próxima ronda')+'</button>':'<p>A aguardar a próxima partida ou ronda.</p>')+'</section>');
  const next=document.getElementById('next');if(next)next.onclick=()=>end?controls.send('restart'):act('next');
 }
}
menu();
