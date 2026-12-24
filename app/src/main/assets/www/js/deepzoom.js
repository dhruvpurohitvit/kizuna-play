/* One zoom everywhere. A small orbit camera: pinch goes to the exact spot under the fingers, double tap flies there,
   one finger turns, two fingers slide, a tap picks. Works for raw WebGL and three.js.
   DZ(el, { cam, min, max(), home(), fov, pick(x, y) -> {p:[x,y,z], ...}|null, tap(hit, x, y), change(), pitchLim:[a,b], near })
   The caller draws from cam {yaw, pitch, dist, tx, ty, tz}; call .update(dt) once per frame. */
window.DZ = function (el, o) {
  var cam = o.cam, pts = new Map(), down = null, pin = null, fly = null, lastTap = 0, lastXY = [0, 0], vYaw = 0, vPitch = 0, tapT = 0, Z = {};
  var fov = (o.fov || 50) * Math.PI / 180, lim = o.pitchLim || [-1.35, 1.35];
  function max() { return typeof o.max === 'function' ? o.max() : o.max; }
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function basis() {
    var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    return { b: [cp * sy, sp, cp * cy], r: [cy, 0, -sy], u: [-sp * sy, cp, -sp * cy] };
  }
  Z.eye = function () { var B = basis().b; return [cam.tx + B[0] * cam.dist, cam.ty + B[1] * cam.dist, cam.tz + B[2] * cam.dist]; };
  function size() { var r = el.getBoundingClientRect(); return [r.width || 1, r.height || 1, r.left, r.top]; }
  /* the point in the plane through the target that lies under a screen point, relative to the target */
  function under(x, y) {
    var s = size(), h = Math.tan(fov / 2) * cam.dist, nx = ((x - s[2]) / s[0] * 2 - 1) * h * s[0] / s[1], ny = (1 - (y - s[3]) / s[1] * 2 - (o.shift ? o.shift() : 0)) * h, B = basis();
    return [B.r[0] * nx + B.u[0] * ny, B.r[1] * nx + B.u[1] * ny, B.r[2] * nx + B.u[2] * ny];
  }
  /* put the turning point at the depth of what was touched, without moving the view */
  function anchor(hit) {
    if (!hit) return; var e = Z.eye(), B = basis().b, d = -((hit.p[0] - e[0]) * B[0] + (hit.p[1] - e[1]) * B[1] + (hit.p[2] - e[2]) * B[2]);
    if (d < (o.min || 0.2) * 0.8 || d > max() * 1.2) return; cam.dist = d; cam.tx = e[0] - B[0] * d; cam.ty = e[1] - B[1] * d; cam.tz = e[2] - B[2] * d;
  }
  function scaleAt(k, x, y) {
    var nd = cl(cam.dist * k, o.min || 0.2, max()); k = nd / cam.dist; var q = under(x, y);
    cam.tx += q[0] * (1 - k); cam.ty += q[1] * (1 - k); cam.tz += q[2] * (1 - k); cam.dist = nd; if (k > 1) settle(); else if (o.bound) o.bound(cam);
  }
  /* near the far end, drift back to the middle so nobody gets lost */
  function settle() { var h = o.home && o.home(); if (!h) return; var t = cl((cam.dist / h.dist - 0.75) / 0.35, 0, 1) * 0.25; cam.tx += (h.tx - cam.tx) * t; cam.ty += (h.ty - cam.ty) * t; cam.tz += (h.tz - cam.tz) * t; if (o.bound) o.bound(cam); }
  function mid() { var a = Array.from(pts.values()); return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.max(12, Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y)) }; }
  function hitAt(x, y) { var s = size(); try { return o.pick ? o.pick(x - s[2], y - s[3]) : null; } catch (e) { return null; } }
  el.style.touchAction = 'none';
  el.addEventListener('pointerdown', function (e) {
    if (Z.off) return; try { el.setPointerCapture(e.pointerId); } catch (x) { }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); vYaw = vPitch = 0;
    if (pts.size === 1) down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    if (pts.size === 2) { if (down) down.moved = true; fly = null; pin = mid(); anchor(hitAt(pin.x, pin.y)); if (o.start) o.start(); }
  });
  el.addEventListener('pointermove', function (e) {
    var p = pts.get(e.pointerId); if (!p) return; var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 1 && down) {
      if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9) { down.moved = true; fly = null; if (o.start) o.start(); }
      if (down.moved) { vYaw = -dx * 0.007; vPitch = dy * 0.0055; cam.yaw += vYaw; cam.pitch = cl(cam.pitch + vPitch, lim[0], lim[1]); if (o.change) o.change(); }
    } else if (pts.size === 2 && pin) {
      var m = mid(), a = under(pin.x, pin.y), b = under(m.x, m.y); cam.tx += a[0] - b[0]; cam.ty += a[1] - b[1]; cam.tz += a[2] - b[2];
      scaleAt(pin.d / m.d, m.x, m.y); pin = m; if (o.change) o.change();
    }
  });
  function up(e) {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pin = null;
    if (!pts.size && down) {
      var now = performance.now();
      if (!down.moved && now - down.t < 450) {
        var x = e.clientX, y = e.clientY;
        if (now - lastTap < 320 && Math.hypot(x - lastXY[0], y - lastXY[1]) < 34) { clearTimeout(tapT); lastTap = 0; Z.dive(x, y); }
        else { lastTap = now; lastXY = [x, y]; clearTimeout(tapT); tapT = setTimeout(function () { var s = size(); if (o.tap) o.tap(hitAt(x, y), x - s[2], y - s[3]); }, o.quick ? 0 : 230); }
      }
      down = null;
    } else if (pts.size === 1) { var q = Array.from(pts.values())[0]; down = { x: q.x, y: q.y, t: 0, moved: true }; }
  }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', function (e) { pts.delete(e.pointerId); pin = null; if (!pts.size) down = null; });
  el.addEventListener('wheel', function (e) { if (Z.off) return; e.preventDefault(); fly = null; if (e.deltaY < 0) { var n = performance.now(); if (n - (Z._w || 0) > 250) anchor(hitAt(e.clientX, e.clientY)); Z._w = n; } scaleAt(Math.exp(e.deltaY * 0.0014), e.clientX, e.clientY); if (o.change) o.change(); }, { passive: false });
  /* double tap: fly to the spot; when already close, fly back out */
  Z.dive = function (x, y) {
    var h = o.home && o.home(), hit = hitAt(x, y); if (o.start) o.start();
    if (cam.dist <= (o.min || 0.2) * 2.2) return Z.home();
    if (hit) return Z.flyTo({ tx: hit.p[0], ty: hit.p[1], tz: hit.p[2], dist: Math.max((o.min || 0.2) * 1.25, cam.dist * 0.28) }, 0.9);
    var q = under(x, y); Z.flyTo({ tx: cam.tx + q[0] * 0.7, ty: cam.ty + q[1] * 0.7, tz: cam.tz + q[2] * 0.7, dist: Math.max((o.min || 0.2) * 1.25, cam.dist * 0.4) }, 0.9);
  };
  Z.flyTo = function (to, dur, done) {
    var f = {}, t = {}; for (var k in to) { f[k] = cam[k]; t[k] = to[k]; }
    if (t.yaw != null) { var d = t.yaw - f.yaw; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; t.yaw = f.yaw + d; }
    fly = { f: f, t: t, p: 0, d: dur || 1.2, done: done, lz: t.dist ? [Math.log(f.dist), Math.log(t.dist)] : null }; vYaw = vPitch = 0;
  };
  Z.home = function (dur) { var h = o.home(); Z.flyTo({ tx: h.tx, ty: h.ty, tz: h.tz, dist: h.dist, pitch: h.pitch == null ? cam.pitch : h.pitch }, dur || 1.3); if (o.change) o.change(); };
  Z.zoomBy = function (k) { var s = size(); fly = null; scaleAt(k, s[2] + s[0] / 2, s[3] + s[1] / 2); if (o.change) o.change(); };
  Z.busy = function () { return pts.size > 0 || !!fly; };
  Z.flying = function () { return !!fly; };
  Z.isFar = function () { var h = o.home(); return cam.dist > h.dist * 0.8; };
  Z.update = function (dt) {
    if (fly) {
      fly.p = Math.min(1, fly.p + dt / fly.d); var e = ease(fly.p); for (var k in fly.t) cam[k] = fly.f[k] + (fly.t[k] - fly.f[k]) * e;
      if (fly.lz) cam.dist = Math.exp(fly.lz[0] + (fly.lz[1] - fly.lz[0]) * e); if (fly.p >= 1) { var d = fly.done; fly = null; if (d) d(); } if (o.change) o.change();
    } else if (!pts.size && (Math.abs(vYaw) > 1e-4 || Math.abs(vPitch) > 1e-4)) { cam.yaw += vYaw; cam.pitch = cl(cam.pitch + vPitch, lim[0], lim[1]); var q = Math.pow(0.04, dt); vYaw *= q; vPitch *= q; }
  };
  return Z;
};
