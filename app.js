const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const state={players:[],mode:'classic',category:'Soft',deck:[],custom:[],currentCard:null,turn:0,theme:'neon',sipMin:2,sipMax:7,shotInterval:null};
const DECKS = {"Soft": [{"q": "Complimente {player} (sincèrement) #1", "s": 1}, {"q": "Complimente {player} (sincèrement) #2", "s": 1}, {"q": "Complimente {player} (sincèrement) #3", "s": 1}, {"q": "Complimente {player} (sincèrement) #4", "s": 1}, {"q": "Complimente {player} (sincèrement) #5", "s": 1}, {"q": "Complimente {player} (sincèrement) #6", "s": 1}, {"q": "Complimente {player} (sincèrement) #7", "s": 1}, {"q": "Complimente {player} (sincèrement) #8", "s": 1}, {"q": "Complimente {player} (sincèrement) #9", "s": 1}, {"q": "Complimente {player} (sincèrement) #10", "s": 1}, {"q": "Complimente {player} (sincèrement) #11", "s": 1}, {"q": "Complimente {player} (sincèrement) #12", "s": 1}, {"q": "Complimente {player} (sincèrement) #13", "s": 1}, {"q": "Complimente {player} (sincèrement) #14", "s": 1}, {"q": "Complimente {player} (sincèrement) #15", "s": 1}, {"q": "Complimente {player} (sincèrement) #16", "s": 1}, {"q": "Complimente {player} (sincèrement) #17", "s": 1}, {"q": "Complimente {player} (sincèrement) #18", "s": 1}, {"q": "Complimente {player} (sincèrement) #19", "s": 1}, {"q": "Complimente {player} (sincèrement) #20", "s": 1}, {"q": "Complimente {player} (sincèrement) #21", "s": 1}, {"q": "Complimente {player} (sincèrement) #22", "s": 1}, {"q": "Complimente {player} (sincèrement) #23", "s": 1}, {"q": "Complimente {player} (sincèrement) #24", "s": 1}, {"q": "Complimente {player} (sincèrement) #25", "s": 1}, {"q": "Complimente {player} (sincèrement) #26", "s": 1}, {"q": "Complimente {player} (sincèrement) #27", "s": 1}, {"q": "Complimente {player} (sincèrement) #28", "s": 1}, {"q": "Complimente {player} (sincèrement) #29", "s": 1}, {"q": "Complimente {player} (sincèrement) #30", "s": 1}, {"q": "Complimente {player} (sincèrement) #31", "s": 1}, {"q": "Complimente {player} (sincèrement) #32", "s": 1}, {"q": "Complimente {player} (sincèrement) #33", "s": 1}, {"q": "Complimente {player} (sincèrement) #34", "s": 1}, {"q": "Complimente {player} (sincèrement) #35", "s": 1}, {"q": "Complimente {player} (sincèrement) #36", "s": 1}, {"q": "Complimente {player} (sincèrement) #37", "s": 1}, {"q": "Complimente {player} (sincèrement) #38", "s": 1}, {"q": "Complimente {player} (sincèrement) #39", "s": 1}, {"q": "Complimente {player} (sincèrement) #40", "s": 1}, {"q": "Complimente {player} (sincèrement) #41", "s": 1}, {"q": "Complimente {player} (sincèrement) #42", "s": 1}, {"q": "Complimente {player} (sincèrement) #43", "s": 1}, {"q": "Complimente {player} (sincèrement) #44", "s": 1}, {"q": "Complimente {player} (sincèrement) #45", "s": 1}, {"q": "Complimente {player} (sincèrement) #46", "s": 1}, {"q": "Complimente {player} (sincèrement) #47", "s": 1}, {"q": "Complimente {player} (sincèrement) #48", "s": 1}, {"q": "Complimente {player} (sincèrement) #49", "s": 1}, {"q": "Complimente {player} (sincèrement) #50", "s": 1}], "Hot": [{"q": "Phrase de drague (soft) pour {player} #1", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #2", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #3", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #4", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #5", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #6", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #7", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #8", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #9", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #10", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #11", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #12", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #13", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #14", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #15", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #16", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #17", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #18", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #19", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #20", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #21", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #22", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #23", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #24", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #25", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #26", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #27", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #28", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #29", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #30", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #31", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #32", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #33", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #34", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #35", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #36", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #37", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #38", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #39", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #40", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #41", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #42", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #43", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #44", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #45", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #46", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #47", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #48", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #49", "s": 2}, {"q": "Phrase de drague (soft) pour {player} #50", "s": 2}], "Ultra": [{"q": "Défi audacieux mais respectueux pour {player} #1", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #2", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #3", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #4", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #5", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #6", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #7", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #8", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #9", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #10", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #11", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #12", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #13", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #14", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #15", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #16", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #17", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #18", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #19", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #20", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #21", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #22", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #23", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #24", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #25", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #26", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #27", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #28", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #29", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #30", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #31", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #32", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #33", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #34", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #35", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #36", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #37", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #38", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #39", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #40", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #41", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #42", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #43", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #44", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #45", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #46", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #47", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #48", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #49", "s": 3}, {"q": "Défi audacieux mais respectueux pour {player} #50", "s": 3}], "Custom": []};
const els={
  themeSelect:$('#themeSelect'), installBtn:$('#installBtn'), resetBtn:$('#resetBtn'),
  playerName:$('#playerName'), playerAvatar:$('#playerAvatar'), addPlayerBtn:$('#addPlayerBtn'), autoTeamsBtn:$('#autoTeamsBtn'),
  playersList:$('#playersList'), teamsRow:$('#teamsRow'), teamA:$('#teamA'), teamB:$('#teamB'),
  modeButtons:$$('#modes [data-mode]'), catButtons:$$('#cats [data-cat]'),
  customText:$('#customText'), addCustomBtn:$('#addCustomBtn'),
  nowPlaying:$('#nowPlaying'), drawBtn:$('#drawBtn'), doneBtn:$('#doneBtn'), refuseBtn:$('#refuseBtn'),
  cardFlip:$('#cardFlip'), cardText:$('#cardText'), cardMeta:$('#cardMeta'), scoreBoard:$('#scoreBoard'),
  minigamesBtn:$('#minigamesBtn'), dlgMinigames:$('#dlgMinigames'), closeMinigames:$('#closeMinigames'),
  spinBottle:$('#spinBottle'), bottle:$('#bottle'), bottleResult:$('#bottleResult'),
  rpsBtns:$$('.rps-btn'), rpsResult:$('#rpsResult'), musicGage:$('#musicGage'),
  fx:$('#fx'), shotEvery:$('#shotEvery'), shotStart:$('#shotStart'), shotStop:$('#shotStop'),
  endGameBtn:$('#endGameBtn'), dlgStats:$('#dlgStats'), statsBody:$('#statsBody'), closeStats:$('#closeStats')
};

function save(){localStorage.setItem('vnoobs_anim', JSON.stringify({...state, deck:[], currentCard:null}))}
function load(){try{Object.assign(state, JSON.parse(localStorage.getItem('vnoobs_anim')||'{}'));}catch(e){}}

const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]};return a;};
const sample=arr=>arr.length?arr[rand(0,arr.length-1)]:null;

