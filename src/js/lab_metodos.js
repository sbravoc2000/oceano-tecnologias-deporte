// Selección editorial para contrastar el método, separada de documentos temáticos.
const lecturas8 = {
  salto: ['pm32822710', 'pm28416900', 'pm20647944', 'pm32466091'],
  nordico: ['bahr2016', 'nordbord', 'pm34876406'],
  plantar: ['pmaps', 'pm23454044', 'pm35061597'],
  natacion: ['pm28352243', 'pm34021091', 'pm21719017'],
  carrera: ['pm18978613', 'pm24531428', 'pm22004326'],
  carga: ['pm31579026', 'pm30978125'],
  tecnica: ['pm34380101', 'winter74', 'pm38114592'],
};
const metodologicas = (k) => (lecturas8[k] || []).map((id) => index[id]).filter(Boolean);
const metodoTit = () => t('Lecturas sobre el método', 'Method readings', 'Leituras do método');
const ideas8 = {
  salto: [
    [
      'Cuenta fotogramas entre despegue y contacto. Divide por la frecuencia real del vídeo y multiplica por 1 000. Revisa los casos dudosos a ciegas.',
      'Divide airborne frames by the true recording rate and multiply by 1,000. Review disputed frames blinded.',
      'Divida os quadros de voo pela taxa real e multiplique por 1 000. Revise as dúvidas às cegas.',
    ],
    [
      'Calcula el intervalo entre la última y la primera interrupción de la barrera óptica. Contrasta cada evento con el umbral de fuerza fijado antes de la prueba.',
      'Time the optical gap. Match each event to a prespecified force threshold.',
      'Meça a janela óptica. Compare cada evento com o limiar de força predefinido.',
    ],
    [
      'Detecta los dos eventos en los tobillos del vídeo y sincronízalos con la plataforma. Reserva la fuerza como referencia independiente. No la uses para corregir el vídeo de prueba.',
      'Detect ankle events in video and synchronize with the force plate. Keep reference force out of the test algorithm.',
      'Detecte eventos no tornozelo e sincronize com a plataforma. Separe a força de referência do algoritmo.',
    ],
  ],
  nordico: [
    [
      'Traza la línea hombro–cadera en vista lateral y mide su ángulo respecto de la vertical en un evento acordado por dos observadores. Registra por separado la flexión de cadera.',
      'Measure shoulder–hip angle to vertical at an agreed event. Record hip flexion separately.',
      'Meça o ângulo ombro–quadril com a vertical no evento definido. Registre a flexão de quadril.',
    ],
    [
      'Obtén hombro y cadera del vídeo. Señala oclusiones y revisa la pérdida de control cuadro a cuadro sin mostrar al observador la salida automática.',
      'Estimate shoulder and hip in video. Flag occlusion and review loss of control blinded.',
      'Estime ombro e quadril no vídeo. Revise oclusões e perda de controle às cegas.',
    ],
    [
      'Compara la orientación inercial del tronco con marcadores ópticos al mismo instante. Registra la deriva respecto a la postura inicial.',
      'Compare trunk orientation against optical markers at the same instant. Record drift.',
      'Compare o tronco com marcadores ópticos sincronizados e registre a deriva.',
    ],
  ],
  plantar: [
    [
      'Calibra cada zona del material con cargas conocidas sobre un área medida. Repite carga y descarga para cuantificar histéresis y deriva antes de ensayar la plantilla.',
      'Calibrate each cell with known loads and areas. Test loading and unloading for drift and hysteresis.',
      'Calibre cada zona com cargas e áreas conhecidas. Teste deriva e histerese.',
    ],
    [
      'Alinea las regiones anatómicas de ambas matrices. Excluye celdas saturadas y documenta cuánta superficie queda sin lectura.',
      'Align pressure regions. Flag saturated cells and report missing area.',
      'Alinhe regiões de pressão. Marque saturações e áreas sem leitura.',
    ],
    [
      'Prueba ambos sistemas por separado sobre el mismo banco de carga. No superpongas plantillas. Compara las medias regionales con la carga de referencia.',
      'Test each system separately under identical bench loads. Never stack insoles.',
      'Teste cada sistema em separado na mesma bancada. Não sobreponha palmilhas.',
    ],
  ],
  natacion: [
    [
      'Cuenta los fotogramas entre dos entradas sucesivas de la misma mano. Excluye virajes y contrasta el intervalo con una segunda grabación sincronizada.',
      'Time successive same-hand entries. Exclude turns and compare with a second synchronized camera.',
      'Cronometre entradas da mesma mão. Exclua viradas e compare com outra câmera sincronizada.',
    ],
    [
      'Busca un patrón cíclico en el sensor de cabeza. Comprueba si una oscilación equivale a una o a dos entradas de mano y separa los ciclos con respiración.',
      'Check whether a head-sensor cycle corresponds to one or two hand entries. Separate breathing cycles.',
      'Relacione ciclos do sensor de cabeça com entradas de mão. Separe os ciclos respiratórios.',
    ],
    [
      'Alinea señales del brazo y del reloj con una marca visible en el vídeo. Confirma antes la posibilidad de exportar muestras con tiempo y el uso acuático autorizado.',
      'Align arm and watch signals to a video cue. Check sample export and aquatic use first.',
      'Alinhe braço e relógio com o vídeo. Verifique a exportação e o uso aquático.',
    ],
  ],
  carrera: [
    [
      'Fija dos líneas visibles. Define qué punto del tronco debe cruzarlas y comprueba el paralaje antes de calcular el intervalo en vídeo.',
      'Specify the trunk point crossing two lines. Check parallax before timing.',
      'Defina o ponto do tronco que cruza as linhas. Verifique a paralaxe.',
    ],
    [
      'Vincula la señal de salida al registro de llegada. Calcula el desfase del reloj y revisa si el torso o la mano activó cada detección.',
      'Synchronize the start with the finish image. Check clock offset and hand triggers.',
      'Sincronize a saída e a imagem de chegada. Verifique atrasos e disparos pela mão.',
    ],
    [
      'Interpola los cruces de línea con posición local. Usa el radar como comprobación de velocidad y las fotocélulas para verificar el tiempo.',
      'Interpolate gate times from local position. Use radar to check speed and gates to check time.',
      'Interpole tempos com posição local. Confira velocidade por radar e tempo por fotocélulas.',
    ],
  ],
  carga: [
    [
      'Separa los intervalos entre latidos por etapa. Marca pérdidas y artefactos antes de calcular la frecuencia media ponderada por tiempo.',
      'Group beat intervals by stage. Check missing beats and artifacts before time-weighted averaging.',
      'Separe intervalos por etapa. Revise perdas e artefatos antes da média temporal.',
    ],
    [
      'Alinea la señal óptica y la banda de pecho con el reloj del ECG. Compara cada sensor con el ECG en reposo y con movimiento.',
      'Match optical and chest signals to the ECG clock. Compare each at rest and with motion.',
      'Sincronize sensor óptico, cinta e ECG. Compare em repouso e em movimento.',
    ],
    [
      'Revisa la detección de latidos del parche frente a otro ECG independiente. Separa los periodos con artefactos. La frecuencia media por sí sola no estima fatiga.',
      'Check patch beats against independent ECG. Mean rate alone cannot quantify fatigue.',
      'Compare o adesivo a outro ECG. A frequência média sozinha não mede fadiga.',
    ],
  ],
  tecnica: [
    [
      'Marca tres puntos anatómicos en el plano de movimiento. Mantén fija la cámara y registra el mismo evento. Documenta los ensayos con rotación fuera del plano.',
      'Mark three landmarks with a fixed camera. Report out-of-plane rotation.',
      'Marque três pontos com câmera fixa e registre rotações fora do plano.',
    ],
    [
      'Calcula el ángulo a partir de tres puntos estimados por vídeo. Marca los fotogramas con oclusión y cuantifica cuántos requieren corrección manual.',
      'Compute a video angle from three landmarks and count manual corrections.',
      'Calcule o ângulo com três pontos e conte as correções manuais.',
    ],
    [
      'Alinea ejes anatómicos del sistema inercial y del óptico. Expresa ambos ángulos con la misma convención y compara el mismo instante.',
      'Align anatomical axes and angle conventions. Compare at the same instant.',
      'Alinhe eixos e convenções de ângulo. Compare no mesmo instante.',
    ],
  ],
};
const receta8 = (k, r) => (ideas8[k] ? L(ideas8[k][r]) : consignas()[r]);

