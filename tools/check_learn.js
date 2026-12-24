/* Checks lesson content without a browser: every model answer must pass its own scene, every key must exist. */
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'../app/src/main/assets/www');const c={LEARN:{data:{}}};vm.createContext(c);const D=R+'/data/de/a1';fs.readdirSync(D).forEach(f=>vm.runInContext(fs.readFileSync(D+'/'+f,'utf8'),c));
const loose=s=>s.replace(/[„“”"!?.,;:…]/g,' ').replace(/[’`´]/g,"'").replace(/\s+/g,' ').trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');let bad=0,n=0;const E=(l,m)=>{bad++;console.log(l,m)};
Object.values(c.LEARN.data).filter(d=>d.steps).forEach(d=>{const g=d.alt.filter(s=>!['teach','scene'].includes(s.t)).length;if(g<4)E(d.id,'alt has only '+g+' questions');d.steps.concat(d.alt).forEach(s=>{n++;
 if(s.t==='pick'&&(!s.opts[s.a]||new Set(s.opts).size!==s.opts.length))E(d.id,'pick '+s.q);
 if(s.t==='build'&&loose(s.ans)!==loose(s.full))E(d.id,'build '+s.ans);
 if(s.t==='fix'){const w=s.text.split(' ');w[s.at]=s.right;if(loose(w.join(' '))!==loose(s.full))E(d.id,'fix '+w.join(' '))}
 if(s.t==='rush'&&s.items.some(i=>!s.lanes[i[1]]))E(d.id,'rush');
 if(s.t==='tags'&&s.people.some(p=>!s.ans[p]||!s.lines.some(l=>l.w===p)))E(d.id,'tags');
 if(s.t==='live'){const seen=new Set;let at='start';while(!s.nodes[at].end){if(seen.has(at))return E(d.id,'loop '+at);seen.add(at);const x=s.nodes[at],v=loose(x.model);const w=x.want.find(y=>y.re.test(v));if(!w)return E(d.id,'model fails: '+x.model);at=w.go;if(!s.nodes[at])return E(d.id,'no node '+at)}if(seen.size+1!==Object.keys(s.nodes).length)E(d.id,'unreachable node')}
})});console.log(n,'steps,',bad,'problems');process.exit(bad?1:0);