function ensureDeck(){ const c=state.category; state.deck = shuffle([...(DECKS[c]||[]), ...(c==='Custom'?state.custom:[])]); }
function currentPlayer(){ return state.players.length?state.players[state.turn % state.players.length]:null; }
function formatCard(text){
  const idx = state.turn % Math.max(1,state.players.length);
  const other = ()=> state.players.length>1 ? state.players[(idx+1)%state.players.length].name : 'un joueur';
  const second = ()=> state.players.length>2 ? state.players[(idx+2)%state.players.length].name : 'un autre joueur';
  const a = state.players.filter(p=>p.team==='A').map(p=>p.name).join(', ')||'Équipe A';
  const b = state.players.filter(p=>p.team==='B').map(p=>p.name).join(', ')||'Équipe B';
  return text.replaceAll('{player}', other()).replaceAll('{player2}', second()).replaceAll('{teamA}',a).replaceAll('{teamB}',b);
}

// Players
function renderPlayers(){
  els.playersList.innerHTML = state.players.map((p,i)=>`
    <div class="chip"><span>${p.avatar||'🎲'}</span><strong>${p.name}</strong>
    <small style="color:var(--muted)">${p.team?('• '+p.team):''}</small>
    <button class="x" data-rm="${i}">✖</button></div>`).join('');
  els.playersList.querySelectorAll('[data-rm]').forEach(b=> b.onclick=()=>{ state.players.splice(+b.dataset.rm,1); save(); renderPlayers(); renderScore(); renderNow(); });
  const a=state.players.filter(p=>p.team==='A'), b=state.players.filter(p=>p.team==='B');
  els.teamsRow.classList.toggle('hidden', !(a.length||b.length));
  els.teamA.innerHTML = a.map(p=>`<span class="pill">${p.avatar||'🎲'} ${p.name}</span>`).join('');
  els.teamB.innerHTML = b.map(p=>`<span class="pill">${p.avatar||'🎲'} ${p.name}</span>`).join('');
}
function addPlayer(){
  const name=els.playerName.value.trim(); if(!name) return toast('Entre un prénom');
  const avatar=els.playerAvatar.value.trim()||'🎲';
  state.players.push({name, avatar, score:0, drinks:0, refusals:0, spicy:0, team:null});
  els.playerName.value=''; els.playerAvatar.value=''; save(); renderPlayers(); renderScore(); renderNow();
}
function autoTeams(){ shuffle(state.players).forEach((p,i)=> p.team=(i%2===0)?'A':'B'); save(); renderPlayers(); }

