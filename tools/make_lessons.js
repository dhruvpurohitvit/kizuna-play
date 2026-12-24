/* Turns the short lesson sheets in tools/de/ into data/de/a1/uN.js. Usage: node tools/make_lessons.js */
const fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'../app/src/main/assets/www/data/de/a1/');
const cut=(s,c)=>s?s.split(c).map(x=>x.trim()):[],pr=s=>{const [a,b]=cut(s,'|');if(!a||!b)throw Error('needs de|en: '+s);return [a,b]},crd=s=>{if(!s)return;const [f,b,why]=cut(s,'|');return Object.assign({f,b},why?{why}:{})};
const bare=s=>s.replace(/[.,!?:;…“”„"]/g,''),um=r=>new RegExp(r.source.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/caf[eé]/g,'caf[eé]'));
const X={
 T:(by,say,b)=>({t:'teach',by,say:cut(say,'~'),board:cut(b,'~').map(x=>{const [de,en]=pr(x);return{de,en}})}),
 P:(q,o,why,card,play,w)=>Object.assign({t:'pick',q,opts:cut(o,'~'),a:0,why,card:crd(card)},play?{play,w:w||'mia'}:{}),
 B:(full,en,extra,why,q)=>({t:'build',q:q||'Say: “'+en+'”',ans:bare(full),extra:cut(extra,' '),full,en,why}),
 F:(q,full,at,wrong,why,w)=>{const t=full.split(' '),tail=(t[at].match(/[.,!?]+$/)||[''])[0],right=t[at].slice(0,t[at].length-tail.length);t[at]=wrong+tail;return{t:'fix',q,text:t.join(' '),at,right,full,w:w||'mia',why,card:{f:full,b:why}}},
 Y:(en,ans,why)=>({t:'type',q:'Write in German: '+en,ans:[].concat(ans),back:en,why}),
 D:(de,en,why,w)=>({t:'type',q:'Write exactly what you hear.',play:de,w:w||'mia',ans:[de],back:en,why}),
 Z:(de,en,tip,w)=>({t:'say',de,en,w:w||'jonas',tip}),
 R:(q,l,it,why,card)=>({t:'rush',q,lanes:cut(l,'~'),items:cut(it,'~').map(x=>{const [a,b]=cut(x,'>');return[a,+b]}),why,card:crd(card)}),
 C:(q,p,extra,why,card)=>{const r=cut(p,'~').map(x=>x.split(':'));const ans={};r.forEach(x=>ans[x[0]]=x[1]);return{t:'tags',q,people:r.map(x=>x[0]),lines:r.map(x=>({w:x[0],de:x.slice(2).join(':')})),ans,extra:cut(extra,'~'),why,card:crd(card)}},
 S:(title,l,q,o,why)=>({t:'scene',title,lines:cut(l,'~').map(x=>{const i=x.indexOf(':'),[de,en]=pr(x.slice(i+1));return{w:x.slice(0,i),de,en}}),ask:{q,opts:cut(o,'~'),a:0,why}}),
 I:(q,stem,rest,w,p,rule,card)=>({t:'dial',q:q||undefined,stem,rest,w,people:cut(p,'~').map(x=>x.split(':')),rule,card:crd(card)}),
 K:(q,play,ans,why,w,card)=>({t:'keypad',q,play,ans,w:w||'lina',why,card:crd(card)}),
 V:(place,who,name,goal,lost,n)=>{const nodes={};n.forEach((x,i)=>{const k=i?i===n.length-1?'end':'n'+i:'start',go=i===n.length-2?'end':'n'+(i+1),[de,en]=pr(x[0]);if(i===n.length-1){nodes[k]={de,en,end:x[1]};return}
  const [,task,model,re,tip,trap,prop,vocab]=x;nodes[k]=Object.assign({de,en,task,model,tip,want:[Object.assign({re:um(re),go},prop?{prop}:{})]},vocab?{vocab:[vocab]}:{},trap?{trap:trap.map(t=>{const [d,e]=pr(t[1]);return{re:um(t[0]),de:d,en:e,tip:t[2]}})}:{})});return{t:'live',place,who,name,goal,lost,nodes}}
};
const js=v=>v instanceof RegExp?String(v):Array.isArray(v)?'['+v.map(js).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).filter(k=>v[k]!==undefined).map(k=>(/^[a-z]\w*$/i.test(k)?k:JSON.stringify(k))+':'+js(v[k])).join(',')+'}':JSON.stringify(v);
fs.readdirSync(__dirname+'/de').filter(f=>/^u\d+\.js$/.test(f)).forEach(f=>{const u=+f.match(/\d+/)[0],les=[];
 const L=(n,title,goal,quest,words,steps,hook,alt)=>{const [who,qt,de,en,st]=cut(quest,'|'),[where,hd,he]=cut(hook,'|');if(!st||!he)throw Error('quest/hook u'+u+'l'+n);les.push({id:'a1u'+u+'l'+n,title,goal,quest:[who,qt,de,en,st],words:cut(words,'~').map(pr),steps,hook:{where,de:hd,en:he},alt})};
 new Function('L',...Object.keys(X),fs.readFileSync(__dirname+'/de/'+f,'utf8'))(L,...Object.values(X));if(les.length!==5)throw Error(f+' has '+les.length);
 fs.writeFileSync(OUT+'u'+u+'.js','/* made by tools/make_lessons.js from tools/de/'+f+' */\n'+les.map(l=>'LEARN.data.'+l.id+'='+js(l)+';').join('\n')+'\n');console.log(f,les.map(l=>l.steps.length+'+'+l.alt.length).join(' '))});
