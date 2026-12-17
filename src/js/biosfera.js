// Fauna de orientación. Mallas cerradas por secciones con color por vértice y articulación por especie.
function animal81(tipo) {
  const P = [],
    C = [],
    F = [],
    pi = Math.PI,
    s = Math.sin,
    c = Math.cos,
    tau = 2 * pi;
  const color = (h) => new THREE.Color(h);
  function bandas(n, m, fn) {
    const ini = P.length / 3;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j < m; j++) {
        const [x, y, z, h] = fn(i / n, (tau * j) / m, i, j);
        P.push(x, y, z);
        const col = typeof h === 'string' ? color(h) : h;
        C.push(col.r, col.g, col.b);
        const a = ini + i * m + j,
          b = ini + i * m + ((j + 1) % m);
        if (i < n) F.push(a, b, a + m, b, b + m, a + m);
      }
  }
  function bola(x, y, z, a, b, d, h, n = 6, m = 10) {
    bandas(n, m, (t, r) => [x + a * c(r) * s(t * pi), y - b * c(t * pi), z + d * s(r) * s(t * pi), h]);
  }
  function brazo(q, h, m = 7) {
    bandas(q.length - 1, m, (t, a, i) => {
      const [x, y, z, r, rr = r] = q[i],
        at = q[Math.min(i + 1, q.length - 1)],
        bt = q[Math.max(0, i - 1)];
      const eje = V(at[0] - bt[0], at[1] - bt[1], at[2] - bt[2]).normalize();
      const e = V(0, 0, 1);
      if (Math.abs(eje.z) > 0.91) e.set(0, 1, 0);
      e.cross(eje).normalize();
      const pos = V(x, y, z)
        .addScaledVector(e, r * c(a))
        .addScaledVector(eje.clone().cross(e), rr * s(a));
      return [pos.x, pos.y, pos.z, typeof h === 'function' ? h(t, a) : h];
    });
  }
  function aleta(q, h, ancho = 0.08) {
    const mitad = q.reduce((r, p) => r.add(V(...p)), V(0, 0, 0)).divideScalar(q.length);
    const normal = V(...q[0])
      .sub(mitad)
      .cross(V(...q[1]).sub(mitad))
      .normalize();
    bandas(2, q.length, (t, a, i, j) => {
      const p = i === 1 ? V(...q[j]) : mitad.clone().addScaledVector(normal, (t - 0.5) * 2 * ancho);
      return [p.x, p.y, p.z, color(h).multiplyScalar(i === 1 ? 0.89 : 1.22)];
    });
  }
  function ojo(x, y, z, d) {
    const k = Math.sign(z) || 1;
    bola(x, y, z, d, d * 0.9, d * 0.6, '#d69b4a');
    bola(x + 0.09 * d, y, z + k * d * 0.38, d * 0.81, d * 0.79, d * 0.57, '#000712');
    bola(x + 0.3 * d, y + 0.28 * d, z + k * d * 0.91, d * 0.2, d * 0.2, d * 0.11, '#ffffff', 4, 6);
  }
  const shark = tipo === 7,
    ballena = tipo === 0,
    pez = tipo === 2;
  if (shark || ballena || pez) {
    const lomo = shark ? '#5083a2' : ballena ? '#286181' : '#027ca2';
    const rad = ballena
      ? [0.02, 0.21, 0.26, 0.37, 0.49, 0.63, 0.84, 0.93, 0.95, 0.96, 0.9, 0.81, 0.79, 0.75, 0.61, 0.42, 0.03]
      : [
          0.025, 0.22, 0.26, 0.29, 0.38, 0.48, 0.62, 0.72, 0.78, 0.82, 0.8, 0.75, 0.69, 0.6, 0.44, 0.24,
          0.018,
        ];
    bandas(32, 22, (t, a, i) => {
      const r = (rad[Math.floor(i / 2)] + rad[Math.ceil(i / 2)]) / 2,
        y = s(a),
        z = c(a);
      let col = color(lomo).lerp(color('#ccf7ee'), cl((0.04 - y) * 2.7, 0, 1));
      if (pez && y > 0.1 && s(t * 44) > 0.27) col = color('#ffb632');
      if (ballena && t > 0.55 && y < -0.2) col.multiplyScalar(0.85 + 0.13 * c(a * 24));
      return [(t - 0.5) * 8, r * y + 0.14 * s(t * 3.4), z * r * (ballena ? 0.93 : 0.84), col];
    });
    for (const k of [-1, 1]) {
      ojo(2.5, 0.22, k * (ballena ? 0.695 : 0.493), ballena ? 0.102 : 0.118);
      aleta(
        [
          [1.5, 0, 0.46 * k],
          [0.6, -0.13, 1.4 * k],
          [-1.52, -0.88, 2.15 * k],
          [-1.25, -0.57, 1.7 * k],
          [0.34, -0.1, 0.46 * k],
        ],
        ballena ? '#afd1cf' : lomo,
        0.14,
      );
      if (ballena)
        aleta(
          [
            [-2.8, 0, 0],
            [-3.14, 0.2, k * 1.5],
            [-3.96, 0.45, 2.03 * k],
            [-3.84, 0.13, 0.56 * k],
            [-3.63, 0.09, 0],
          ],
          lomo,
          0.17,
        );
      const q = ballena
        ? [
            [3.94, 0.03, 0.1],
            [3.7, 0.018, 0.386],
            [3.5, 0.012, 0.56],
            [3, 0.02, 0.707],
            [2.5, 0.035, 0.688],
          ]
        : [
            [3.76, -0.066, 0.06],
            [3.38, -0.155, 0.215],
            [3.02, -0.21, 0.36],
            [2.56, -0.13, 0.451],
            [2.24, -0.04, 0.512],
          ];
      brazo(
        q.map(([x, y, z]) => [x, y, z * k, 0.028]),
        '#061c32',
      );
      if (shark)
        for (let j = 0; j < 5; j++)
          brazo(
            [
              [1.92 - 0.145 * j, 0.4, 0.55 * k, 0.012],
              [1.83 - 0.16 * j, 0.2, (0.587 + 0.023 * j) * k, 0.026],
              [1.91 - 0.148 * j, -0.075, 0.59 * k, 0.005],
            ],
            '#102e40',
            5,
          );
      if (ballena)
        for (let j = 0; j < 7; j++)
          bola(2.5 + 0.17 * j, 0.57 - 0.034 * j, 0.52 * k, 0.04, 0.048, 0.043, '#72a8b2', 3, 5);
    }
    if (!ballena)
      aleta(
        [
          [-2.7, 0.2, 0],
          [-4.62, 1.75, 0],
          [-4.28, 0.73, 0],
          [-3.8, 0.03, 0],
          [-4.24, -1.07, 0],
          [-3.37, -0.69, 0],
          [-2.8, -0.15, 0],
        ],
        lomo,
        0.1,
      );
    aleta(
      shark
        ? [
            [0.9, 0.76, 0],
            [0.26, 1.58, 0],
            [-0.3, 1.99, 0],
            [-0.36, 1.38, 0],
            [-0.8, 0.72, 0],
          ]
        : [
            [-1.16, 0.63, 0],
            [-1.91, 1, 0],
            [-1.95, 0.7, 0],
            [-2.25, 0.37, 0],
          ],
      lomo,
      0.105,
    );
    if (shark)
      aleta(
        [
          [-1.59, 0.39, 0],
          [-2.16, 0.83, 0],
          [-2.19, 0.46, 0],
          [-2.43, 0.29, 0],
        ],
        lomo,
      );
  }
  if (tipo === 1) {
    bola(-0.33, 0, 0, 2.41, 0.93, 1.8, '#cda25f', 10, 24);
    bandas(10, 28, (t, a, i, j) => [
      -0.38 + 2.48 * s(t * pi * 0.5) * c(a),
      0.16 + 1.06 * c(t * pi * 0.5),
      1.88 * s(t * pi * 0.5) * s(a),
      i === 10
        ? '#f5dfac'
        : color(
            ['#4d7143', '#8da844', '#956b37', '#485e32'][
              (Math.floor(j / 3 + i * 0.15) + Math.floor(i / 4)) % 4
            ],
          ).lerp(color('#efcc79'), i % 4 === 0 ? 0.43 : 0.02),
    ]);
    bola(1.83, 0.06, 0, 0.86, 0.5, 0.54, '#82a565');
    bola(2.53, 0.21, 0, 0.81, 0.628, 0.68, '#b0b45d');
    for (const k of [-1, 1]) {
      ojo(2.86, 0.39, 0.536 * k, 0.158);
      brazo(
        [
          [3.28, 0.12, 0.085 * k, 0.023],
          [3.02, 0.03, 0.55 * k, 0.026],
          [2.49, 0, 0.636 * k, 0.015],
        ],
        '#263b34',
        4,
      );
      aleta(
        [
          [1.55, 0, 0.99 * k],
          [1.18, -0.16, 2.52 * k],
          [-0.7, -0.74, 3.64 * k],
          [-1.38, -0.94, 3.65 * k],
          [-0.06, -0.25, 2.25 * k],
          [0.36, 0, 1.04 * k],
        ],
        '#b9c76b',
        0.21,
      );
      aleta(
        [
          [-1.54, 0, 0.85 * k],
          [-2.01, 0, 1.94 * k],
          [-2.97, -0.32, 2.18 * k],
          [-2.22, -0.1, 0.74 * k],
        ],
        '#879955',
        0.18,
      );
      for (let i = 0; i < 7; i++)
        bola(2.07 + i * 0.081, 0.56 + 0.14 * s(i), k * 0.478, 0.11, 0.088, 0.085, '#344b33', 3, 5);
    }
  }
  if (tipo === 5) {
    bola(0, 0.17, 0, 1.75, 0.865, 1.19, '#ee6635', 9, 19);
    for (const k of [-1, 1]) {
      bola(k * 0.74, 0.78, 0.69, 0.22, 0.36, 0.19, '#fba455');
      ojo(k * 0.74, 1.01, 0.84, 0.196);
      for (let i = 0; i < 4; i++)
        brazo(
          [
            [1.13 * k, 0, 0.48 - i * 0.35, 0.21],
            [(1.92 + i * 0.25) * k, 0.12 - i * 0.12, 0.6 - i * 0.41, 0.154],
            [(2.48 + i * 0.29) * k, -0.4 - i * 0.13, 0.41 - i * 0.39, 0.105],
            [(2.55 + i * 0.2) * k, -1.37 + i * 0.075, 0.6 - i * 0.4, 0.012],
          ],
          (t) => color('#f67236').lerp(color('#ffd874'), t),
        );
      brazo(
        [
          [1.15 * k, 0, 0.64, 0.34],
          [2 * k, 0.34, 1.04, 0.29],
          [2.38 * k, 0.96, 1.21, 0.23],
        ],
        '#ca4325',
      );
      bola(2.35 * k, 1.14, 1.12, 0.619, 0.55, 0.42, '#f5682f');
      brazo(
        [
          [2.42 * k, 1.19, 1.13, 0.35],
          [2.79 * k, 1.77, 1.17, 0.245],
          [2.58 * k, 2.3, 1.17, 0.012],
        ],
        '#ff8443',
      );
      brazo(
        [
          [2.16 * k, 1.35, 1.12, 0.26],
          [1.9 * k, 1.89, 1.17, 0.175],
          [1.98 * k, 2.15, 1.17, 0.016],
        ],
        '#ffbd64',
      );
    }
  }
  if (tipo === 3) {
    for (let i = 0; i < 7; i++) {
      let x = i - 3,
        y = Math.abs(s(i * 3.81)) * 2.3;
      let h = ['#e4506e', '#f6904e', '#ff6956', '#987ef4'][i % 4];
      brazo(
        [
          [x * 0.6, -1.62, 0, 0.38],
          [x * 0.83, -0.68, 0, 0.216],
          [x, 0.21 + y * 0.37, 0.06, 0.14],
          [x - 0.25, 0.41 + y, -0.14, 0.06],
        ],
        h,
      );
      for (const k of [-1, 1])
        brazo(
          [
            [x * 0.86, -0.47, 0.12, 0.173],
            [x + 0.47 * k, 0.2, 0.42, 0.134],
            [x + 0.44 * k, 0.53 + y * 0.45, 0.68, 0.07],
          ],
          h,
        );
    }
  }
  if (tipo === 8) {
    bola(0, 0.24, 0.45, 1.34, 1.34, 1.34, '#ffd6f4', 15, 20);
    for (let i = 0; i < 15; i++) {
      const a = (i * pi) / 14;
      brazo(
        [
          [0, -1.6, 0, 0.26],
          [2 * c(a), -0.95, 1.37 * s(a), 0.415],
          [2.8 * c(a), -0.49, 2.34 * s(a), 0.32],
        ],
        i % 2 ? '#c587b1' : '#ffd9b8',
      );
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  geo.setIndex(F);
  geo.computeVertexNormals();
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexColors: true,
    uniforms: { t: { value: 0 }, id: { value: tipo } },
    vertexShader: `uniform float t,id;varying vec3 col,N,pos;
 void main(){
 vec3 p=position;float a=sin(1.82*t+.75*p.x);
 if(id==0.)p.y+=a*.079*max(0.,-p.x)*max(0.,-p.x);
 if(id==7.||id==2.)p.z+=a*.095*max(0.,-p.x)*max(0.,-p.x);
 if(id==1.)p.y+=sin(t*2.)*max(0.,abs(p.z)-1.74)*.81;
 if(id==5.)p.y+=.17*sin(t*3.1+p.x)*max(0.,p.y);
 if(id==3.)p.x+=.09*sin(t*1.76+p.y)*max(0.,p.y);
 pos=position;col=color;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying vec3 col,N,pos;uniform float t,id;
 void main(){
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 vec3 l=normalize(vec3(-.32,.87,.44));
 float lum=.47+.58*max(0.,dot(n,l));
 float spec=pow(max(0.,dot(n,normalize(l+vec3(0,0,1)))),28.);
 float edge=pow(1.-abs(n.z),3.);
 float w=sin(pos.x*3.+pos.z*2.8+sin(pos.y*7.)+.77*t);
 float glint=pow(abs(w),19.)*.146*smoothstep(-.4,.8,pos.y);
 float mote=fract(sin(dot(floor(pos.xy*31.),vec2(42.,12.2)))*438.21);
 vec3 rgb=col*(lum+glint+.067*mote)+vec3(.46,.9,1.)*(spec*.5+edge*.36);
 gl_FragColor=vec4(rgb,1.); }`,
  });
  return new THREE.Mesh(geo, mat);
}
