/* Prints and checks every word the flower can say: relation x sender x recipient x age x warmth. */
global.window=global;const p=__dirname+'/../app/src/main/assets/www/';global.document={documentElement:{style:{}}};
for(const f of ['js/look.js','data/lw.js','js/lovewords.js'])(0,eval)(require('fs').readFileSync(p+f,'utf8'));
let bad=0,n=0;const err=(...a)=>{bad++;if(bad<40)console.log('BAD',...a)};
const love=/\blove\b|adore|beautiful|handsome|❤/i,fem=/\bpretty\b|\bbeautiful\b/i;
for(const type of ['gf','bf','mom','dad','bro','sis','crush','friend','bestie','impress','justmet','acquaint','random'])for(const me of 'mf')for(const to of 'mf')for(const age of ['','older','younger'])for(let tone=0;tone<=5;tone++){
 if({gf:'f',mom:'f',sis:'f',bf:'m',dad:'m',bro:'m'}[type]&&{gf:'f',mom:'f',sis:'f',bf:'m',dad:'m',bro:'m'}[type]!==to)continue;
 const cfg={type,from:{name:'Leo',g:me},to:{name:'Lily',g:to,age},tone,words:{}};
 for(const wh of LOOK.whispers(cfg).concat('')){cfg.words.whisper=wh;const x=LW.ctx(cfg);for(const [m] of LW.modes(x)){const P=LW.phrases(x,m),k=[type,me,to,age,tone,wh,m].join('/');n++;
  if(x.kind==='name'){if(P)err(k,'words in name gift');if(LW.message(x,m,5))err(k,'msg');continue}
  if(P.length>63)err(k,'too many');P.forEach(r=>{if(!r[1]||/\{|undefined|null/.test(r[1]))err(k,r);if((x.kind==='crush'||x.kind==='friendly')&&love.test(r[1]))err(k,r[1])});
  const seen=new Set();for(let i=1;i<=22000;i+=(tone===4&&!wh?1:211)){const s=LW.message(x,m,i);if(/\{|undefined|null|  /.test(s))err(k,s);if((x.kind==='crush'||x.kind==='friendly')&&love.test(s))err(k,s);if(to==='m'&&fem.test(s))err(k,s);if(seen.has(s))err(k,'dup',s);seen.add(s)}
 }}}
console.log(n,'word sets,',bad,'problems');
if(process.argv[2]){for(const [t,me,to,age] of [['gf','m','f',''],['bf','f','m',''],['bf','m','m',''],['gf','f','f',''],['mom','f','f',''],['dad','m','m',''],['bro','f','m','older'],['bro','m','m','younger'],['sis','m','f',''],['crush','f','m',''],['friend','m','m','']]){const x=LW.ctx({type:t,from:{name:'Leo',g:me},to:{name:'Sam',g:to,age},tone:4,words:{}});for(const [m] of LW.modes(x)){console.log(t,me+'>'+to,age,m,'|',LW.phrases(x,m).slice(0,7).map(r=>r[1]).join(' · '),'|',LW.message(x,m,1234),'/',LW.message(x,m,7))}}}
