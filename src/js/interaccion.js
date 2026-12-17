// interacción
const el = renderer.domElement;
el.style.touchAction = 'none';
// Un toque en el lienzo ya se resuelve en pointerup. Su clic de compatibilidad
// podría activar el botón de la ficha que acaba de aparecer bajo el dedo.
el.addEventListener('touchstart', e => {if(e.cancelable)e.preventDefault()}, {passive:false});
const ptrs = new Map();
let down = null,
  pinch = null;
function nearest(x, y, tol) {
  let best = null,
    bd = tol;
  for (const it of ALL) {
    if (!it.shown) continue;
    lv.copy(it.pos);
    const s = scr(lv);
    if (!s) continue;
    const d = Math.hypot(s[0] - x, s[1] - y);
    if (d < bd) {
      bd = d;
      best = it;
    }
  }
  return best;
}
function pickEv(x, y) {
  if (!L('ser')) return null;
  let best = null,
    bs = 1;
  const f = H / (2 * Math.tan((camera.fov * Math.PI) / 360));
  for (const e of EVD) {
    if (!e.shown) continue;
    const q = scr(lv.copy(e.pos));
    if (!q) continue;
    const r = Math.max(18, (2.6 * f) / camera.position.distanceTo(e.pos)),
      d = Math.hypot(q[0] - x, q[1] - y) / r;
    if (d < bs) {
      bs = d;
      best = e;
    }
  }
  return best;
}
function pickBody(x, y) {
  if (!L('ser')) return null;
  let bp = null,
    bd = 22;
  for (const p of SER.bp) {
    if (!p) continue;
    const q = scr(lv.copy(p));
    if (!q) continue;
    const d = Math.hypot(q[0] - x, q[1] - y);
    if (d < bd) {
      bd = d;
      bp = p;
    }
  }
  if (!bp) return null;
  let be = null,
    dd = 1e9;
  for (const e of EVD) {
    if (!e.shown) continue;
    const d = e.pos.distanceToSquared(bp);
    if (d < dd) {
      dd = d;
      be = e;
    }
  }
  return be || 'serpiente';
}
function pickPearl(x, y) {
  if (!L('cima')) return null;
  let b = null,
    bd = 26;
  for (const p of PEARLS) {
    const q = scr(lv.copy(p.pos));
    if (!q) continue;
    const d = Math.hypot(q[0] - x, q[1] - y);
    if (d < bd) {
      bd = d;
      b = p;
    }
  }
  return b;
}
function hover(x, y) {
 const ce=vida81.pulpo(x,y);
 if(ce){el.style.cursor='pointer';tip.textContent='Abrir · '+ce.name;tip.hidden=false;tip.style.transform='translate('+Math.max(5,Math.min(x+16,W-285))+'px,'+(y+14)+'px)';return}
  const pp = pickPearl(x, y);
  if (pp) {
    const e = pp.e,
      d = e && DECBY[e.dec];
    el.style.cursor = 'pointer';
    tip.innerHTML = `<span style="color:${pp.au ? '#d9b8ff' : '#ffe1a0'}">${esc(pp.k)}</span>${e ? ` · #${e.rank} · ${e.score} puntos · <span style="color:${d.c}">${esc(d.n)}</span> · TRL ${e.trl}` : ''}<br>${esc(pp.inv.titulo || '')}`;
    tip.hidden = false;
    tip.style.transform = `translate(${Math.min(x + 14, W - 290)}px,${y + 14}px)`;
    return;
  }
  const ev =
    pickEv(x, y) ||
    (() => {
      const b = pickBody(x, y);
      return b && b !== 'serpiente' ? b : null;
    })();
  if (ev) {
    el.style.cursor = 'pointer';
    tip.innerHTML = `<span style="color:${TEMAC[ev.tema]}">${esc(ev.tema)}</span> · ${esc(ev.name)} <em>${ev.year}</em>`;
    tip.hidden = false;
    tip.style.transform = `translate(${Math.min(x + 14, W - 290)}px,${y + 14}px)`;
    return;
  }
  const it = nearest(x, y, 16);
  el.style.cursor = it ? 'pointer' : '';
  if (!it) {
    tip.hidden = true;
    return;
  }
  tip.innerHTML = `${esc(it.name)} <em>${esc(fmt(it.year, it.approx))}</em>`;
  tip.hidden = false;
  tip.style.transform = `translate(${Math.min(x + 14, W - 290)}px,${y + 14}px)`;
}
const MIND = 5,
  RAYC = new THREE.Raycaster(),
  _nd = new THREE.Vector2(),
  _pl = new THREE.Plane(),
  _dir = V(0, 0, 0),
  _hit = V(0, 0, 0);