// Modes & Cats
function setMode(m){ state.mode=m; save(); els.modeButtons.forEach(b=> b.classList.toggle('active', b.dataset.mode===m)); renderNow(); }
function setCategory(c){ state.category=c; save(); els.catButtons.forEach(b=> b.classList.toggle('active', b.dataset.cat===c)); ensureDeck(); renderNow(); }
function prettyMode(){ return state.mode==='classic'?'Classique':state.mode==='duo'?'Duo ❤️':'Équipe 🥂'; }

// Card
function drawCard(){
  const p=currentPlayer(); if(!p){ toast('Ajoute des joueurs'); return; }
  if(!state.deck.length) ensureDeck();
  const card = state.deck.shift(); state.currentCard = card;
  const sips = rand(state.sipMin,state.sipMax);
  let text = formatCard(card.q);
  if(state.mode==='duo' && !text.includes('{player2}')) text += ' (Duo avec {player2})';
  if(state.mode==='team' && !text.includes('{teamB}')) text += ' (Défie {teamB})';
  text = formatCard(text);
  els.cardText.textContent = text;
  els.cardMeta.textContent = '(Refus = '+sips+' gorgées)';
  els.cardFlip.classList.remove('flip'); void els.cardFlip.offsetWidth; els.cardFlip.classList.add('flip');
  if(state.category==='Ultra') p.spicy += 1;
  confettiBurst(state.category);
  beep(90);
  state._lastSips = sips;
}
function validateCard(){
  if(!state.currentCard){ drawCard(); return; }
  const i = state.turn % state.players.length;
  const p = state.players[i];
  const gain = Math.max(1, state.currentCard.s||1);
  p.score += gain; state.turn++; state.currentCard=null; renderScore(); renderNow(); save();
  toast('+'+gain+' pt pour '+p.name+' ✨');
}
function refuseCard(){
  if(!state.currentCard) return;
  const i = state.turn % state.players.length;
  const p = state.players[i];
  const pen = state._lastSips || rand(state.sipMin,state.sipMax);
  p.score -= pen; p.drinks += pen; p.refusals += 1;
  state.turn++; state.currentCard=null; renderScore(); renderNow(); save();
  toast(p.name+' refuse → -'+pen+' pts et '+pen+' gorgées 🍻');
}

