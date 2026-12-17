function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const mask = params.get('mascara');
  params.delete('mascara');
  const [k, v] = params.entries().next().value || [];
  if (mask) cambiarVista(mask);
  else if (k !== 'nodo' && k !== 'ev') cambiarVista('oceano', false);
  if (k === 'fauna') {
    galeria.abrir(v);
    return;
  }
  if (galeria.activa()) galeria.salir(false);
  if (k === 'explorar') {
    $('#reset').click();
    return;
  }
  if (k === 'nodo') HOOK.node(v);
  else if (k === 'ev') HOOK.ev(v);
  else if (k === 'serpiente') {
    showSerpent();
    G.tgt.copy(SER.headPos);
    G.dist = 150;
    lastI = performance.now();
  } else if (k === 'mocap') {
    showMocap();
    G.tgt.copy(SQ.pos);
    G.dist = 130;
    lastI = performance.now();
  } else if (k === 'andes') {
    showAndes();
    G.tgt.copy(LM.pos);
    G.dist = 130;
    lastI = performance.now();
  } else if (k === 'cima') goCima();
  else if (k === 'catalogo') CAT.open();
  else if (k === 'vista') setView(v);
  else if (k === 'calc') CALC.open();
  else if (k === 'recolector') {
    ensureLevel(4);
    showRec();
    G.tgt.copy(RACK.c).add(V(0, 10, 0));
    G.dist = 130;
    lastI = performance.now();
  } else if (k === 'escena') {
    if (!presOn) $('#presbtn').click();
    tourGo(cl((+v || 1) - 1, 0, SCENES.length - 1));
  }
}

cambioEntrada = (accion, masc) => {
  if (accion === 'directo') {
    if (location.hash.startsWith('#mascara=')) applyHash();
    else if (location.hash) requestAnimationFrame(() => applyHash());
    else cambiarVista('oceano');
    return;
  }
  cambiarVista(['tour', 'presentar'].includes(accion) ? 'oceano' : masc);
  if (accion === 'fauna') galeria.abrir('delfin', true);
  else if (accion.startsWith('nodo=')) {
    HOOK.node(accion.slice(5));
    card.focus({ preventScroll: true });
  } else if (accion === 'tour') tourStart();
  else if (accion === 'presentar') $('#presbtn').click();
  else if (accion === 'buscar') abrirTarea('explorar', true);
  else $('#mascara').focus();
};