function clampTgt() {
  G.tgt.y = cl(G.tgt.y, -200, 78);
  const r = Math.hypot(G.tgt.x, G.tgt.z);
  if (r > 170) {
    G.tgt.x *= 170 / r;
    G.tgt.z *= 170 / r;
  }
}
function rayPoint(cx, cy) {
  const r = el.getBoundingClientRect();
  _nd.set(((cx - r.left) / r.width) * 2 - 1, (-(cy - r.top) / r.height) * 2 + 1);
  RAYC.setFromCamera(_nd, camera);
  camera.getWorldDirection(_dir);
  _pl.setFromNormalAndCoplanarPoint(_dir, tgt);
  return RAYC.ray.intersectPlane(_pl, _hit) ? _hit.clone() : null;
}
function zoomAt(cx, cy, f) {
  const nd = cl(G.dist * f, MIND, 440),
    k = 1 - nd / G.dist,
    P = rayPoint(cx, cy);
  if (P) G.tgt.addScaledVector(P.sub(G.tgt), k);
  G.dist = nd;
  clampTgt();
  lastI = performance.now();
}
function panBy(dx, dy) {
  const s_ = G.dist * 0.0017,
    rt = V(0, 0, 0),
    up = V(0, 0, 0);
  camera.matrixWorld.extractBasis(rt, up, _dir);
  G.tgt.addScaledVector(rt, -dx * s_).addScaledVector(up, dy * s_);
  clampTgt();
}
el.addEventListener('dblclick', (e) => {
  const P = rayPoint(e.clientX, e.clientY);
  const near = N.filter((n) => n.shown)
    .map((n) => {
      const q = scr(lv.copy(n.pos));
      return q ? [n, Math.hypot(q[0] - e.clientX, q[1] - e.clientY)] : null;
    })
    .filter((x) => x && x[1] < 40)
    .sort((a, b) => a[1] - b[1])[0];
  if (near) G.tgt.copy(near[0].pos);
  else if (P) G.tgt.copy(P);
  G.dist = cl(G.dist * 0.45, MIND, 440);
  clampTgt();
  lastI = performance.now();
  hideHint();
});
el.addEventListener('contextmenu', (e) => e.preventDefault());
el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  lastI = performance.now();
  tip.hidden = true;
  if (ptrs.size === 1) down = { moved: 0, btn: e.button, shift: e.shiftKey };
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), y: (a.y + b.y) / 2 };
    if (down) down.moved = 99;
  }
});
el.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId);
  if (!p) {
    if (e.pointerType === 'mouse') hover(e.clientX, e.clientY);
    return;
  }
  const dx = e.clientX - p.x,
    dy = e.clientY - p.y;
  p.x = e.clientX;
  p.y = e.clientY;
  lastI = performance.now();
  if (down) down.moved += Math.abs(dx) + Math.abs(dy);
  if (ptrs.size === 2 && pinch) {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1,
      my = (a.y + b.y) / 2;
    G.dist = cl((G.dist * pinch.d) / d, MIND, 440);
    G.tgt.y = cl(G.tgt.y + ((my - pinch.y) * 0.35 * G.dist) / 150, -200, 20);
    pinch = { d, y: my };
    return;
  }
  if (down && (down.btn === 2 || down.btn === 1 || down.shift)) {
    panBy(dx, dy);
    return;
  }
  G.az += dx * 0.006;
  G.pol = cl(G.pol - dy * 0.005, 0.2, 2.7);
});
el.addEventListener('pointerup', (e) => {
  ptrs.delete(e.pointerId);
  if (ptrs.size < 2) pinch = null;
  if (down && ptrs.size === 0) {
    if (down.moved < 7) {
      // Un toque cerca del centro tiene prioridad sobre los márgenes de los seres vecinos.
      let distancia = 9,
        accion = null;
      const probar = (obj, fn) => {
        const q = scr(obj.pos);
        if (!q) return;
        const d = Math.hypot(q[0] - e.clientX, q[1] - e.clientY);
        if (d < distancia) {
          distancia = d;
          accion = fn;
        }
      };
      const n = nearest(e.clientX, e.clientY, 9);
      if (n) probar(n, () => select(n, false));
      if (L('ser')) for (const doc of EVD) if (doc.shown) probar(doc, () => showEvid(doc));
      if (L('cima')) {
        for (const p of PEARLS)
          probar(p, () => {
            selPearl = p;
            showFicha(p.inv);
          });
        probar(CO, showAgent);
        probar(AO, showAuto);
        probar(RC, showRec);
        if (FO.shown) probar(FO, showFrontier);
      }
      const pulpoElegido=vida81.pulpo(e.clientX,e.clientY);
      if(pulpoElegido&&(!accion||distancia>3||n===pulpoElegido)){down=null;tip.hidden=true;vida81.irPulpo(pulpoElegido);return}
      if (accion) {
        down = null;
        accion();
        return;
      }
      const pk = (o, t) => {
        const q = o && scr(lv.copy(o));
        return q && Math.hypot(q[0] - e.clientX, q[1] - e.clientY) < t;
      };
      if (DOL.g.visible && !presOn && pk(DOL.pos, 34)) {
        galeria.abrir('delfin');
        down = null;
        return;
      }
      const pr = pickPearl(e.clientX, e.clientY);
      if (pr) {
        selPearl = pr;
        showFicha(pr.inv);
        down = null;
        return;
      }
      if (SQ.shown && pk(SQ.pos, 36)) {
        showMocap();
        down = null;
        return;
      }
      if (LM.shown && pk(LM.pos, 36)) {
        showAndes();
        down = null;
        return;
      }
      if (L('ser') && pk(SER.headPos, 40)) {
        showSerpent();
        down = null;
        return;
      }
      const evp = pickEv(e.clientX, e.clientY) || pickBody(e.clientX, e.clientY);
      if (evp) {
        if (evp === 'serpiente') showSerpent();
        else showEvid(evp);
        down = null;
        return;
      }
      if (L('cima') && pk(CO.pos, 40)) {
        showAgent();
        down = null;
        return;
      }
      if (L('cima') && pk(AO.pos, 40)) {
        showAuto();
        down = null;
        return;
      }
      if (L('cima') && pk(RC.pos, 40)) {
        showRec();
        down = null;
        return;
      }
      const fs = FO.shown && scr(lv.copy(FO.pos));
      if (fs && Math.hypot(fs[0] - e.clientX, fs[1] - e.clientY) < 44) {
        showFrontier();
      } else select(nearest(e.clientX, e.clientY, e.pointerType === 'mouse' ? 20 : 32), false);
    }
    down = null;
  }
});
el.addEventListener('pointercancel', (e) => {
  ptrs.delete(e.pointerId);
  pinch = null;
  down = null;
});
el.addEventListener('pointerleave', () => {
  tip.hidden = true;
});
el.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
    if (e.shiftKey) {
      G.tgt.y = cl(G.tgt.y - ((dy || e.deltaX) * 0.06 * G.dist) / 150, -200, 45);
      lastI = performance.now();
    } else zoomAt(e.clientX, e.clientY, 1 + cl(dy, -120, 120) * 0.0013);
    hideHint();
  },
  { passive: false },
);
$('#zin').addEventListener('click', () => {
  G.dist = cl(G.dist * 0.8, MIND, 440);
  lastI = performance.now();
});
$('#zout').addEventListener('click', () => {
  G.dist = cl(G.dist * 1.25, MIND, 440);
  lastI = performance.now();
});
let hintT = setTimeout(() => hideHint(), 12000);
function hideHint() {
  const h = $('#hint');
  if (h && !h.hidden) {
    h.style.opacity = 0;
    setTimeout(() => (h.hidden = true), 700);
  }
}
el.addEventListener('contextmenu', (e) => e.preventDefault());

function resize() {
  W = innerWidth;
  H = innerHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  const dk = $('#dock').offsetHeight;
  document.documentElement.style.setProperty('--dock', dk + 'px');
  camera.setViewOffset(W, H, 0, (dk - 80) * 0.44, W, H);
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
try {
  new ResizeObserver(() => resize()).observe($('#dock'));
} catch (e) {}
resize();
G.dist = dist = base();
setTime(1);
