// Los mismos perfiles anatómicos para la carta y para el primer plano.
// Una malla por animal. Cada vértice guarda pigmentación, acabado y posición en reposo.
const fauna = (() => {
  const tau = 2 * Math.PI,
    { sin, cos, pow, sqrt, abs, max, min } = Math,
    tipos = ['delfin', 'calamar', 'frontera', 'consigna', 'automata', 'recolector', 'dorado'];
  const tintas = ['#758d9b', '#e68068', '#ee722e', '#33b497', '#9463dc', '#ee5243', '#ffa82a'];
  const roca = new THREE.Color('#03121e');
  function muestra() {
    // Una textura periódica para el jaspeado y los reflejos del agua.
    let sem = 7503;
    const azar = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    const s = 512,
      canales = new Uint8Array(s * s * 4);
    for (let i = 0; i < s * s; i++) {
      canales[i * 4 + 1] = azar() * 255;
      canales[i * 4 + 3] = 255;
    }
    for (let c of [0, 2]) {
      for (let r = 4; r <= 256; r *= 2) {
        const vals = Array.from({ length: r * r }, azar);
        for (let i = 0; i < s; i++) {
          const x = (i * r) / s,
            a = x | 0,
            b = (a + 1) % r,
            u = (x - a) ** 2 * (3 - 2 * (x - a));
          for (let j = 0; j < s; j++) {
            const y = (j * r) / s,
              d = (y | 0) * r,
              e = (d + r) % vals.length,
              v = (y % 1) ** 2 * (3 - 2 * (y % 1));
            const q =
              (vals[d + a] * (1 - u) + vals[d + b] * u) * (1 - v) +
              (vals[e + a] * (1 - u) + vals[e + b] * u) * v;
            canales[(j * s + i) * 4 + c] += q * 103 * (4 / r) ** 0.65;
          }
        }
      }
    }
    const m = new THREE.DataTexture(canales, s, s, THREE.RGBAFormat);
    m.magFilter = THREE.LinearFilter;
    m.minFilter = THREE.LinearMipMapLinearFilter;
    m.wrapS = m.wrapT = THREE.RepeatWrapping;
    m.generateMipmaps = true;
    m.needsUpdate = true;
    return m;
  }
  let moteado;
  const coleccion = new Map();
  const vert = `
 uniform float tiempo;
 uniform float especie;
 attribute vec3 tono;
 attribute float acabado;
 varying vec3 pos,cam,norm,pigmento;
 varying float piel;
 vec3 ondular(vec3 p) {
   float t=tiempo;
   if(especie<.5){
     float w=max(0.,(-p.z+.4)/5.7);
     float a=3.4*t+1.45*w;
     p.y+=1.25*w*w*sin(a)+.12*w*cos(a);
     p.z+=.21*w*w*w*sin(a)*sin(a);
     p.y+=.19*max(0.,abs(p.x)-1.2)*sin(2.2*t-p.z);
   }else if(especie<1.5){
     float w=max(0.,(-p.z-2.)*.122);
     p.x+=w*.87*sin(3.*t-5.*w+p.y*.75);
     p.y+=w*.86*cos(3.*t-5.6*w+p.x*.61)+.32*max(0.,abs(p.x)-1.25)*sin(p.z*1.45-3.5*t)*smoothstep(.0,3.,p.z);
     p.xy*=1.+.046*sin(t*3.8)*smoothstep(-.1,1.,p.z);
   }else{
     float w=smoothstep(1.45,7.9,length(vec3(p.x,min(0.,p.y),p.z)));
     float a=1.7*t+p.x*.8-p.z*.6;
     p.y+=w*.6*sin(a+.46*p.y);
     p.x+=w*.38*cos(a*.8);
     p.z+=w*.55*sin(a+p.y*.4);
     p.xz*=1.+.033*smoothstep(1.,4.,p.y)*sin(2.2*t);
   }
   return p;
 }
 void main(){
   pos=position;
   vec3 p=ondular(position);
   vec3 n=normal;
   #ifdef PRIMER_PLANO
   vec3 b=normalize(cross(n,abs(n.x)>.8?vec3(0.,1.,0.):vec3(1.,0.,0.)));
   vec3 a=cross(b,n);
   vec3 dn=cross(ondular(position+a*.018)-p,ondular(position+b*.018)-p);
   norm=normalize(normalMatrix*dn);
   #else
   norm=normalize(normalMatrix*n);
   #endif
   pigmento=tono;piel=acabado;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   cam=mv.xyz; gl_Position=projectionMatrix*mv;
 }`;
  const frag = `
 uniform float tiempo,especie,detalle;
 uniform sampler2D rugosidad;
 varying vec3 pos,cam,norm,pigmento;
 varying float piel;
 void main(){
   vec3 n=normalize(norm),v=normalize(-cam);
   vec3 base=pigmento;
   #ifdef PRIMER_PLANO
   vec2 st=vec2(pos.z+.72*pos.x,pos.y-.39*pos.x+.12*pos.z);
   if(especie>1.5)st+=.23*vec2(sin(3.*pos.x+pos.y),cos(2.1*pos.z+pos.x));
   float brillo=0.19,ex=42.;
   if(detalle>.5){
     vec3 q=texture2D(rugosidad,st*.31).rgb;
     vec3 r=texture2D(rugosidad,(st+q.rb*.07)*1.77).rgb;
     if(piel<.5){
       if(especie<.5){
         base*=.93+.12*q.r+.043*r.g;
         brillo=.48;ex=39.;
       }else{
         float s=especie<1.5?.47:1.;
         float patron=smoothstep(.23,.62,q.b*.54+q.r*.23+r.r*.23);
         base*=mix(.48,1.20,patron);
         base=mix(base,vec3(1.,.82,.64),smoothstep(.57,.72,q.r*.6+r.b*.4)*.84*s);
         base*=.86+.24*r.g;
         vec2 id=(st+.134*q.rb+.076*r.rb)*(especie<1.5?20.:9.);
         vec2 off=texture2D(rugosidad,(floor(id)*41.+.5)/512.).gb;
         float punto=1.-smoothstep(.04,.21,length(fract(id)-.165-.65*off));
         base=mix(base,off.x>.49?vec3(1.,.87,.7):base*.12,punto*(.35+off.y*.4));
         n=normalize(n+(r.rbg-.46)*(.28*s)+.17*s*vec3(q.b-.45,.0,q.r-.45));
         brillo=.32;ex=54.;
       }
     }else if(piel>1.5){
       brillo=.85;ex=99.;
     }
   }
   vec3 sol=normalize(vec3(-.29,.84,.45)),luna=normalize(vec3(.81,.5,-.84));
   float dif=max(dot(n,sol)*.75+.27,.0);
   float rebote=pow(1.-clamp(dot(n,v),0.,1.),3.);
   vec3 luz=vec3(.205,.255,.342)+vec3(.93,.93,.88)*dif+vec3(.08,.21,.25)*max(dot(n,luna),.0);
   float brilloSol=pow(max(dot(n,normalize(sol+v)),0.),ex);
   float brilloLuna=pow(max(dot(n,normalize(luna+v)),0.),ex*.42);
   float agua=0.;
   if(detalle>.5){
      vec2 a=cam.xy*.128+.055*cam.z+vec2(.012*tiempo,-.006*tiempo);
      vec2 b=texture2D(rugosidad,a).rb;
      float co=texture2D(rugosidad,a*1.12+.21*b+tiempo*.004).b;
      agua=(1.-smoothstep(0.,.065,abs(co-.435)))*dif;
   }
   if(especie<.5&&piel<.5){
     float dorsal=smoothstep(-.22,.15,n.y);
     luz+=vec3(.14,.17,.17)*(1.-dorsal);
     luz+=vec3(.24,.28,.28)*smoothstep(.6,1.,n.y);
     luz*=1.-.18*exp(-pow(abs(n.y+.08)*8.,2.));
   }
   vec3 c=base*luz*(1.+agua*.28)+brillo*(brilloSol*vec3(.85,1.,1.)+brilloLuna*vec3(.35,.86,1.));
   c+=vec3(.31,.73,.87)*rebote*(.16+.73*max(n.y,0.))*(.72+agua);
   if(piel>2.5)c=base;
   if(detalle<.5)c+=base*.28;
   #else
   float dif=max(dot(n,vec3(-.29,.84,.45)),0.);
   vec3 c=base*(.69+.56*dif)+vec3(.19,.26,.31)*max(n.y-.4,0.);
   #endif
   gl_FragColor=vec4(c,1.);
 }`;
  function crear(tipo, detalle = false, cerca = false) {
    const id = tipos.indexOf(tipo),
      clave = tipo + (cerca?'cerca':'') + detalle;
    if (coleccion.has(clave)) return coleccion.get(clave).clone();
    const vertices = [],
      indices = [],
      colores = [],
      capas = [],
      tinta = new THREE.Color(tintas[id]);
    const tono = (k = 1) => tinta.clone().multiplyScalar(k);
    const mezcla = (x, y, v) => x.clone().lerp(y, cl(v, 0, 1));
    const blanco = new THREE.Color('#ffedd5');
    function poner(p, c, e) {
      vertices.push(p.x, p.y, p.z);
      colores.push(c.r, c.g, c.b);
      capas.push(e);
    }
    function anillos(n, m, fn, reves = false, capa = 0) {
      const inicio = vertices.length / 3;
      for (let i = 0; i <= n; i++)
        for (let j = 0; j < m; j++) {
          const [p, c] = fn(i / n, (tau * j) / m, i, j);
          poner(p, c, capa);
          if (i === n) continue;
          const a = inicio + i * m + j,
            b = inicio + i * m + ((j + 1) % m);
          if (!reves) indices.push(a, b, a + m, b, b + m, a + m);
          else indices.push(a, a + m, b, b, a + m, b + m);
        }
    }
    function perfil(est, t) {
      const f = t * (est.length - 1),
        i = min(est.length - 2, Math.floor(f)),
        u = f - i;
      return est[i].map((b, k) => {
        const a = est[max(i - 1, 0)][k],
          c = est[i + 1][k],
          d = est[min(i + 2, est.length - 1)][k];
        return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
      });
    }
    // Una sección elíptica pasa por cada una de las estaciones del perfil.
    function forma(est, fn, reves = false, seg = 48, m = 40, capa = 0) {
      const n = detalle ? seg : cerca ? Math.max(17,Math.round(seg*.56)) : max(7, Math.floor(seg * (id === 6 ? 0.135 : 0.31)));
      const secciones = Array.from({ length: n + 1 }, (_, i) => perfil(est, i / n));
      anillos(
        n,
        detalle ? m : cerca ? 26 : id === 6 ? 8 : 12,
        (t, a, i) => fn(secciones[i], cos(a), sin(a), t, a),
        reves,
        capa,
      );
    }
    function esfera(centro, rx, ry, rz, col, capa = 1, m = 24) {
      anillos(
        detalle ? max(5, m / 2) : cerca?8:5,
        detalle ? m : cerca?16:8,
        (t, a) => {
          const b = (t - 0.5) * (Math.PI - 0.0001);
          return [centro.clone().add(V(rx * cos(b) * cos(a), ry * cos(b) * sin(a), rz * sin(b))), col];
        },
        false,
        capa,
      );
    }
    function tubo(trazo, rad, color, ref = V(0, 0, 1), n = 30, m = 14, capa = 0, ventosas = null) {
      const cur = new THREE.CatmullRomCurve3(trazo.map((p) => V(...p)));
      n = detalle ? n : cerca ? Math.ceil(n*.64) : Math.ceil(n * (id === 6 ? 0.192 : 0.38));
      m = detalle ? m : cerca?12:id === 6 ? 4 : 6;
      const puntos = cur.getSpacedPoints(n);
      const bordes = puntos.map((p, i) => {
        const z = puntos[min(n, i + 1)]
          .clone()
          .sub(puntos[max(i - 1, 0)])
          .normalize();
        let x = ref.clone().projectOnPlane(z).normalize();
        const y = z.clone().cross(x).normalize();
        ref = x;
        const t = i / n,
          r = rad(t);
        if (ventosas && (detalle || cerca)) ventosas(t, i, p, x, y, z, r);
        return [p, x, y, r];
      });
      anillos(
        n,
        m,
        (t, a, i) => {
          const [p, x, y, r] = bordes[i];
          return [
            p
              .clone()
              .addScaledVector(x, r * cos(a))
              .addScaledVector(y, r * sin(a)),
            color(t, cos(a), sin(a)),
          ];
        },
        false,
        capa,
      );
    }
    function ventosa(p, eje, lat, alto, r) {
      const base = p.clone().addScaledVector(eje, r * 1.48);
      const secciones = [
        [-0.56, 0.67, 0.66],
        [-0.08, 0.93, 0.82],
        [0.14, 1, 1],
        [0.33, 0.87, 1.15],
        [0.34, 0.62, 1.05],
        [0.16, 0.5, 0.56],
        [0.07, 0.22, 0.26],
        [0.045, 0.001, 0.2],
      ];
      const c = mezcla(blanco, tinta, 0.27);
      anillos(
        secciones.length - 1,
        12,
        (t, a, i) => {
          const [d, k, l] = secciones[i];
          return [
            base
              .clone()
              .addScaledVector(eje, d * r)
              .addScaledVector(lat, k * r * cos(a))
              .addScaledVector(alto, k * r * sin(a)),
            c.clone().multiplyScalar(l),
          ];
        },
        false,
        1,
      );
    }
    function ojo(centro, dir, r, pulpo = false) {
      const eje = dir.normalize(),
        lat = V(0, 1, 0).cross(eje).normalize(),
        alto = eje.clone().cross(lat);
      const mar = roca.clone().multiplyScalar(0.38);
      const iris = new THREE.Color(id === 0 ? '#63462d' : id === 1 ? '#dac188' : '#ffbe50');
      const borde = [
        [-0.57, 0.89, 0.65],
        [-0.1, 1.05, 0.74],
        [0.17, 1, 0.97],
        [0.34, 0.9, 0.86],
        [0.39, 0.84, 0.32],
        [0.29, 0.77, 0.22],
      ];
      anillos(borde.length - 1, detalle ? 56 : cerca?24:id === 6 ? 6 : 13, (t, a, i) => {
        const [d, v, k] = borde[i];
        return [
          centro
            .clone()
            .addScaledVector(eje, r * d)
            .addScaledVector(lat, r * v * cos(a))
            .addScaledVector(alto, r * v * sin(a) * (id === 0 ? 0.71 : 0.93)),
          tono(k),
        ];
      });
      anillos(
        detalle ? 24 : cerca?14:id === 6 ? 4 : 8,
        detalle ? 96 : cerca?38:id === 6 ? 6 : 16,
        (t, a, i, j) => {
          const u = 1 - t,
            z = 0.3 + 0.42 * sqrt(1 - u * u);
          let irisColor = iris
            .clone()
            .multiplyScalar((0.77 + sin(87 * j) * 0.19 + 0.13 * cos(j * 38)) * min(1, 8 * t));
          const pupila = pulpo ? sqrt((cos(a) * u) ** 2 + (sin(a) * u * 3.7) ** 2) : u;
          if (pupila < (id === 0 ? 0.66 : 0.705)) irisColor = mar;
          return [
            centro
              .clone()
              .addScaledVector(eje, r * z)
              .addScaledVector(lat, 0.835 * r * u * cos(a))
              .addScaledVector(alto, 0.835 * r * u * sin(a) * (id === 0 ? 0.72 : 0.94)),
            irisColor,
          ];
        },
        false,
        2,
      );
      if (detalle||cerca)
        for (const [x, y, k] of [
          [-0.21, 0.26, 0.096],
          [-0.04, 0.32, 0.047],
        ]) {
          esfera(
            centro
              .clone()
              .addScaledVector(eje, 0.699 * r)
              .addScaledVector(lat, x * r)
              .addScaledVector(alto, y * r),
            k * r,
            k * r,
            k * r,
            new THREE.Color('#ebffff'),
            3,
            10,
          );
        }
    }

    if (id === 0) {
      // Tursión. Pedúnculo, tronco, melón y rostro continuo.
      const cuerpo = [
        [-5.6, 0.02, 0.018, -0.13],
        [-5.18, 0.39, 0.14, -0.13],
        [-4.6, 0.27, 0.29, -0.1],
        [-4, 0.27, 0.4, -0.075],
        [-3.32, 0.41, 0.6, 0.0],
        [-2.5, 0.6, 0.82, 0.09],
        [-1.5, 0.84, 1.035, 0.16],
        [-0.45, 1.065, 1.19, 0.19],
        [0.65, 1.18, 1.28, 0.18],
        [1.45, 1.18, 1.27, 0.16],
        [2.2, 1.09, 1.18, 0.145],
        [2.98, 0.992, 1.075, 0.135],
        [3.5, 0.92, 1.005, 0.13],
        [3.88, 0.82, 0.91, 0.09],
        [4.16, 0.679, 0.765, 0.025],
        [4.37, 0.544, 0.548, -0.095],
        [4.48, 0.443, 0.347, -0.231],
        [4.66, 0.378, 0.27, -0.26],
        [5.02, 0.318, 0.231, -0.248],
        [5.36, 0.262, 0.201, -0.225],
        [5.58, 0.18, 0.156, -0.205],
        [5.69, 0.09, 0.101, -0.201],
        [5.72, 0.004, 0.004, -0.2],
      ];
      const lomo = new THREE.Color('#244457'),
        costado = new THREE.Color('#96b6c0'),
        vientre = new THREE.Color('#e8e9df');
      forma(
        cuerpo,
        ([z, w, h, o], ca, sa, t) => {
          const y = o + h * sa;
          const linea = -0.12 + 0.23 * cos(1.05 * z) - 0.16 * sin(1.54 * z);
          let c = mezcla(lomo, costado, 0.8 - sa * 1.13 + 0.06 * sin(3 * z));
          c = mezcla(c, vientre, (-sa - 0.35 + linea * 0.56) * 4.2);
          if (z > 4.34) c = mezcla(c, vientre, (-0.13 - y) * 4);
          const antifaz = Math.exp(
            -pow((y + 0.012 - 0.045 * (z - 3.4)) / 0.134, 2) - pow((z - 3.1) / 0.96, 2),
          );
          c.multiplyScalar(1 - 0.53 * antifaz);
          return [V(w * ca, y, z), c];
        },
        false,
        114,
        64,
      );
      const aleta = (est, transform, s, dorsal = false) =>
        forma(
          est,
          ([x, w, h, centro, off], ca, sa, t) => {
            const color = mezcla(lomo, costado, 0.3 - 0.18 * sa + 0.17 * ca + 0.12 * t);
            return [transform(x, centro + ca * w, off + sa * h), color];
          },
          !dorsal && s > 0,
          36,
          20,
        );
      aleta(
        [
          [1.23, 1.23, 0.16, -0.31, 0],
          [1.4, 0.93, 0.149, -0.37, 0],
          [1.59, 0.626, 0.115, -0.4, 0],
          [1.96, 0.455, 0.081, -0.53, 0],
          [2.27, 0.325, 0.052, -0.77, 0],
          [2.46, 0.157, 0.03, -1.04, 0],
          [2.5, 0.004, 0.002, -1.24, 0],
        ],
        (y, z, x) => V(x, y, z),
        1,
        true,
      );
      for (const s of [-1, 1]) {
        aleta(
          [
            [0.91, 0.66, 0.131, 1.57, -0.43],
            [1.18, 0.577, 0.125, 1.48, -0.59],
            [1.51, 0.49, 0.103, 1.29, -0.845],
            [1.89, 0.41, 0.086, 0.985, -1.11],
            [2.18, 0.29, 0.066, 0.665, -1.24],
            [2.38, 0.14, 0.04, 0.33, -1.29],
            [2.43, 0.008, 0.004, 0.16, -1.28],
          ],
          (x, z, y) => V(x * s, y, z),
          s,
        );
        aleta(
          [
            [0, 0.48, 0.17, -5.11, -0.13],
            [0.23, 0.655, 0.159, -5.186, -0.125],
            [0.63, 0.592, 0.123, -5.312, -0.105],
            [1.25, 0.46, 0.096, -5.52, -0.07],
            [1.8, 0.319, 0.069, -5.87, 0.022],
            [2.166, 0.157, 0.036, -6.195, 0.17],
            [2.266, 0.005, 0.002, -6.37, 0.27],
          ],
          (x, z, y) => V(x * s, y, z),
          s,
        );
        ojo(V(s * 0.929, 0.009, 3.38), V(s, 0.04, 0.245), 0.139);
      }
      if (detalle) {
        const labio = [
          [0.79, -0.112, 3.9],
          [0.714, -0.162, 4.07],
          [0.633, -0.197, 4.22],
          [0.524, -0.23, 4.39],
          [0.403, -0.256, 4.59],
          [0.33, -0.25, 4.96],
          [0.267, -0.211, 5.37],
          [0.185, -0.175, 5.57],
          [0.094, -0.162, 5.684],
          [0, -0.16, 5.72],
        ];
        tubo(
          [
            ...labio,
            ...labio
              .slice(0, -1)
              .reverse()
              .map(([x, y, z]) => [-x, y, z]),
          ],
          (t) => 0.009 + 0.013 * sin(Math.PI * t) ** 0.32,
          () => roca,
          V(0, 1, 0),
          64,
          9,
          1,
        );
        tubo(
          [
            [-0.153, 1.273, 2.45],
            [-0.1, 1.289, 2.475],
            [0, 1.29, 2.49],
            [0.1, 1.289, 2.475],
            [0.153, 1.273, 2.45],
          ],
          (t) => 0.005 + 0.023 * sin(Math.PI * t),
          () => roca,
          V(0, 1, 0),
          16,
          7,
          1,
        );
      }
    } else if (id === 1) {
      // Manto, collar, aletas laterales en rombo y embudo ventral.
      forma(
        [
          [-1.038, 1.352, 1.28, 0],
          [-0.986, 1.59, 1.454, 0],
          [-0.83, 1.64, 1.5, 0],
          [-0.694, 1.578, 1.433, 0],
          [-0.35, 1.615, 1.468, 0],
          [0.35, 1.68, 1.51, 0],
          [1.48, 1.644, 1.46, 0.04],
          [2.5, 1.52, 1.333, 0.094],
          [3.6, 1.27, 1.098, 0.126],
          [4.82, 0.945, 0.77, 0.15],
          [5.86, 0.637, 0.48, 0.172],
          [6.9, 0.31, 0.26, 0.169],
          [7.68, 0.003, 0.003, 0.19],
        ],
        ([z, w, h, y], ca, sa, t, a) => {
          let c = mezcla(tono(0.81), blanco, 0.49 - 0.54 * sa + 0.15 * cos(a * 16 + 0.22 * z));
          c.multiplyScalar(0.9 + 0.11 * cos(46 * a + z * 0.5) * sin(t * Math.PI));
          return [V(w * ca, y + h * sa, z), c];
        },
        false,
        72,
        112,
      );
      forma(
        [
          [-3.18, 0.78, 0.72, 0],
          [-2.86, 1.067, 0.96, 0],
          [-2.31, 1.354, 1.193, 0.04],
          [-1.78, 1.425, 1.24, 0.02],
          [-1.21, 1.19, 1.08, 0],
          [-0.8, 1.12, 1.11, 0.05],
          [-0.33, 0.12, 0.12, 0],
        ],
        ([z, w, h, o], ca, sa) => [V(w * ca, o + h * sa, z), mezcla(tono(0.78), blanco, 0.41 - 0.43 * sa)],
        false,
        44,
        40,
      );
      for (const s of [-1, 1]) {
        forma(
          [
            [0.05, 1.51, 0.095, 6.09],
            [0.67, 2.04, 0.116, 5.24],
            [1.37, 2.2, 0.101, 4.327],
            [2.25, 1.78, 0.082, 3.914],
            [3.14, 1.2, 0.057, 3.554],
            [3.68, 0.68, 0.039, 3.333],
            [3.884, 0.29, 0.023, 3.364],
            [3.916, 0.001, 0.001, 3.5],
          ],
          ([x, w, h, z], ca, sa, t) => {
            const v = z + w * ca;
            return [
              V(s * x, 0.1 + 0.23 * t * sin(v * 1.79) + h * sa, v),
              mezcla(tono(0.96), blanco, 0.33 - 0.23 * t + 0.11 * cos(6 * v)),
            ];
          },
          s > 0,
          52,
          36,
        );
        ojo(V(s * 1.226, 0.067, -2.022), V(s, 0.08, -0.295), 0.712);
      }
      tubo(
        [
          [0, -0.86, -0.04],
          [0, -1.25, -1.14],
          [0, -1.3, -1.78],
        ],
        (t) => 0.44 - 0.23 * t,
        () => mezcla(tinta, blanco, 0.68),
        V(1, 0, 0),
      );
      for (let k = 0; k < 10; k++) {
        const largo = k > 7,
          ang = (k * tau) / 8 + 0.27,
          s = k === 8 ? 1 : -1;
        const trazo = largo
          ? [
              [s * 0.59, -0.56, -2.61],
              [s * 1.27, -1.31, -4.12],
              [s * 1.28, -2.01, -6.21],
              [s * 0.65, -2.537, -8.09],
              [s * 0.86, -2.22, -10.14],
              [s * 1.65, -1.66, -11.76],
              [s * 1.93, -1.77, -12.43],
            ]
          : Array.from({ length: 10 }, (_, i) => {
              const u = i / 9,
                r = 0.73 + 1.42 * u + 0.43 * sin(u * 6 + k * 1.86) * u,
                a = ang + 0.373 * sin(k + 4 * u) * u;
              return [
                cos(a) * r,
                sin(a) * r + 0.26 * sin(k * 4 + u * 7) * u,
                -2.56 - u * (4.57 + 0.84 * sin(k * 2.47)) + 0.71 * pow(u, 7),
              ];
            });
        tubo(
          trazo,
          (t) =>
            largo
              ? 0.18 - 0.112 * t + 0.215 * Math.exp(-pow((t - 0.887) * 12, 2)) - 0.09 * pow(t, 24)
              : 0.419 * pow(1.001 - t, 0.84),
          (t, c) => mezcla(tono(0.95), blanco, 0.25 + 0.37 * c),
          largo ? V(-s, 0, 0) : V(-cos(ang), -sin(ang), 0),
          48,
          14,
          0,
          (t, i, p, x, y, z, r) => {
            if (largo ? t > 0.79 : t > 0.18 && t < 0.87 && i % 2 === 0)
              for (const a of [-0.48, 0.48]) {
                const e = x.clone().multiplyScalar(cos(a)).addScaledVector(y, sin(a));
                ventosa(p.clone().addScaledVector(e, r * 0.57), e, z.clone().cross(e), z, r * 0.36);
              }
          },
        );
      }
    } else {
      // Manto piriforme inclinado hacia atrás, corona de brazos y membranas.
      const manto = [
        [-0.95, 0.044, 0.052, 0],
        [-0.72, 1.56, 1.39, -0.22],
        [0.02, 1.98, 2.31, -0.69],
        [1.33, 2.38, 2.72, -1.08],
        [2.63, 2.674, 2.957, -1.512],
        [3.86, 2.512, 2.802, -1.77],
        [4.94, 1.948, 2.24, -1.85],
        [5.51, 1.25, 1.47, -1.81],
        [5.79, 0.633, 0.75, -1.737],
        [5.9, 0.026, 0.028, -1.681],
      ];
      forma(
        manto,
        ([y, w, h, c], ca, sa, t, a) => {
          const r = 1 + 0.013 * sin(14 * a + 7 * t) * sin(18 * t) + 0.008 * sin(33 * a - 22 * t);
          return [
            V(w * ca * r, y * (1 + 0.053 * (id - 4)), c - h * sa * r),
            tono(0.89 + 0.1 * ca + 0.07 * sin(a * 7 + t * 6)),
          ];
        },
        false,
        76,
        84,
      );
      forma(
        [
          [-2.15, 0.03, 0.04, 0],
          [-1.83, 1.99, 1.85, 0.47],
          [-1.04, 2.495, 2.04, 0.42],
          [-0.39, 2.26, 1.81, 0.55],
          [0.22, 2.195, 1.78, 0.56],
          [0.91, 1.95, 1.578, 0.42],
          [1.4, 1.538, 1.23, 0.226],
          [1.74, 0.031, 0.04, -0.3],
        ],
        ([y, w, h, c], ca, sa, t, a) => [V(w * ca, y, c - h * sa), tono(0.78 + 0.13 * sin(8 * a + t * 2))],
        false,
        52,
        62,
      );
      for (let s of [-1, 1]) {
        const centro = V(s * 1.73, 0.752, 1.547);
        esfera(centro.clone().add(V(-0.27 * s, 0.086, -0.375)), 0.968, 0.987, 0.93, tono(0.9), 0, 38);
        ojo(centro, V(s * 0.62, 0.08, 1), 0.702, true);
        tubo(
          [
            [s * 0.68, 0.76, 1.74],
            [s * 1.33, 1.424, 1.683],
            [s * 1.965, 1.44, 1.336],
            [s * 2.39, 0.91, 0.81],
            [s * 2.18, 0.138, 0.74],
          ],
          (t) => 0.065 + 0.18 * sin(t * Math.PI),
          (t) => tono(1.07),
          V(0, 0, 1),
          25,
          12,
        );
      }
      if (detalle) {
        tubo(
          [
            [-1.7, -0.52, 1.05],
            [-2.43, -0.655, 1.32],
            [-2.76, -0.588, 1.686],
          ],
          (t) => 0.52 - 0.242 * t,
          () => tono(0.91),
        );
        esfera(V(-2.759, -0.58, 1.697), 0.179, 0.179, 0.155, tono(0.21));
        // Papilas del manto, afiladas hacia la cima.
        for (let k = 0; k < 340; k++) {
          const f = 0.28 + 0.697 * hash('pt' + k * 73),
            [y, w, h, b] = perfil(manto, f),
            ang = tau * hash('z' + k * 1591);
          const r = 0.026 + 0.094 * pow(hash('x' + k * 41), 4);
          esfera(
            V(w * cos(ang), y * (1 + 0.053 * (id - 4)), b - h * sin(ang)),
            r,
            r * 1.04,
            r,
            tono(0.695 + 0.656 * hash('k' + k * 111)),
            0,
            8,
          );
        }
      }
      // Cada curva se expresa como radio, cota y desplazamiento tangencial.
      const rutas = [
        [
          [2.44, -1.5, 0.12],
          [3.36, -2.6, 0.58],
          [4.62, -3.18, 1.39],
          [6.15, -2.734, 1.78],
          [6.66, -1.72, 1.17],
          [6.29, -1.16, 0.503],
          [5.92, -1.61, 0.34],
        ],
        [
          [2.55, -1.85, -0.18],
          [3.17, -3.49, -0.63],
          [4.26, -5.08, -0.853],
          [5.62, -5.52, -1.47],
          [6.61, -5.13, -1.6],
          [6.43, -4.39, -1.62],
          [5.86, -4.39, -1.6],
        ],
        [
          [2.42, -1.55, 0],
          [3.84, -1.79, 0.41],
          [5.63, -1.246, 1.158],
          [7.01, 0.52, 1.581],
          [7.17, 1.76, 0.8],
          [6.52, 2.11, 0.051],
          [6.11, 1.526, 0.097],
          [6.536, 1.269, 0.32],
        ],
        [
          [2.36, -1.65, 0.2],
          [3.95, -2.642, -0.085],
          [5.39, -2.547, -0.09],
          [6.58, -1.567, -0.12],
          [7.4, -1.05, -0.05],
          [8.04, -1.66, 0.029],
          [7.643, -2.14, 0.07],
        ],
        [
          [2.45, -1.75, 0],
          [3.066, -3.18, 0.26],
          [4.63, -4.3, 0.95],
          [6.442, -4.28, 1.29],
          [7.084, -3.259, 1.213],
          [6.5, -2.856, 1.34],
          [6.2, -3.24, 1.49],
        ],
        [
          [2.47, -1.71, 0.03],
          [3.663, -2.11, 0.54],
          [5.18, -2.44, 0.23],
          [6.61, -2.055, -0.08],
          [7.86, -2.17, -0.317],
          [8.493, -3.04, -0.44],
          [8.047, -3.768, -0.524],
          [7.511, -3.436, -0.427],
        ],
        [
          [2.42, -1.426, 0.01],
          [3.6, -0.91, 0.26],
          [4.994, 0.18, 0.948],
          [6.371, 0.317, 1.34],
          [7.09, -0.899, 1.843],
          [6.693, -1.718, 2.16],
          [6.154, -1.487, 2.24],
        ],
        [
          [2.45, -1.75, -0.22],
          [3.73, -2.591, -0.724],
          [4.789, -2.808, -1.387],
          [5.844, -2.328, -1.6],
          [6.72, -2.531, -1.706],
          [7.146, -3.256, -1.453],
          [6.63, -3.887, -1.513],
          [6.147, -3.529, -1.448],
        ],
      ];
      for (let k = 0; k < 8; k++) {
        const a = ((k + 0.5) * tau) / 8,
          ca = cos(a),
          sa = sin(a);
        let path = [[0.756, -0.65, 0.02], [1.52, -0.949, 0.022], ...rutas[(k + 2 + 2 * (id - 2)) % 8]];
        const trazo = path.map(([r, y, b], j) => [
          sa * r + ca * b,
          y + 0.43 * sin(id + k * 2) * min(j * 0.47, 1),
          ca * r - sa * b,
        ]);
        const plano = V(ca * -0.34, -0.76, 0.92);
        tubo(
          trazo,
          (t) => 1.069 * pow(1.002 - t, 1.13) * (1 - 0.16 * sin(t * Math.PI)),
          (t, c, s) => mezcla(tono(0.86 + 0.13 * s), blanco, cl((c - 0.326) * 0.82, 0, 0.61)),
          plano,
          66,
          22,
          0,
          (t, i, p, x, y, z, r) => {
            if (t > 0.233 && t < 0.954 && i % max(1, Math.ceil(4.55 * (1 - t))) === 0) {
              for (let j of [-1, 1]) {
                const phi = j * 0.477 + 0.135 * sin(t * 11 + k),
                  e = x.clone().multiplyScalar(cos(phi)).addScaledVector(y, sin(phi));
                ventosa(p.clone().addScaledVector(e, r * 0.535), e, z.clone().cross(e), z, 0.4 * r);
              }
            }
          },
        );
      }
      anillos(detalle ? 18 : cerca?10:4, detalle ? 120 : cerca?56:16, (t, a) => {
        const r = (0.33 + 2.64 * t) * (1 + 0.12 * t * cos(8 * a - Math.PI)),
          y = -2.12 + 0.827 * sin(t * 1.92) + 0.27 * t * cos(8 * a);
        return [V(sin(a) * r, y, cos(a) * r), mezcla(tono(0.81), blanco, 0.49 - 0.42 * t)];
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute('tono', new THREE.Float32BufferAttribute(colores, 3));
    geo.setAttribute('acabado', new THREE.Float32BufferAttribute(capas, 1));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    geo.boundingSphere.radius += 1;
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        tiempo: { value: 0 },
        especie: { value: id },
        detalle: { value: detalle||cerca ? 1 : 0 },
        rugosidad: { value: detalle||cerca ? (moteado ||= muestra()) : null },
      },
      defines: detalle||cerca ? { PRIMER_PLANO: 1 } : {},
      vertexShader: vert,
      fragmentShader: frag,
      side: THREE.DoubleSide,
    });
    const animal = new THREE.Mesh(geo, mat);
    animal.name = tipo;
    coleccion.set(clave, animal);
    return animal.clone();
  }
  function nadar(t) {
    for (const [k, modelo] of coleccion) if (k.endsWith('false')) modelo.material.uniforms.tiempo.value = t;
  }
  return { crear, nadar, tipos, tintas };
})();