function renderNow(){
  const p=currentPlayer();
  els.nowPlaying.textContent = p ? 'À '+(p.avatar||'🎲')+' '+p.name+' de jouer • Mode: '+prettyMode()+' • Cat: '+state.category : 'Ajoute des joueurs 👇';
}
function renderScore(){ els.scoreBoard.innerHTML = state.players.map(p=>'<div class="tile"><span>'+(p.avatar||'🎲')+' '+p.name+'</span><strong>'+p.score+'</strong></div>').join(''); }

// Mini-games
function openMinigames(){ els.dlgMinigames.showModal(); }
function closeMinigames(){ els.dlgMinigames.close(); }
function spinBottle(){
  if(!state.players.length){ els.bottleResult.textContent='Ajoute des joueurs.'; return; }
  const rot = rand(720,1440);
  els.bottle.style.transition='transform 1.2s cubic-bezier(.2,.8,.2,1)';
  els.bottle.style.transform='rotate('+rot+'deg)';
  setTimeout(()=>{ const p=sample(state.players); els.bottleResult.textContent='👉 '+(p.avatar||'🎲')+' '+p.name; },1200);
}
function rps(choice){
  const opts=['rock','paper','scissors']; const bot=opts[rand(0,2)];
  let msg='Toi: '+choice+' • Bot: '+bot+' → ';
  if(choice===bot) msg+='Égalité !';
  else if((choice==='rock'&&bot==='scissors')||(choice==='paper'&&bot==='rock')||(choice==='scissors'&&bot==='paper')) msg+='Tu gagnes ! +1 pt';
  else msg+='Perdu ! Bois 1';
  els.rpsResult.textContent = msg;
  const p=currentPlayer(); if(!p) return;
  if(msg.includes('gagnes')) p.score+=1; if(msg.includes('Bois 1')) p.drinks+=1;
  renderScore(); save();
}
function musicGage(){ beep(500); toast('3… 2… 1… Chante !'); }

// Shot timer
function shotStart(){
  const mins = Math.max(1, parseInt(els.shotEvery.value||'3',10));
  if(state.shotInterval) clearInterval(state.shotInterval);
  state.shotInterval = setInterval(()=>{ toast('⏱️ Shot Time ! Tout le monde boit 1 🍻'); confettiBurst('Ultra'); }, mins*60*1000);
  toast('Shot timer ON');
}
function shotStop(){ if(state.shotInterval){ clearInterval(state.shotInterval); state.shotInterval=null; toast('Shot timer OFF'); }}

// Confetti FX
const fx=els.fx, ctx=fx.getContext('2d'); let particles=[];
function confettiBurst(cat){
  const colors = cat==='Soft'?['#ffffff','#d1d5ff']:cat==='Hot'?['#ff4db2','#ffd1f0']:['#ffb703','#ffd166'];
  for(let i=0;i<70;i++){ particles.push({x:Math.random()*innerWidth,y:-10,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,size:3+Math.random()*5,c:colors[rand(0,colors.length-1)],life:70+rand(0,30)})}
}
function fxTick(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  particles.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy*=0.995; p.life--; ctx.globalAlpha=Math.max(0,Math.min(1,p.life/80)); ctx.fillStyle=p.c; ctx.fillRect(p.x,p.y,p.size,p.size); });
  particles = particles.filter(p=> p.life>0 && p.y<innerHeight+20);
  requestAnimationFrame(fxTick);
}
function fxResize(){ fx.width=innerWidth; fx.height=innerHeight; }
addEventListener('resize', fxResize); fxResize(); fxTick();

// Audio blip
function beep(ms=120){ try{ const ctx=new (window.AudioContext||window.webkitAudioContext)(); const o=ctx.createOscillator(), g=ctx.createGain(); o.type='triangle'; o.frequency.value=660; o.connect(g); g.connect(ctx.destination); g.gain.value=.045; o.start(); setTimeout(()=>{o.stop();ctx.close()},ms);}catch(e){} }