// Componentes que permiten discutir el principio físico. No se infiere que protejan la propuesta.
const patentesGuia8 = {
  salto: ['edgerton', 'galga', 'ep2785424'],
  nordico: ['elgon', 'ep2785424'],
  plantar: ['fsr', 'galga', 'ep3906098'],
  natacion: ['ep3429704'],
  carrera: ['rfid', 'ep3664902'],
  carga: ['aoyagi'],
  tecnica: ['elgon', 'ep2785424', 'ep3154648'],
};
const patentesDe = (k, q) =>
  patentesGuia8[k]
    ? patentesGuia8[k].map((id) => index[id])
    : recuperar(
        tecnologias.filter((x) => x.type === 'pt'),
        q,
        5,
      );
const avisoPat = () =>
  t(
    'En los casos guiados se muestran antecedentes de componentes o del ámbito deportivo. En preguntas abiertas se buscan coincidencias de palabras. Revisa el alcance de las reivindicaciones. La novedad y la libertad de operación requieren otras búsquedas.',
    'Guided cases show related components or sports. Open topics use keywords. Check claims and conduct separate novelty and freedom-to-operate searches.',
    'Casos guiados mostram componentes ou esportes afins. Perguntas abertas usam palavras-chave. Confira as reivindicações, novidade e liberdade de operação.',
  );
function evidenciaDe(k, nodos) {
  const g = guias[k || 'abierta'];
  const guiado = {
    salto: /salto|pliometr|countermovement/,
    nordico: /isquio|hamstring|nordic/,
    plantar: /plantar|plantilla|baropod/,
    natacion: /natacion|nadadores|swimm/,
    carrera: /sprint|carrera|velocidad de carrera|esprint/,
    carga: /frecuencia cardiaca|carga interna|carga de entrenamiento|heart rate/,
    tecnica: /cinematica|marcha|captura de movimiento|motion capture/,
  }[k];
  const asociada = unique(nodos.flatMap((n) => docs.get(n.id) || []));
  if (!guiado) return asociada.slice(0, 5);
  const coincide = (n) => guiado.test(latin(n.name + ' ' + n.tema + ' ' + n.avance));
  return unique(
    [doc.find((e) => e.id === g[6]), ...asociada.filter(coincide), ...doc.filter(coincide)].filter(Boolean),
  ).slice(0, 5);
}
