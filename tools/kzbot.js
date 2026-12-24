const KZ=require('../app/src/main/assets/www/js/kzcore.js'); global.KZ=KZ; const M=require('../app/src/main/assets/www/js/kzmeta.js'); let cupW=0,cupN=0,lgW=0,lgN=0,lgR=0;
function best(B){ const pm=B.p[B.pi], f=B.e[B.ei]; let bi=0,bs=-1; pm.moves.forEach((m,i)=>{const mv=KZ.MOVES[m.id]; if(m.pp<=0)return; const s=(mv.p||8)*KZ.effAll(mv.t,KZ.SP[f.sp].t)*(KZ.SP[pm.sp].t.includes(mv.t)?1.5:1); if(s>bs){bs=s;bi=i}}); return bi; }
function bestSwap(B){ const f=B.e[B.ei]; let bi=-1,bs=-1; B.p.forEach((m,i)=>{ if(m.hp<=0)return; const s=m.lv*Math.max(...m.moves.map(x=>{const mv=KZ.MOVES[x.id]; return (mv.p||0)*KZ.effAll(mv.t,KZ.SP[f.sp].t)*(KZ.SP[m.sp].t.includes(mv.t)?1.5:1)}))/ Math.max(0.5,KZ.effAll(KZ.SP[f.sp].t[0],KZ.SP[m.sp].t)); if(s>bs){bs=s;bi=i}}); return bi; }
function fight(B,potions){ let n=0; while(!B.over&&n++<300){ const pm=B.p[B.pi]; let ev;
  if(pm.hp<pm.maxhp*0.3 && potions>0){ potions--; ev=KZ.turn(B,{k:'item',item:'potion',amt:Math.floor(pm.maxhp*0.6)}); }
  else ev=KZ.turn(B,{k:'move',i:best(B)});
  ev.forEach(e=>{ if(e.t==='evolve') KZ.evolve(B.p[e.i]); if(e.t==='needswap'){ B.pi=bestSwap(B); B.part[B.pi]=1;} if(e.t==='swap'&&e.side==='e'){ const s=bestSwap(B); if(s!==B.pi&&s>=0){B.pi=s;B.part[s]=1;} } }); } return B.over; }
let wins=0;
for (const seed of [1,2,3]) for (const st of [0,1,2]) {
const r=KZ.rng(seed*10+st); let party=[KZ.make(KZ.STARTERS()[st],5,r)]; const res=[];
for(let isle=0;isle<15;isle++){
  for(let w=0;w<22;w++){ const f=KZ.wild(isle,r); const B=KZ.battle(party,[f],'wild',r()*1e9|0); let n=0;
    if(party.length<6 && w%5===1){ while(!B.over&&n++<30){ let ev; if(f.hp<f.maxhp*0.5) ev=KZ.turn(B,{k:'item',item:'charm',tier:1.5}); else { ev=KZ.turn(B,{k:'move',i:best(B)}); } ev.forEach(e=>{ if(e.t==='evolve') KZ.evolve(B.p[e.i]); if(e.t==='needswap'){ B.pi=B.p.findIndex(m=>m.hp>0); B.part[B.pi]=1;} }); } if(B.over==='caught'){ party.push(f);} }
    else fight(B,2);
    party.forEach(KZ.heal);
  }
  // 3 trainers per island
  for(let t=0;t<3;t++){ const I=KZ.ISLES[isle]; const foes=[0,1,2].map(()=>{const m=KZ.wild(isle,r); return m;}); fight(KZ.battle(party,foes,'trainer',r()*1e9|0),2); party.forEach(KZ.heal); }
  party.sort((a,b)=>b.lv-a.lv);
  const g=KZ.guardian(isle); const B=KZ.battle(party,[g],'boss',isle); const o=fight(B,5);
  res.push(o==='win'?'W':'L'); if(o==='win')wins++; party.forEach(KZ.heal);
  if (M.CUPS[isle]) { cupN++; let ok=1; M.cupRounds(isle).forEach((R2,k)=>{ if(!ok)return; party.forEach(KZ.heal); if(fight(KZ.battle(party,M.team(R2.type,R2.size,R2.lv,isle*10+k),'trainer',k),0)!=='win') ok=0; }); party.forEach(KZ.heal); if(ok) cupW++; res.push(ok?'C':'c'); }
}
lgN++; party.forEach(m=>{ while(m.lv<74){ const ev=[]; KZ.giveXp(m, KZ.xpFor(m.lv+1)-m.xp, ev, 0); ev.forEach(e=>{ if(e.t==='evolve') KZ.evolve(m); }); } }); let lok=1; M.LEAGUE.forEach((L,k)=>{ if(!lok)return; party.forEach(KZ.heal); const team=L.champ?[0,3,9,14,1,15].map((t,j)=>M.team(t,1,74+j,900+j)[0]):M.team(L.t,5,66+k,800+k); if(fight(KZ.battle(party,team,'boss',k),6)!=='win') lok=0; else lgR++; }); if(lok) lgW++; party.forEach(KZ.heal);
console.log('seed',seed,'starter',st,res.join(''),'final lv',party.map(m=>m.lv).join('/'));
}
console.log('boss wins',wins,'/',135,'cups',cupW,'/',cupN,'league',lgW,'/',lgN,'rounds',lgR);