// Stats
function endGame(){
  const sorted=[...state.players].sort((a,b)=>b.score-a.score);
  const king=sorted[0]; const drinks=[...state.players].sort((a,b)=>b.drinks-a.drinks)[0];
  const refusals=[...state.players].sort((a,b)=>b.refusals-a.refusals)[0];
  const spicy=[...state.players].sort((a,b)=>b.spicy-a.spicy)[0];
  let html='';
  if(king) html+='<p>👑 Roi/Reine: <strong>'+(king.avatar||'🎲')+' '+king.name+'</strong> ('+king.score+' pts)</p>';
  if(drinks) html+='<p>🍻 Plus hydraté: <strong>'+(drinks.avatar||'🎲')+' '+drinks.name+'</strong> ('+drinks.drinks+' gorgées)</p>';
  if(refusals) html+='<p>🙅 Plus de refus: <strong>'+(refusals.avatar||'🎲')+' '+refusals.name+'</strong> ('+refusals.refusals+')</p>';
  if(spicy) html+='<p>🔥 Plus spicy: <strong>'+(spicy.avatar||'🎲')+' '+spicy.name+'</strong> ('+spicy.spicy+')</p>';
  els.statsBody.innerHTML = html || '<p>Aucune donnée.</p>';
  els.dlgStats.showModal();
}

// Theme + PWA
function themeApply(){ document.body.classList.remove('theme-neon','theme-tropical','theme-gold'); document.body.classList.add('theme-'+state.theme); }
let deferredPrompt=null; addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;els.installBtn.style.display='inline-block';});

// Reset
function resetAll(){ if(!confirm('Tout réinitialiser ?')) return; localStorage.removeItem('vnoobs_anim'); location.reload(); }

// Bindings
els.addPlayerBtn.onclick=addPlayer; els.autoTeamsBtn.onclick=autoTeams;
els.modeButtons.forEach(b=> b.onclick=()=>setMode(b.dataset.mode));
els.catButtons.forEach(b=> b.onclick=()=>setCategory(b.dataset.cat));
els.addCustomBtn.onclick=()=>{ const t=els.customText.value.trim(); if(!t) return; state.custom.push({q:t,s:2}); els.customText.value=''; save(); toast('Ajouté à Custom'); };
els.drawBtn.onclick=drawCard; els.doneBtn.onclick=validateCard; els.refuseBtn.onclick=refuseCard;
els.minigamesBtn.onclick=openMinigames; els.closeMinigames.onclick=closeMinigames;
els.spinBottle.onclick=spinBottle; els.rpsBtns.forEach(b=> b.onclick=()=>rps(b.dataset.rps)); els.musicGage.onclick=musicGage;
els.endGameBtn.onclick=endGame; els.closeStats.onclick=()=>els.dlgStats.close();
els.resetBtn.onclick=resetAll;
els.themeSelect.onchange=()=>{ state.theme=els.themeSelect.value; save(); themeApply(); };
els.installBtn.onclick=async()=>{ if(!deferredPrompt) return; deferredPrompt.prompt(); deferredPrompt=null; els.installBtn.style.display='none'; };

// Startup
addEventListener('DOMContentLoaded', ()=>{
  setTimeout(()=>{ document.getElementById('splash').style.opacity='0'; setTimeout(()=>{
    document.getElementById('splash').style.display='none'; document.getElementById('app').classList.remove('hidden');
  }, 300); }, 1200);

  load(); els.themeSelect.value=state.theme||'neon'; themeApply();
  renderPlayers(); renderScore(); ensureDeck(); renderNow();
});

// Toast
let toastEl=null; function toast(msg){ if(!toastEl){ toastEl=document.getElementById('toast'); } toastEl.textContent=msg; toastEl.style.opacity=1; setTimeout(()=>toastEl.style.opacity=0,1400); }
