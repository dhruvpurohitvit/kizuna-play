/* The living layer on top of the garden, aquarium and zoo (three.js 0.188):
   grass that follows you, wind, a real sky with sun, clouds and stars, soft shadows, light rippling on the sea floor, glow at night. */
(function () {
  if (!window.THREE || +THREE.REVISION < 160) return;
  var T = THREE, U = { uT: { value: 0 }, uWind: { value: 1 }, uCam: { value: new T.Vector3() }, uSea: { value: 0 }, uRim: { value: new T.Color(0xffe2b0) }, uRimK: { value: 0.35 }, uCaus: { value: 1 } }, X = window.PLUS = { U: U };
  var NOISE = 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}';
  /* light bending through waves */
  var CAUS = 'float caus(vec2 p,float t){float s=0.;for(int i=0;i<2;i++){float k=float(i);vec2 q=p*(.55+k*.33)+vec2(t*.22,-t*.17)*(1.-k*1.7);vec2 g=floor(q),f=fract(q);float d=1.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y));float a=h21(g+o)*6.283;d=min(d,length(o+.5+.42*vec2(cos(a+t),sin(a*1.7+t))-f));}s+=pow(d,3.2);}return s;}';
  function has(o) { return o.onBeforeCompile && o.onBeforeCompile._plus; }
  /* every model gets a soft rim of light; in the sea it also gets ripples of sunlight */
  X.skin = function (m, o) {
    if (has(m) || !m.isMeshLambertMaterial && !m.isMeshStandardMaterial) return m; o = o || {};
    var f = function (sh) {
      Object.keys(U).forEach(function (k) { sh.uniforms[k] = U[k]; });
      sh.vertexShader = 'varying vec3 vWp;varying vec3 vVn;uniform float uT;uniform float uWind;\n' + sh.vertexShader.replace('#include <project_vertex>', (o.wind ? '#ifdef USE_INSTANCING\n vec3 ip=instanceMatrix[3].xyz; float bend=smoothstep(0.,1.6,transformed.y)*uWind; float ph=ip.x*.35+ip.z*.28; transformed.x+=(sin(uT*1.3+ph)+.4*sin(uT*3.1+ph*2.3))*.13*bend; transformed.z+=cos(uT*1.1+ph*1.4)*.08*bend;\n#endif\n' : '') + '#include <project_vertex>\n vec4 wpp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wpp=instanceMatrix*wpp;\n#endif\n vWp=(modelMatrix*wpp).xyz; vVn=normalize(transformedNormal);');
      sh.fragmentShader = 'varying vec3 vWp;varying vec3 vVn;uniform float uT,uSea,uRimK,uCaus;uniform vec3 uRim;\n' + NOISE + CAUS + '\n' + sh.fragmentShader.replace('#include <opaque_fragment>', 'vec3 vd=normalize(cameraPosition-vWp); vec3 wn=inverseTransformDirection(normalize(vVn),viewMatrix); float rim=pow(1.-clamp(abs(dot(vd,wn)),0.,1.),2.6); outgoingLight+=uRim*rim*uRimK*(.35+.65*clamp(wn.y+.4,0.,1.))*(diffuseColor.rgb*.7+.3);\n if(uSea>.5&&vWp.y<12.){float up=clamp(wn.y*.8+.35,0.,1.); outgoingLight+=diffuseColor.rgb*vec3(.75,1.,.95)*caus(vWp.xz+vWp.y*.35,uT*.9)*uCaus*up*smoothstep(13.,1.,vWp.y+1.);}\n#include <opaque_fragment>');
    };
    f._plus = true; m.onBeforeCompile = f; m.customProgramCacheKey = function () { return 'plus' + (o.wind ? 'w' : ''); }; m.needsUpdate = true; return m;
  };
  X.skinAll = function (root) { root.traverse(function (o) { if (o.isMesh && o.material && !o.userData.noskin) { if (Array.isArray(o.material)) o.material.forEach(function (m) { X.skin(m); }); else X.skin(o.material); } }); };

  /* sky: colour, sun, moon, drifting clouds, twinkling stars, a hint of the Milky Way */
  X.LOOKS = {
    day: { top: 0x3f8fd8, mid: 0x9fd0ee, low: 0xffedc6, sun: 0xfff2d0, sunI: 3.1, hemi: 1.7, hs: 0xdcefff, hg: 0x7c8a44, fog: 0xdfe8cf, stars: 0, cloud: 0xffffff, dir: [0.5, 0.78, 0.35], rim: 0xffe8bc, rimK: 0.3, exp: 1.0 },
    dusk: { top: 0x39346f, mid: 0xe07a6a, low: 0xffcf8a, sun: 0xffbf8a, sunI: 2.7, hemi: 1.75, hs: 0xd9c0dc, hg: 0x6f6a48, fog: 0xe8a682, stars: 0.25, cloud: 0xffb08a, dir: [0.25, 0.2, -0.95], rim: 0xffa860, rimK: 0.95, exp: 1.05 },
    night: { top: 0x050a22, mid: 0x14234e, low: 0x33406f, sun: 0xa9c0ff, sunI: 1.9, hemi: 1.7, hs: 0x7f93d8, hg: 0x1c2438, fog: 0x1b2748, stars: 1, cloud: 0x33406a, dir: [-0.35, 0.5, -0.8], rim: 0x9fb6ff, rimK: 0.75, exp: 1.12 }
  };
  X.sky = function () {
    var m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { uT: U.uT, top: { value: new T.Color() }, mid: { value: new T.Color() }, low: { value: new T.Color() }, sc: { value: new T.Color() }, cc: { value: new T.Color() }, sd: { value: new T.Vector3(0, 1, 0) }, st: { value: 0 } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: 'varying vec3 d;uniform vec3 top,mid,low,sc,cc,sd;uniform float uT,st;' + NOISE + 'void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(low,mid,smoothstep(-.02,.2,h));c=mix(c,top,smoothstep(.12,.75,h));float s=max(dot(n,normalize(sd)),0.);c+=sc*(pow(s,420.)*2.2*(1.-st*.35)+pow(s,9.)*.24+pow(s,48.)*.22);' +
        'if(st>.05&&h>0.){vec3 g=n*150.;vec3 id=floor(g);float r=fract(sin(dot(id,vec3(12.98,78.23,37.72)))*43758.5);float dd=length(fract(g)-.5);float tw=.65+.35*sin(uT*(1.+r*3.)+r*40.);float band=exp(-pow(dot(n,normalize(vec3(.5,.35,.8)))*3.2,2.));c+=vec3(.85,.92,1.)*step(.985-band*.02,r)*smoothstep(.34,.0,dd)*tw*st*1.5*smoothstep(0.,.2,h);c+=vec3(.30,.34,.55)*band*fbm(n.xz*6.+n.y*4.)*st*.55*smoothstep(.02,.4,h);}' +
        'if(h>.02){vec2 p=n.xz/(h+.12)*1.15+vec2(uT*.012,uT*.005);float f=smoothstep(.5,.86,fbm(p*1.35));c=mix(c,mix(cc,sc,.25+.5*pow(s,5.)),f*smoothstep(.02,.22,h)*(1.-st*.6)*.82);}gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    var k = new T.Mesh(new T.SphereGeometry(200, 32, 20), m); k.renderOrder = -10; k.frustumCulled = false; k.userData.noskin = 1; return k;
  };

  /* grass: one patch of blades that wraps around you forever; bare where the paths and pens are */
  X.grass = function (o) {
    var n = o.count, R = o.radius || 22, g = new T.InstancedBufferGeometry(), v = [], ix = [], seg = 3, i;
    for (i = 0; i <= seg; i++) { var y = i / seg, wd = 0.5 * (1 - Math.pow(y, 1.6)); if (i < seg) v.push(-wd, y, 0, wd, y, 0); else v.push(0, 1, 0); }
    for (i = 0; i < seg - 1; i++) { var a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } ix.push(seg * 2 - 2, seg * 2 - 1, seg * 2);
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix);
    var q = new Float32Array(n * 4); for (i = 0; i < n; i++) { q[i * 4] = Math.random() * R * 2; q[i * 4 + 1] = Math.random() * R * 2; q[i * 4 + 2] = Math.random(); q[i * 4 + 3] = Math.random(); }
    g.setAttribute('q', new T.InstancedBufferAttribute(q, 4)); g.instanceCount = n; var holes = (o.holes || []).slice(0, 24), H = holes.map(function (h) { return new T.Vector4(h[0], h[1], h[2], h[3] || 1); }); while (H.length < 24) H.push(new T.Vector4(0, 9999, 0, 1));
    var m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uT: U.uT, uWind: U.uWind, uCam: U.uCam, R: { value: R }, path: { value: o.path || 1.4 }, zEnd: { value: o.zEnd || -90 }, H: { value: H }, c1: { value: new T.Color(o.c1 || 0x3f5a1e) }, c2: { value: new T.Color(o.c2 || 0xa9bf4a) }, sun: { value: new T.Color() }, amb: { value: new T.Color() }, fogC: { value: new T.Color() }, sd: { value: new T.Vector3() }, tall: { value: o.tall || 0.42 }, press: { value: new T.Vector3(0, -99, 0) } },
      vertexShader: 'attribute vec4 q;uniform float uT,uWind,R,path,zEnd,tall;uniform vec3 uCam,press;uniform vec4 H[24];varying float vy,vf,vr,vg;' + NOISE + 'void main(){vec2 w=q.xy-mod(uCam.xz,2.*R);w=mod(w,2.*R)-R;vec2 p=w+uCam.xz;float d=length(w);float k=1.-smoothstep(R*.62,R*.98,d);k*=smoothstep(path-.12,path+.45,abs(p.x)+step(p.y,zEnd)*9.);for(int i=0;i<24;i++){if(H[i].y>9000.)break;k*=smoothstep(H[i].z-.1,H[i].z+.3,length((p-H[i].xy)*vec2(1.,H[i].w)));}' +
        'float patchy=ns(p*.35);float ht=tall*(.45+q.z*.75)*(.55+patchy*.9)*k;float a=q.w*6.283;float y=position.y;vec3 v=vec3(cos(a),0.,sin(a))*position.x*(.045+d*.0021)*step(.02,ht);float gust=ns(p*.12+vec2(uT*.55,uT*.2));float sw=(sin(uT*1.6+p.x*.5+p.y*.4+q.z*3.)*.35+gust*1.5)*uWind;vec2 lean=(vec2(.8,.35)*sw+vec2(cos(a*3.),sin(a*3.))*.45)*ht*y*y*.75;vec2 aw=p-uCam.xz;float near=1.-smoothstep(.2,1.1,length(aw));lean+=normalize(aw+.001)*near*.3*y*step(uCam.y,2.6);vec3 wp=vec3(p.x+lean.x,ht*y-dot(lean,lean)*.3,p.y+lean.y)+v;vy=y;vr=q.z;vg=gust;vec4 mv=viewMatrix*vec4(wp,1.);vf=smoothstep(26.,90.,-mv.z);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'varying float vy,vf,vr,vg;uniform vec3 c1,c2,sun,amb,fogC,sd;void main(){vec3 c=mix(c1,c2,vy*vy*.8+vr*.22);c=mix(c,c*vec3(1.22,1.05,.7),step(.86,vr)*.7);vec3 l=amb*(.35+.65*vy)+sun*(.18+.5*vy+vg*vy*.35);c*=l;c=mix(c,fogC,vf);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    var k = new T.Mesh(g, m); k.frustumCulled = false; k.userData.noskin = 1; k.userData.max = n; return k;
  };

  /* the sea seen from below and above: moving light, a bright window of sky */
  X.surface = function (h) {
    var m = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false, uniforms: { uT: U.uT, uCam: U.uCam, deep: { value: new T.Color(0x1d7f92) }, light: { value: new T.Color(0xd8fbff) }, k: { value: 1 } },
      vertexShader: 'varying vec3 w;uniform float uT;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.x*.35+uT)*.12+cos(p.z*.3+uT*.8)*.12;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: 'varying vec3 w;uniform vec3 uCam,deep,light;uniform float uT,k;' + NOISE + CAUS + 'void main(){vec3 v=normalize(uCam-w);float up=abs(v.y);float c=caus(w.xz*.8,uT*.8);float win=smoothstep(.55,.95,up+c*.12);vec3 col=mix(deep,light,win*.55+c*.55*k);float a=mix(.34,.72,win)*(1.-smoothstep(35.,75.,length(uCam-w)));gl_FragColor=vec4(col,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    var k = new T.Mesh(new T.PlaneGeometry(160, 160, 48, 48), m); k.rotation.x = -Math.PI / 2; k.position.y = h; k.userData.noskin = 1; return k;
  };
  X.shaft = function (h) {
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uT: U.uT, s: { value: Math.random() * 9 }, k: { value: 0.16 } },
      vertexShader: 'varying vec2 u;varying vec3 n,e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=p.xyz;gl_Position=projectionMatrix*p;}',
      fragmentShader: 'varying vec2 u;varying vec3 n,e;uniform float uT,s,k;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);float a=f*smoothstep(0.,.35,u.y)*(.45+.55*sin(uT*.5+s))*smoothstep(1.,6.,-e.z);gl_FragColor=vec4(vec3(.75,.97,1.)*a*k,1.);}' });
    var r = new T.Mesh(new T.CylinderGeometry(0.7, 3.2, h, 24, 1, true), m); r.userData.noskin = 1; r.raycast = function () { }; return r;
  };

  /* many small still pieces become one, so the phone draws far less */
  X.fuse = function (root, list) {
    root.updateMatrixWorld(true); var inv = new T.Matrix4().copy(root.matrixWorld).invert(), parts = [], gone = [];
    (list || (function () { var a = []; root.traverse(function (o) { a.push(o); }); return a; })()).forEach(function (o) {
      var m = o.material; if (!o.isMesh || o.isInstancedMesh || !m || !m.isMeshLambertMaterial || m.map || m.transparent || m.vertexColors || m.side === T.BackSide || m.side === T.DoubleSide || (m.emissive && m.emissive.getHex()) || o.userData.noskin || o.userData.keep) return;
      var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(), mt = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld), n = g.attributes.position.count, c = new Float32Array(n * 3), i, shade = g.attributes.shade;
      Object.keys(g.attributes).forEach(function (k) { if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); }); g.applyMatrix4(mt); if (mt.determinant() < 0) { var p = g.attributes.position.array, q = g.attributes.normal.array, t; for (i = 0; i < n * 3; i += 9) for (var k = 0; k < 3; k++) { t = p[i + k]; p[i + k] = p[i + 6 + k]; p[i + 6 + k] = t; t = q[i + k]; q[i + k] = q[i + 6 + k]; q[i + 6 + k] = t; } }
      for (i = 0; i < n; i++) { var sh = shade ? shade.getX(i) : 1; c[i * 3] = m.color.r * sh; c[i * 3 + 1] = m.color.g * sh; c[i * 3 + 2] = m.color.b * sh; } g.setAttribute('color', new T.BufferAttribute(c, 3)); parts.push(g); gone.push(o);
    });
    if (parts.length < 2) return null; var k = new T.Mesh(T.mergeGeometries(parts, false), X.fused || (X.fused = X.skin(new T.MeshLambertMaterial({ vertexColors: true })))); gone.forEach(function (o) { if (o.children.length) { o.geometry = new T.BufferGeometry(); o.visible = true; } else if (o.parent) o.parent.remove(o); }); k.castShadow = k.receiveShadow = true; root.add(k); return k;
  };

  /* an animal keeps its joints; the pieces inside each joint become one */
  X.fuseEach = function (root) { var gs = []; root.traverse(function (o) { if (!o.isMesh) gs.push(o); }); gs.forEach(function (g) { var l = g.children.filter(function (o) { return o.isMesh && !o.children.length; }); if (l.length > 1) X.fuse(g, l); }); return root; };
  /* a petal lying down (long side z) and one standing up (long side y): curved, thin, darker at the base */
  function sheet(up) {
    var nu = 4, nv = 8, pos = [], sh = [], ix = [];
    for (var s = 0; s < 2; s++) for (var j = 0; j <= nv; j++) for (var i = 0; i <= nu; i++) {
      var t = j / nv, u = i / nu * 2 - 1, wd = up ? Math.pow(Math.sin(Math.PI * (0.12 + t * 0.8)), 0.55) * (0.55 + t * 0.5) : Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.93)), 0.7) * (0.62 + 0.5 * t), x = u * wd, bend = u * u * 1.7 + (up ? (t * t * t) * 2.1 - t * 0.7 : Math.sin(t * 2.6) * 2.4 - t * t * 2.2), l = t * 2 - 1 - (up ? u * u * 0.12 * t : 0), th = s ? -0.35 : 0.35;
      if (up) pos.push(x, l, -(u * u) * 1.9 + (t * t * t) * 2.4 + th); else pos.push(x, bend + th, l);
      sh.push((0.62 + 0.42 * Math.pow(t, 0.7)) * (1 - 0.1 * (1 - Math.abs(u))) + (Math.abs(u) < 0.1 ? -0.05 : 0));
    }
    var row = nu + 1, off = row * (nv + 1);
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) { var a = j * row + i, b = a + 1, c = a + row, d = c + 1; if (up) { ix.push(a, b, c, b, d, c, off + a, off + c, off + b, off + b, off + c, off + d); } else { ix.push(a, c, b, b, c, d, off + a, off + b, off + c, off + b, off + d, off + c); } }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('shade', new T.Float32BufferAttribute(sh, 1)); g.setIndex(ix); g.computeVertexNormals(); return g;
  }
  X.petal = sheet(false); X.cup = sheet(true);
  /* a ball of leaves instead of a plain ball */
  X.puff = (function () {
    var pos = [], nor = [], sh = [], s = new T.IcosahedronGeometry(0.84, 2), p = s.attributes.position, i, v = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3();
    for (i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); pos.push(v.x, v.y, v.z); v.normalize(); nor.push(v.x, v.y, v.z); sh.push(0.5 + 0.2 * v.y); }
    for (i = 0; i < 230; i++) {
      var y = 1 - (i + 0.5) / 115, r = Math.sqrt(1 - y * y), f = i * 2.39996, q = 0.86 + ((i * 7) % 11) / 11 * 0.2; n.set(Math.cos(f) * r, y, Math.sin(f) * r); v.copy(n).multiplyScalar(q);
      a.set(Math.sin(i * 3.1), Math.sin(i * 1.7), Math.cos(i * 2.3)).cross(n).normalize(); b.crossVectors(n, a).addScaledVector(n, Math.sin(i * 5.3) * 0.7).normalize(); a.multiplyScalar(0.075); b.multiplyScalar(0.16);
      var P = [v.clone().sub(b), v.clone().add(a), v.clone().add(b), v.clone().sub(a)], c = 0.78 + ((i * 13) % 17) / 17 * 0.34 + n.y * 0.12;
      [0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0].forEach(function (k) { pos.push(P[k].x, P[k].y, P[k].z); nor.push(n.x, n.y, n.z); sh.push(c); });
    }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('shade', new T.Float32BufferAttribute(sh, 1)); return g;
  })();

  /* reef: branching coral, brain coral, tube sponges, rocks, sea fans */
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function shaded(g, f) { if (g.index) g = g.toNonIndexed(); var p = g.attributes.position, a = new Float32Array(p.count); for (var i = 0; i < p.count; i++) a[i] = f(p.getX(i), p.getY(i), p.getZ(i)); g.setAttribute('shade', new T.BufferAttribute(a, 1)); g.deleteAttribute('uv'); return g; }
  function limb(a, b, r0, r1) { var d = b.clone().sub(a), g = new T.CylinderGeometry(r1, r0, d.length(), 6, 1); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; }
  X.reef = [0, 1, 2].map(function (v) {
    var R = rnd(77 + v * 31), L = []; (function grow(a, dir, len, r, dep) { var b = a.clone().addScaledVector(dir, len); L.push(limb(a, b, r, r * 0.74)); if (!dep) { var tip = new T.SphereGeometry(r * 0.95, 6, 5); tip.translate(b.x, b.y, b.z); L.push(tip); return; } var n = 2 + (R() < 0.45 ? 1 : 0); for (var i = 0; i < n; i++) { var q = dir.clone(); q.x += (R() - 0.5) * 1.5; q.z += (R() - 0.5) * 1.5; q.y += 0.25; grow(b, q.normalize(), len * (0.66 + R() * 0.2), r * 0.74, dep - 1); } })(new T.Vector3(0, -0.1, 0), new T.Vector3(0, 1, 0), 0.52, 0.12, 4);
    return shaded(T.mergeGeometries(L, false), function (x, y) { return 0.55 + Math.min(0.75, y * 0.4); });
  });
  X.brain = (function () { var g = new T.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new T.Vector3(); function ridge(v) { return Math.abs(Math.sin(v.x * 9 + Math.sin(v.z * 6) * 1.6 + Math.sin(v.y * 7) * 1.3)); } for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(0.93 + 0.08 * ridge(v)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return shaded(g, function (x, y, z) { return 0.6 + 0.5 * ridge(new T.Vector3(x, y, z).normalize()); }); })();
  X.tubes = (function () { var R = rnd(5), L = []; for (var i = 0; i < 9; i++) { var h = 0.5 + R() * 0.9, r = 0.11 + R() * 0.08, a = i * 2.4, d = Math.sqrt(i / 9) * 0.5, pts = [[r * 0.75, 0], [r, h * 0.5], [r * 1.12, h], [r * 0.8, h + 0.02], [r * 0.7, h * 0.7]].map(function (q) { return new T.Vector2(q[0], q[1]); }), g = new T.LatheGeometry(pts, 9); g.rotateZ((R() - 0.5) * 0.35); g.rotateX((R() - 0.5) * 0.35); g.translate(Math.cos(a) * d, 0, Math.sin(a) * d); L.push(g); } return shaded(T.mergeGeometries(L, false), function (x, y) { return 0.55 + y * 0.45; }); })();
  X.rock = (function () { var g = new T.IcosahedronGeometry(1, 3), p = g.attributes.position, v = new T.Vector3(); for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(0.88 + 0.13 * Math.sin(v.x * 3.1 + 1) * Math.cos(v.z * 2.7) + 0.08 * Math.sin(v.y * 6 + v.x * 5)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return shaded(g, function (x, y) { return 0.65 + 0.35 * y; }); })();
  X.fan = (function () { var R = rnd(12), L = []; (function grow(x, y, a, len, r, dep) { var x2 = x + Math.sin(a) * len, y2 = y + Math.cos(a) * len; L.push(limb(new T.Vector3(x, y, 0), new T.Vector3(x2, y2, 0), r, r * 0.8)); if (!dep) return; for (var i = 0; i < 3; i++) grow(x2, y2, a + (i - 1) * 0.55 + (R() - 0.5) * 0.25, len * 0.8, r * 0.72, dep - 1); })(0, 0, 0, 0.34, 0.045, 4); return shaded(T.mergeGeometries(L, false), function (x, y) { return 0.7 + y * 0.3; }); })();
  X.frond = (function () { var L = []; for (var i = 0; i < 6; i++) { var g = X.petal.clone(); g.scale(0.13, 0.02, 0.5); g.translate(0, 0, 0.5); g.rotateX(-0.5); g.rotateY(i % 2 ? 1.57 : -1.57); g.translate(0, i * 0.17, 0); L.push(g); } var s = shaded(new T.CylinderGeometry(0.035, 0.035, 1.05, 5), function () { return 0.8; }); s.translate(0, 0.5, 0); L = L.map(function (g) { var n = g.toNonIndexed(); return n; }); L.push(s); return T.mergeGeometries(L, false); })();

  /* renderer: film-like colour, soft shadows near you, glow at night on phones that can take it */
  X.setup = function (renderer) {
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.outputColorSpace = T.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap || T.PCFShadowMap;
    var small = Math.min(screen.width, screen.height) * (window.devicePixelRatio || 1), cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
    X.level = cores >= 8 && mem >= 6 ? 2 : cores >= 6 && mem >= 4 ? 1 : 0; if (/[?&]q=(\d)/.test(location.search)) X.level = +RegExp.$1; X.renderer = renderer; X.small = small;
  };
  X.grassCount = function () { return [9000, 22000, 36000][X.level]; };
  X.sun = function (l) { l.castShadow = true; var s = l.shadow; s.mapSize.set(X.level ? 1024 : 512, X.level ? 1024 : 512); s.camera.near = 1; s.camera.far = 70; s.camera.left = s.camera.bottom = -14; s.camera.right = s.camera.top = 14; s.bias = -0.0008; s.normalBias = 0.04; s.radius = 4; return l; };
  X.shadows = function (root, cast) { root.traverse(function (o) { if (o.isMesh && !o.userData.noskin && !(o.material && o.material.transparent)) { o.castShadow = cast !== false; o.receiveShadow = true; } }); };
  X.look = function (w, name) {
    var L = X.LOOKS[name], u = w.sky.material.uniforms, d = new T.Vector3().fromArray(L.dir).normalize(); u.top.value.set(L.top); u.mid.value.set(L.mid); u.low.value.set(L.low); u.sc.value.set(L.sun); u.cc.value.set(L.cloud); u.sd.value.copy(d); u.st.value = L.stars;
    w.dir = d; w.hemi.color.set(L.hs); w.hemi.groundColor.set(L.hg); w.hemi.intensity = L.hemi; w.sun.color.set(L.sun); w.sun.intensity = L.sunI; w.scene.fog.color.set(L.fog); w.rim = [L.rim, L.rimK]; w.exp = L.exp; w.lookName = name;
    if (w.grass) { var g = w.grass.material.uniforms; g.sun.value.set(L.sun).multiplyScalar(L.sunI * 0.42); g.amb.value.set(L.hs).multiplyScalar(L.hemi * 0.42); g.fogC.value.set(L.fog); }
  };
  var comp = null, bloom = null, rp = null, slow = 0, cw = 0, ch = 0;
  X.slower = function () { slow++; if (slow === 1 && X.level > 0) { comp = null; X.noGlow = true; } if (slow >= 2 && X.worlds) Object.keys(X.worlds).forEach(function (k) { var g = X.worlds[k].grass; if (g) g.geometry.instanceCount = Math.max(5000, Math.round(g.geometry.instanceCount * 0.65)); }); if (slow === 3) X.renderer.shadowMap.autoUpdate = false; };
  X.render = function (renderer, w, camera, dt, dark) {
    U.uT.value += dt; U.uCam.value.copy(camera.position); if (w.sky) w.sky.position.copy(camera.position); U.uSea.value = w.swim ? 1 : 0;
    if (w.rim) { U.uRim.value.set(w.rim[0]); U.uRimK.value = w.rim[1]; } renderer.toneMappingExposure = w.exp || 1;
    if (w.sun.castShadow) { var f = new T.Vector3(0, 0, -1).applyQuaternion(camera.quaternion); f.y = 0; f.normalize().multiplyScalar(8).add(camera.position); f.y = w.swim ? 2 : 0; f.x = Math.round(f.x); f.z = Math.round(f.z); w.sun.target.position.copy(f); w.sun.target.updateMatrixWorld(); w.sun.position.copy(f).addScaledVector(w.dir, 34); }
    if (dark && X.level > 0 && !X.noGlow) {
      var sz = renderer.getSize(new T.Vector2()); if (!comp) { try { comp = new T.EffectComposer(renderer); rp = new T.RenderPass(w.scene, camera); bloom = new T.UnrealBloomPass(new T.Vector2(sz.x / 2, sz.y / 2), 0.55, 0.6, 0.72); comp.addPass(rp); comp.addPass(bloom); comp.addPass(new T.OutputPass()); cw = 0; } catch (e) { X.noGlow = true; } }
      if (comp) { if (cw !== sz.x || ch !== sz.y || comp._pr !== renderer.getPixelRatio()) { cw = sz.x; ch = sz.y; comp._pr = renderer.getPixelRatio(); comp.setPixelRatio(comp._pr); comp.setSize(cw, ch); } rp.scene = w.scene; rp.camera = camera; comp.render(dt); return; }
    }
    renderer.render(w.scene, camera);
  };
})();
