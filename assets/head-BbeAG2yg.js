import{C as e,H as t,L as n,R as r,S as i,a,d as o,f as s,g as c,i as l,j as u,m as d,u as f,w as p,y as m}from"./three-DWVm4f4n.js";import{t as h}from"./palette-D_KySBiw.js";import{i as g,s as _}from"./ease-DeQYeYsc.js";import{n as v,r as y,t as b}from"./shared-XHG3OZIP.js";var x=[`sleep`,`surprise`,`angry`,`happy`,`breath`],S=e=>({eye:.9,arc:0,slant:0,pupil:1,round:0,white:0,browY:0,browTilt:0,jaw:0,smile:0,pitch:0,roll:0,mane:.3,whisk:0,nostril:.3,puff:0,rate:.5,shake:0,ear:0,earOut:0,earLen:1,...e}),C=.22,w={sleep:S({eye:0,arc:-1,browY:-.04,browTilt:-.4,smile:.3,pitch:-.3,roll:.08,mane:0,whisk:-.9,nostril:.2,rate:.32,ear:-.25,earOut:0}),surprise:S({eye:1.3,slant:-.12,pupil:.5,round:1,white:1,browY:.26,browTilt:-.32,jaw:.5,pitch:.24,mane:1,whisk:1,nostril:.7,rate:0,ear:.6,earOut:.2}),angry:S({eye:.62,slant:.5,pupil:.45,browY:-.1,browTilt:.6,jaw:.62,smile:-1,pitch:-.14,mane:1,whisk:.35,nostril:1,rate:1.1,shake:1,ear:-.7,earOut:.3,earLen:.62}),happy:S({eye:0,arc:1,browY:.3,browTilt:-.2,jaw:0,smile:1,pitch:.06,roll:-.2,mane:.55,whisk:1.1,nostril:.35,rate:.9,ear:.25,earOut:.3,earLen:.85}),breath:S({eye:.88,slant:.08,pupil:.85,smile:.2,mane:.35,whisk:.1,nostril:.4,puff:1,rate:.6,ear:0,earOut:.08})},ee=e=>!!e&&x.includes(e),te=Object.keys(w.sleep);function T(e,t){for(let n of te)e[n]=t[n];return e}function ne(e,t,n,r){for(let i of te)e[i]=t[i]+(n[i]-t[i])*r;return e}var re=e=>{let t=Math.sin(e*91.3+17.1)*43758.5453;return t-Math.floor(t)},E={phase:0,b:0,cycle:0};function D(e,t){let n=e*Math.max(.05,t)+.72,r=Math.floor(n),i=n-r;return E.phase=i,E.b=i<.6?Math.sin(i/.6*Math.PI*.5):Math.cos((i-.6)/.4*Math.PI*.5),E.cycle=r,E}function O(e,t,n,r,i){T(e,t);let a=D(n,t.rate);if(e.nostril=Math.min(1,t.nostril+.5*a.b*Math.min(1,t.rate*2)),(i===`breath`||i===`sleep`)&&(e.jaw=t.jaw+.08*(1-a.b)*(i===`breath`?1:.3),e.pitch=t.pitch+.07*a.b),i===`surprise`&&r<.5){let n=g(Math.min(1,r/.25),3);e.pitch=t.pitch*n,e.eye=t.eye+.18*(1-Math.min(1,r/.3))}if(i===`happy`&&(e.pitch=t.pitch+.08*Math.sin(n*Math.PI*2*1.4)),t.shake>0){let r=Math.floor(n*12+1e-6);e.roll=t.roll+(re(r)-.5)*.06*t.shake,e.pitch+=(re(r+77)-.5)*.05*t.shake,e.jaw=t.jaw+.12*a.b}return e.eye>.3&&i!==`surprise`&&(n+.9)%2.6<2/12-1e-6&&(e.eye=0,e.arc=-1),e}function ie(e,t,n,r){let i=0;for(;i+1<n.length&&n[i+1].at<=r+1e-6;)i++;let a=n[i],o=Math.max(0,r-a.at);O(e,w[a.e],r,o,a.e);let s=a.dur??.25;if(i>0&&o<s-1e-6){let a=n[i-1];O(t,w[a.e],r,r-a.at,a.e);let c=o/s,l=t.jaw+(e.jaw-t.jaw)*g(c,2.5),u=t.eye+(e.eye-t.eye)*g(c,1.5);ne(e,t,e,_(c)),e.jaw=Math.max(0,l),e.eye=Math.max(0,u)}return a.e}var k=()=>({pos:[],idx:[]});function A(e,t){let n=Math.cos(t),r=Math.sin(t),i=2/(e.p??2);return[Math.sign(n)*Math.abs(n)**+i*e.w,Math.sign(r)*Math.abs(r)**+i*(r>=0?e.top:e.bot)+(e.yc??0)]}function j(e,n,r,i,a=[0,1,0]){let o=e.pos.length/3,s=n.length,c=new t(...a),l=new t,u=new t,d=new t;for(let a=0;a<s;a++){let o=new t(...n[Math.max(0,a-1)]),f=new t(...n[Math.min(s-1,a+1)]);l.subVectors(f,o).normalize(),u.crossVectors(c,l),u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize(),d.crossVectors(l,u).normalize();let p=n[a];for(let t=0;t<i;t++){let n=t/i*Math.PI*2-Math.PI/2,[o,s]=A(r[a],n);e.pos.push(p[0]+u.x*o+d.x*s,p[1]+u.y*o+d.y*s,p[2]+u.z*o+d.z*s)}}for(let t=0;t<s-1;t++)for(let n=0;n<i;n++){let r=o+t*i+n,a=o+t*i+(n+1)%i;e.idx.push(r,a,r+i,a,a+i,r+i)}let f=r[0],p=r[s-1],m=e.pos.length/3,h=n[0],g=n[s-1],_=new t(...n[1]).sub(new t(...h)).normalize(),v=new t(...g).sub(new t(...n[s-2])).normalize(),y=f.yc??0,b=p.yc??0;u.crossVectors(c,_).normalize(),d.crossVectors(_,u).normalize(),e.pos.push(h[0]+d.x*y-_.x*0,h[1]+d.y*y,h[2]+d.z*y),u.crossVectors(c,v).normalize(),d.crossVectors(v,u).normalize(),e.pos.push(g[0]+d.x*b,g[1]+d.y*b,g[2]+d.z*b);for(let t=0;t<i;t++){let n=o+t,r=o+(t+1)%i;e.idx.push(m,r,n);let a=o+(s-1)*i+t,c=o+(s-1)*i+(t+1)%i;e.idx.push(m+1,a,c)}}function ae(e,t=0){let n=t,r=e.pos.length/3-n,i=e.pos.length/3;for(let t=0;t<r;t++){let r=(n+t)*3;e.pos.push(-e.pos[r],e.pos[r+1],e.pos[r+2])}let a=e.idx.length;for(let t=0;t<a;t+=3)e.idx[t]<n||e.idx.push(e.idx[t]-n+i,e.idx[t+2]-n+i,e.idx[t+1]-n+i)}function oe(e,n,r){let i=new t;for(let t=n;t<e.pos.length/3;t++)i.set(e.pos[t*3],e.pos[t*3+1],e.pos[t*3+2]).applyMatrix4(r),e.pos[t*3]=i.x,e.pos[t*3+1]=i.y,e.pos[t*3+2]=i.z}function M(e){let t=new a;return t.setAttribute(`position`,new s(e.pos,3)),t.setIndex(e.idx),t.computeVertexNormals(),t.setAttribute(`smoothNormal`,t.getAttribute(`normal`)),t.computeBoundingSphere(),t}function N(e,t,n){let r=0;for(;r<e.length-2&&e[r+1]<n;)r++;let i=Math.min(1,Math.max(0,(n-e[r])/(e[r+1]-e[r]))),a=t[r],o=t[r+1],s=(e,t)=>e+(t-e)*i;return{w:s(a.w,o.w),top:s(a.top,o.top),bot:s(a.bot,o.bot),yc:s(a.yc??0,o.yc??0),p:s(a.p??2,o.p??2)}}function P(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}var F={uNightAll:{value:0},uNightBelow:{value:1}},se=`
uniform float uNightAll, uNightBelow;
float nightAt(float y) {
  return max(uNightAll, uNightBelow * (1.0 - smoothstep(-0.32, -0.02, y)));
}
`,ce=`
float smearCut(vec2 brush, float smear, float bodyLen, float around) {
  if (smear <= 0.0) return 0.0;
  float sAl = brush.x / max(bodyLen, 1e-3);
  float lane = floor(brush.y * around * 11.0);
  float r = hash12(vec2(lane, 7.31));
  // чем сильнее смаз, тем раньше рвётся: при stretch 1.8 дорожки кончаются на 18–90% длины
  float k = clamp((smear - 1.0) / 0.8, 0.0, 1.0);
  float end = mix(1.02, mix(0.18, 0.9, r * r), k);
  // кончики дорожек рваные: шум по ходу
  end += (hash12(vec2(lane, floor(sAl * 40.0))) - 0.5) * 0.03;
  return step(end, sAl);
}
`,le=`
float starSd(vec2 p, float r) {
  vec2 a = abs(p);
  float sq = max(a.x, a.y) - r;
  float dm = (a.x + a.y) * 0.70710678 - r;
  return min(sq, dm);
}
/** Решётка звёзд: 1 на линии узора. uv в клетках, линия ~w пикселей. */
float starLattice(vec2 uv, float w) {
  vec2 c = fract(uv) - 0.5;
  // звезда в центре клетки и малый крест в углах: решётка как на изразце
  float d = abs(starSd(c, 0.3));
  vec2 k = fract(uv + 0.5) - 0.5;
  d = min(d, abs(starSd(k, 0.12)));
  float fw = max(fwidth(uv.x), fwidth(uv.y));
  return 1.0 - smoothstep(w * fw * 0.5, w * fw * 0.5 + fw, d);
}
/**
 * Виден ли узор: 0 или 1, без переходной зоны. Решётка либо целая и чистая, либо её нет.
 * Раньше узор гас плавно по размеру клетки в каждой точке: в зоне перехода полупрозрачные и
 * слипшиеся линии давали «коровьи пятна» (у глаза на 1.43, у long на ночи на 3.35).
 * Решение «есть узор или нет» принимает тело целиком на кадр (uStarOn, body.ts: средняя клетка
 * крупнее ~120 px кадра высотой 1920 и 28 px буфера). Здесь только страховка: там, где клетка
 * мельче 16 px (дальний хвост на том же кадре), узор обрывается резко, а не тает пятнами.
 */
float starVis(vec2 uv, float on) {
  float fw = max(fwidth(uv.x), fwidth(uv.y));
  return on * step(fw, 0.06);
}
/**
 * Дальний план: свет штрихом бумаги вдоль спины, по линии равной освещённости (ndl = th).
 * Тело читается трубой, а не лентой, и не рассыпается пятнами. Ширина 0.5–1.3 px, рвётся
 * сухой кистью по ходу тела. Мелкое тело (уже ~25 px) без штриха: сплошная тушь.
 */
float starFar(float ndl, float th, float along, float boil) {
  float fe = max(fwidth(ndl), 1e-4);
  // толщина кисти гуляет по ходу: 0.5–1.3 px, мазок, а не рейсфедер
  float wv = 0.5 + 0.8 * vnoise(vec2(along * 5.0, 3.1 + boil * 0.11));
  float line = 1.0 - smoothstep(wv * fe, (wv + 0.8) * fe, abs(ndl - th));
  float brk = step(0.4, vnoise(vec2(along * 4.0 + boil * 0.07, th * 9.0)));
  // тонкое тело (уже ~25 px) без штриха: на нём штрих становился «полой трубкой»
  return line * brk * (1.0 - smoothstep(0.075, 0.1, fe));
}
/**
 * Штриховка сухой кистью: линии вдоль a = const (a поперёк штриха, b вдоль), рваные.
 * spacing в единицах a. Линии мельче ~4 пикселей пропадают: издалека тушь сплошная.
 */
float hatchLines(float a, float b, float spacing, float wpx) {
  float u = a / spacing;
  float fw = max(fwidth(u), 1e-4);
  float d = abs(fract(u) - 0.5);
  float line = 1.0 - smoothstep(wpx * fw * 0.5, wpx * fw * 0.5 + fw, d);
  float brk = step(0.58, vnoise(vec2(b / spacing * 0.35, floor(u) * 1.73)));
  float fade = 1.0 - smoothstep(0.17, 0.26, fw);
  return line * brk * fade;
}
`;function I(e={}){let t={};return e.inkAttr&&(t.INK_ATTR=``),e.star&&(t.STAR=``),e.hatch&&(t.HATCH=``),e.under&&(t.UNDER=``),e.scutes&&(t.SCUTES=``),e.hatchAlong&&(t.HATCH_ALONG=``),e.plate&&(t.PLATE=``),new n({defines:t,uniforms:{uLit:v(e.lit??h.nightHi),uNightLit:v(e.nightLit??e.lit??h.nightHi),uShade:v(e.shade??h.ink),uRim:v(e.rim??h.mosaic),uInk:v(h.ink),uRimStrength:{value:e.rimStrength??1},uStep:{value:e.step??.15},uInkGrain:{value:e.inkGrain??.4},uFlat:{value:0},uCell:{value:.1},uAround:{value:1},uHatch:{value:e.hatch??0},uSmear:{value:0},uBodyLen:{value:1},uStarOn:{value:1},uResolution:y.uResolution,uLine:v(h.paper),uLineNight:v(h.mosaic),uKeyDir:y.uKeyDir,uPoseTime:y.uPoseTime,uNightAll:F.uNightAll,uNightBelow:F.uNightBelow},vertexShader:`
      #ifdef INK_ATTR
        attribute float aInk;
        attribute vec2 aBrush;
      #endif
      #ifdef STAR
        attribute vec3 aAxis;
        varying vec3 vAxis;
      #endif
      uniform float uFlat;
      varying vec3 vNormalV;
      varying vec3 vPosV;
      varying vec3 vPosW;
      varying vec3 vPosO;
      varying float vInk;
      varying vec2 vBrush;
      void main() {
        vec4 p = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 w = modelMatrix * p;
        vec4 mv = viewMatrix * w;
        vPosV = mv.xyz;
        vPosW = w.xyz;
        vPosO = position;
        vNormalV = normalize(normalMatrix * n);
        #ifdef INK_ATTR
          vInk = aInk;
          vBrush = aBrush;
        #else
          vInk = uFlat;
          // кисть по детали: штрихи по форме, вдоль главной оси (Z у головы), поперёк по высоте
          vBrush = vec2(position.z, position.y);
        #endif
        #ifdef STAR
          vAxis = aAxis;
        #endif
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      #ifdef STAR
        /** ось тела (вперёд, мир): рим трубы считается поперёк неё */
        varying vec3 vAxis;
      #endif
      uniform vec3 uLit, uNightLit, uShade, uRim, uInk, uKeyDir;
      uniform vec3 uLine, uLineNight;
      uniform float uRimStrength, uStep, uInkGrain, uPoseTime, uCell, uHatch, uAround, uSmear, uBodyLen, uStarOn;
      uniform vec2 uResolution;
      varying vec3 vNormalV;
      varying vec3 vPosV;
      varying vec3 vPosW;
      varying vec3 vPosO;
      varying float vInk;
      varying vec2 vBrush;
      ${b}
      ${se}
      ${le}
      ${ce}
      void main() {
        vec3 N = normalize(vNormalV);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(-vPosV);
        vec3 L = normalize((viewMatrix * vec4(uKeyDir, 0.0)).xyz);
        float boil = floor(uPoseTime * 12.0);
        float night = nightAt(vPosW.y);
        // кисть в долях: вдоль как есть, обхват 0..1 (у тела дуга в мире × 1/(2πR))
        vec2 bz = vec2(vBrush.x, vBrush.y * uAround);

        // Два тона. Граница рваная, как край мазка: шум по ходу кисти (длинный вдоль тела,
        // частый поперёк), кипит на 12 к/с. Ширина перехода один пиксель.
        float ndl = dot(N, L);
        float jag = (vnoise(vec2(bz.x * 2.2 + boil * 0.31, bz.y * 9.0)) - 0.5) * 0.34;
        float e = ndl + jag;
        float aa = fwidth(e) * 0.75;
        float lit = smoothstep(uStep - aa, uStep + aa, e);
        vec3 litCol = mix(uLit, uNightLit, step(0.5, night));
        vec3 col = mix(uShade, litCol, lit);

        // Сухая кисть в тени: штрихи вдоль тела, светлым тоном по туши.
        float g = vnoise(vec2(bz.x * 3.0 + boil * 1.7, bz.y * 34.0));
        float grain = step(0.72, g) * uInkGrain * (1.0 - lit);
        col = mix(col, litCol, grain);

        // Линии света по туши: чешуя-звезда (тело) или штриховка (голова, лапы).
        // Светлая сторона = тушь, процарапанная линиями бумаги; на ночи линии бирюзовые.
        float lines = 0.0;
        #ifdef STAR
          vec2 suv = vec2(vBrush.x, vBrush.y) / uCell;
          // Объём узором: решётка только полосой блика вдоль спины, линии толще к самому свету
          // и сходят на нет к границе тени. Узор по всей светлой стороне делал тело плоской
          // лентой-доской (зигзаг 2.38–2.55), полоса блика читается трубой.
          float kl = smoothstep(uStep + 0.2, uStep + 0.62, e);
          float lat = starLattice(suv, mix(1.0, 2.2, kl)) * smoothstep(0.0, 0.3, kl);
          // сухая кисть рвёт линии узора: видны куски решётки, а не кружево
          lat *= step(0.45, vnoise(suv * 0.4 + boil * 0.13));
          // Сухая кисть вместо блика (этап 5): на свету тушь рвётся длинными штрихами вдоль тела,
          // как кисть, в которой кончается тушь; в тени сплошная. Один чистый штрих блика по
          // спине делал тело глянцевым шлангом, «виниловой игрушкой». Штрих ~1/26 обхвата,
          // длиной 1–3 радиуса, кипит с позой; мельче ~2 px пропадает целиком, без пятен.
          float lightK = smoothstep(uStep + 0.4, uStep + 0.9, e);
          vec2 hb = vec2(vBrush.x * uAround * 6.2832 * 0.22, bz.y * 38.0);
          float hn = vnoise(hb + vec2(boil * 0.37, 0.0)) * 0.7 + vnoise(hb * vec2(2.3, 1.7) + 13.1 + boil * 0.11) * 0.3;
          float hairs = step(1.0 - 0.36 * lightK, hn) * step(0.02, lightK);
          hairs *= step(fwidth(hb.y), 0.5);
          lines = max(hairs, lat * starVis(suv, uStarOn));
        #endif
        #ifdef INK_ATTR
          // Смаз (Д-13): тело вытянуто в полосу, узора нет, свет идёт штрихами вдоль движения.
          // Штрихи по всей видимой стороне, не только на блике: на ночи блика почти нет.
          float smearLines = 0.0;
          if (uSmear > 0.0) {
            lines = 0.0;
            smearLines = hatchLines(bz.y, bz.x, 1.0 / 6.0, 1.6) * step(0.35, vnoise(vec2(bz.y * 6.0, bz.x * 0.5)))
                       * smoothstep(-0.2, 0.2, e);
          }
        #endif
        vec3 Nw = N * mat3(viewMatrix);
        #ifdef HATCH
          // штрих только по тому, что смотрит в небо (темя, спина): лицо спереди чистое
          #ifdef HATCH_ALONG
            lines = max(lines, hatchLines(vPosO.x, vPosO.z, uHatch, 0.9) * smoothstep(0.5, 0.65, Nw.y));
          #else
            lines = max(lines, hatchLines(vBrush.y, vBrush.x, uHatch, 0.9) * smoothstep(0.5, 0.65, Nw.y));
          #endif
        #endif
        vec3 lineCol = mix(uLine, uLineNight, step(0.5, night));
        // линии только там, где свет сильный: блик штрихом, а не зебра
        float hi = smoothstep(uStep + 0.18 - aa, uStep + 0.18 + aa, e);
        col = mix(col, lineCol, lines * hi);
        #ifdef PLATE
          // Звезда-хатам процарапана на крыше плитки, независимо от света: это узор чешуи.
          float pd = abs(starSd(vPosO.xz, 0.22));
          float pfw = max(fwidth(vPosO.x), fwidth(vPosO.z));
          float pl = 1.0 - smoothstep(0.6 * pfw, 1.6 * pfw, pd);
          pl *= step(0.095, vPosO.y) * step(pfw, 0.07);
          pl *= step(0.3, vnoise(vec2(atan(vPosO.z, vPosO.x) * 3.0, boil * 0.7 + vPosW.x * 5.0)));
          col = mix(col, lineCol, pl);
        #endif
        #ifdef INK_ATTR
          col = mix(col, lineCol, smearLines);
        #endif
        float down = smoothstep(-0.1, -0.6, Nw.y);
        #ifdef SCUTES
          // щитки горла: дуги поперёк челюсти (z = const, к краям загибаются вперёд), только по низу
          // и не у краёв, независимо от света: снизу по ним читаются подбородок и челюсть
          // три щитка, не решётка: шаг 0.32, только z 0.3–1.15, рваные сухой кистью
          float zu = (vPosO.z + 0.9 * vPosO.x * vPosO.x) / 0.32;
          float zf = max(fwidth(zu), 1e-4);
          float sline = 1.0 - smoothstep(0.5 * zf, 1.4 * zf, abs(fract(zu) - 0.5));
          sline *= step(0.38, vnoise(vec2(vPosO.x * 9.0, floor(zu) * 3.1 + boil * 0.13)));
          // разной длины и гаснут к краям: снизу щитки не самое светлое пятно
          float slen = 0.1 + 0.2 * fract(sin(floor(zu) * 78.233) * 43758.5453);
          sline *= step(abs(vPosO.x), slen);
          sline *= step(0.3, vPosO.z);
          // не у кончика подбородка: спереди ряд щитков читался зубами
          // и не вскользь (dot(N, V) мал): спереди ряд щитков у края челюсти читался зубами
          float sc = sline * smoothstep(-0.7, -0.85, Nw.y) * step(vPosO.z, 1.15) * smoothstep(0.35, 0.55, dot(N, V)) * (1.0 - smoothstep(0.17, 0.26, zf));
          col = mix(col, lineCol, sc);
        #endif

        // Контровой свет только по краю силуэта, сильнее против света. На ночи шире.
        float fres = 1.0 - max(dot(N, V), 0.0);
        #ifdef STAR
          // Тело торцом к камере: вся труба скользящая, и рим заливал шею и грудь бирюзовой заплатой
          // (крупный план 66.8–68.4). Там край считается поперёк оси тела: полоса только по бокам.
          vec3 Ax = (viewMatrix * vec4(vAxis, 0.0)).xyz;
          float al = length(Ax) > 0.5 ? abs(dot(normalize(Ax), V)) : 0.0;
          if (al > 0.4) {
            vec3 Vp = V - normalize(Ax) * dot(normalize(Ax), V);
            float side = 1.0 - max(dot(N, Vp / max(length(Vp), 1e-3)), 0.0);
            fres = mix(fres, side, smoothstep(0.45, 0.75, al));
          }
        #endif
        float back = max(dot(-V, L), 0.0) * 0.3 + 0.7;
        float rimRaw = fres * mix(back, 1.0, night);
        float ra = fwidth(rimRaw) * 0.75;
        float th = mix(0.72, 0.56, night);
        #ifdef UNDER
          th += 0.26 * down;
        #endif
        float rim = smoothstep(th - ra, th + ra, rimRaw) * uRimStrength;
        col = mix(col, uRim, rim);

        // Тушь: пока тело плоское, оно залито тушью. Объём проступает сухой кистью:
        // фронт бежит от головы к хвосту и рвётся о штрихи. Никакой прозрачности.
        #ifdef INK_ATTR
          float nz = vnoise(vec2(bz.x * 1.6 + boil * 0.21, bz.y * 26.0)) * 0.75
                   + vnoise(vec2(bz.x * 7.0, bz.y * 60.0)) * 0.25;
        #else
          float nz = vnoise(vec2(dot(vPosW.xz, vec2(0.7, 0.7)) * 3.0, vPosW.y * 40.0) + boil * 0.21);
        #endif
        float m = step(nz, vInk * 1.1 - 0.05);
        col = mix(col, uInk, m);
        #ifdef INK_ATTR
          if (smearCut(vBrush, uSmear, uBodyLen, uAround) > 0.5) discard;
        #endif

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function L(e={}){return new n({side:1,defines:e.inkAttr?{INK_ATTR:``}:{},uniforms:{uColor:v(h.ink),uNightColor:v(h.mosaic),uWidth:{value:e.widthPx??8},uWidthScale:{value:1},uWobble:{value:e.wobble??.6},uSmear:{value:0},uBodyLen:{value:1},uAround:{value:1},uResolution:y.uResolution,uPoseTime:y.uPoseTime,uNightAll:F.uNightAll,uNightBelow:F.uNightBelow},vertexShader:`
      attribute vec3 smoothNormal;
      #ifdef INK_ATTR
        attribute float aInk;
        attribute vec2 aBrush;
        varying vec2 vBrush;
      #endif
      uniform float uWidth, uWidthScale, uWobble, uPoseTime, uAround;
      uniform vec2 uResolution;
      varying float vNight;
      ${b}
      ${se}
      void main() {
        vec4 p = vec4(position, 1.0);
        vec3 sn = smoothNormal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          sn = mat3(instanceMatrix) * sn;
        #endif
        vec4 clip = projectionMatrix * modelViewMatrix * p;
        vec3 nV = normalize(normalMatrix * sn);
        vec2 nC = (projectionMatrix * vec4(nV, 0.0)).xy;
        float len = length(nC);
        nC = len > 1e-5 ? nC / len : vec2(0.0);
        float boil = floor(uPoseTime * 12.0);
        vec3 wp = (modelMatrix * p).xyz;
        vNight = nightAt(wp.y);
        float w = uWidth * uWidthScale * (1.0 - uWobble * 0.5 + uWobble * vnoise(wp.xz * 3.1 + wp.y * 2.3 + boil * 0.37));
        w *= 1.0 + 0.1 * vNight;
        #ifdef INK_ATTR
          w *= 1.0 - aInk;
          vBrush = aBrush;
          // Рваный край мазка (этап 5): толщина контура тела гуляет вдоль тела крупно (нажим
          // кисти, 0.4–1.6) и мелко (волос кисти). Край туши на бумаге неровный, не трубка.
          float alongR = aBrush.x * uAround * 6.2832;
          float rag = vnoise(vec2(alongR * 0.9 + boil * 0.53, 3.7));
          float hair = vnoise(vec2(alongR * 5.0 + boil * 0.71, aBrush.y * uAround * 9.0));
          w *= mix(0.3, 1.8, rag * rag * (3.0 - 2.0 * rag)) * mix(0.5, 1.4, hair);
        #endif
        float scale = uResolution.y / 1920.0;
        clip.xy += nC * w * scale * 2.0 / uResolution * clip.w;
        gl_Position = clip;
      }
    `,fragmentShader:`
      uniform vec3 uColor, uNightColor;
      uniform float uSmear, uBodyLen;
      uniform float uAround;
      varying float vNight;
      #ifdef INK_ATTR
        varying vec2 vBrush;
        ${b}
        ${ce}
      #endif
      void main() {
        #ifdef INK_ATTR
          if (smearCut(vBrush, uSmear, uBodyLen, uAround) > 0.5) discard;
        #endif
        gl_FragColor = vec4(mix(uColor, uNightColor, step(0.5, vNight)), 1.0);
        #include <colorspace_fragment>
      }
    `})}var ue=`
  uniform vec3 uC, uN, uU, uV;
  uniform float uToCam;
  varying vec3 vX, vC, vU2, vV2;
  varying vec2 vS;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec4 cV = modelViewMatrix * vec4(uC, 1.0);
    vec3 nV = normalize(normalMatrix * uN);
    vec3 uA = mat3(modelViewMatrix) * uU;
    vec3 vA = mat3(modelViewMatrix) * uV;
    vec3 toCam = normalize(-cV.xyz);
    float facing = dot(nV, toCam);
    vec3 n2 = normalize(mix(nV, toCam, uToCam));
    vec3 u2 = normalize(uA - n2 * dot(uA, n2));
    vec3 v2 = vA - n2 * dot(vA, n2);
    v2 = normalize(v2 - u2 * dot(v2, u2));
    // одинаково для всех вершин: интерполяция ничего не портит
    vX = mv.xyz;
    vC = cV.xyz;
    vU2 = u2;
    vV2 = v2;
    vS = vec2(length(uA), length(vA));
    vFacing = facing;
    gl_Position = projectionMatrix * mv;
  }
`,de=`
  uniform vec3 uGarnet, uInk, uPaper;
  uniform float uHide, uSqueeze;
  varying vec3 vX, vC, vU2, vV2;
  varying vec2 vS;
  varying float vFacing;
  /** точка заплатки в плоскости рисунка (проекция вдоль смеси нормали и взгляда) */
  vec2 stickerP() {
    vec3 d = vX - vC;
    vec2 P = vec2(dot(d, normalize(vU2)) / vS.x, dot(d, normalize(vV2)) / vS.y);
    // отворот от камеры: рисунок уже по ширине
    P.x /= mix(uSqueeze, 1.0, smoothstep(-0.25, 0.6, vFacing));
    return P;
  }
  /** 1 внутри (d < 0), переход в один пиксель */
  float inside(float d, float fw) { return 1.0 - smoothstep(-fw, fw, d); }
  float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }
`;function et(e){return{uC:{value:e.c.clone()},uN:{value:e.n.clone()},uU:{value:e.u.clone()},uV:{value:e.v.clone()},uToCam:{value:.62},uSqueeze:{value:.4},uHide:{value:-.6},uGarnet:v(h.garnet),uInk:v(h.ink),uPaper:v(h.paper)}}var R={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};function tt(e){return new n({...R,uniforms:{...et(e),uOpen:{value:.9},uArc:{value:-1},uSlant:{value:0},uPupil:{value:1},uRound:{value:0},uWhite:{value:0}},vertexShader:ue,fragmentShader:`
      uniform float uOpen, uArc, uSlant, uPupil, uRound, uWhite;
      ${de}
      const float A = 0.4;
      void main() {
        if (vFacing < uHide) discard;
        vec2 P = stickerP();
        float fw = max(fwidth(P.x), fwidth(P.y)) * 0.75;
        float x = P.x / A;
        vec3 col;
        if (uOpen < 0.06) {
          // Закрытый глаз: штрих кистью, концы острые. Спит: дуга вниз. Рад: «^».
          float k = clamp(uArc * 0.5 + 0.5, 0.0, 1.0);
          float hx = max(0.0, 1.0 - x * x);
          float ySleep = 0.03 - 0.13 * hx;
          float dSleep = -0.13 * (-2.0 * x) / A;
          float r = sqrt(x * x + 0.04);
          float yHappy = 0.2 - 0.3 * r;
          float dHappy = -0.3 * (x / r) / A;
          float y = mix(ySleep, yHappy, k);
          float slope = mix(dSleep, dHappy, k);
          float d = abs(P.y - y) / sqrt(1.0 + slope * slope);
          // толстый штрих: тонкая дуга сбоку и снизу пропадала
          float w = mix(0.052, 0.074, k) * pow(hx, 0.4) + 0.012;
          if (abs(x) > 1.0 || d > w + fw) discard;
          col = mix(uInk, uGarnet, inside(d - (w - 0.022), fw));
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
          return;
        }
        float o = uOpen;
        // Миндаль: верхнее веко ровнее и выше к виску (взгляд умный), к носу срез при злости.
        float hx = pow(max(0.0, 1.0 - x * x), 0.55);
        float top = o * 0.23 * hx + 0.03 * x * o - uSlant * 0.25 * (1.0 - x) * o;
        float bot = -o * 0.19 * hx;
        float dA = max(max(P.y - top, bot - P.y), abs(P.x) - A);
        // круглый глаз (удивлён)
        float dR = length(P - vec2(0.02, 0.0)) - 0.2 * o;
        float d = mix(dA, dR, uRound);
        // крыло верхнего века к виску
        vec2 w0 = vec2(A * 0.8, mix(top, 0.2 * o, uRound) * 0.6);
        vec2 w1 = vec2(A * 1.32, w0.y + 0.1 - 0.12 * uSlant);
        float hw = clamp((P.x - w0.x) / (w1.x - w0.x), 0.0, 1.0);
        float dW = sdSeg(P, w0, w1) - mix(0.045, 0.006, hw);
        if (min(d, dW) > fw) discard;
        // контур тушью: верх толще низа
        float lw = mix(0.028, 0.062, smoothstep(-0.04, 0.04, P.y));
        float ink = max(1.0 - inside(d + lw, fw), inside(dW, fw));
        // радужка и белок
        vec2 ic = vec2(0.03, 0.0);
        float ri = mix(0.4, 0.105 * o, uWhite);
        float iris = inside(length(P - ic) - ri, fw);
        float ring = uWhite * (1.0 - inside(length(P - ic) - ri + 0.022, fw)) * iris;
        col = mix(uPaper, uGarnet, iris);
        col = mix(col, uInk, ring);
        // зрачок: щель или круг
        vec2 pq = P - ic;
        float slit = length(pq / vec2(0.026 * uPupil + 0.008, 0.17 * min(o, 1.0))) - 1.0;
        float circ = length(pq) / max(0.02, 0.07 * uPupil) - 1.0;
        col = mix(col, uInk, inside(mix(slit, circ, uRound) * 0.05, fw));
        // блики бумагой
        float hl = min(length(P - vec2(0.1, 0.07 * min(o, 1.0))) - 0.042, length(P - vec2(-0.06, -0.06 * min(o, 1.0))) - 0.018);
        col = mix(col, uPaper, inside(hl, fw));
        col = mix(col, uInk, ink);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function nt(e){return new n({...R,polygonOffsetUnits:-8,uniforms:{...et(e),uBrowY:{value:0},uBrowTilt:{value:0}},vertexShader:ue,fragmentShader:`
      uniform float uBrowY, uBrowTilt;
      ${de}
      const float X0 = -0.46;
      const float X1 = 0.52;
      void main() {
        if (vFacing < uHide) discard;
        vec2 P = stickerP();
        float fw = max(fwidth(P.x), fwidth(P.y)) * 0.75;
        float s = (P.x - X0) / (X1 - X0);
        if (s < 0.0 || s > 1.0) discard;
        float m = 2.0 * s - 1.0;
        float arch = 0.07 + 0.08 * max(0.0, -uBrowTilt);
        float y = uBrowY * 0.4 + uBrowTilt * 0.5 * P.x + arch * (1.0 - m * m);
        float slope = uBrowTilt * 0.5 + arch * (-2.0 * m) * 2.0 / (X1 - X0);
        float d = abs(P.y - y) / sqrt(1.0 + slope * slope);
        float w = 0.085 * pow(sin(3.14159265 * mix(0.14, 1.0, s)), 0.7) + 0.004;
        if (d > w + fw) discard;
        vec3 col = mix(uInk, uGarnet, inside(d - (w - 0.024), fw));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}var z=[-.78,-.5,-.15,.2,.5,.78,1,1.2,1.4,1.6,1.78,1.92,2.02,2.08],B=[{w:.74,top:.8,bot:.66,yc:-.04,p:2.2},{w:.92,top:1.02,bot:.66,yc:0,p:2.3},{w:1.04,top:1.2,bot:.56,yc:.06,p:2.4},{w:1.02,top:1.3,bot:.44,yc:.1,p:2.5},{w:.94,top:1.26,bot:.37,yc:.11,p:2.6},{w:.84,top:1.06,bot:.33,yc:.1,p:2.5},{w:.68,top:.72,bot:.31,yc:.06,p:2.4},{w:.6,top:.54,bot:.3,yc:.03,p:2.3},{w:.58,top:.5,bot:.29,yc:.02,p:2.3},{w:.6,top:.53,bot:.28,yc:.04,p:2.3},{w:.56,top:.49,bot:.27,yc:.04,p:2.2},{w:.46,top:.4,bot:.24,yc:.03,p:2.1},{w:.32,top:.28,bot:.18,yc:.01,p:2},{w:.12,top:.1,bot:.07,yc:0,p:2}],V=[-.4,-.08,.34,.72,1.06,1.38,1.64,1.82,1.92],H=[{w:.6,top:.2,bot:.22,yc:-.46},{w:.7,top:.2,bot:.3,yc:-.5},{w:.68,top:.16,bot:.32,yc:-.48},{w:.6,top:.13,bot:.28,yc:-.44},{w:.54,top:.11,bot:.24,yc:-.4},{w:.5,top:.1,bot:.21,yc:-.37},{w:.44,top:.09,bot:.19,yc:-.35},{w:.31,top:.07,bot:.14,yc:-.34},{w:.12,top:.03,bot:.06,yc:-.33}],U=[0,-.32,-.12],W=[0,-.05,-.55];function G(e,n){let r=(e,n)=>{let[r,i]=A(N(z,B,e),n);return new t(r,i,e)},i=r(e,n),a=r(e+.02,n).sub(r(e-.02,n)),o=r(e,n+.02).sub(r(e,n-.02)),s=new t().crossVectors(o,a).normalize();return s.dot(new t(i.x,i.y-.1,0))<0&&s.negate(),{p:i,n:s}}var K=(()=>{let{p:e,n}=G(.82,.68),r=new t(0,0,-1).projectOnPlane(n).normalize(),i=new t().crossVectors(n,r).normalize();return{c:e.add(n.clone().multiplyScalar(.03)),n,u:r,v:i,w:.78,h:.56}})(),rt=(()=>{let e=K.n.clone(),n=new t(1,.15,-.6).projectOnPlane(e).normalize(),r=new t().crossVectors(e,n).normalize();return{c:K.c.clone(),n:e,u:n,v:r}})(),it=(()=>{let{p:e,n}=G(.71,.99),r=rt.u.clone().projectOnPlane(n).normalize(),i=new t().crossVectors(n,r).normalize();return{c:e.addScaledVector(n,.03),n,u:r,v:i}})();function at(e,n,r,i,o){let c=[],l=[];for(let t=0;t<=16;t++)for(let a=0;a<=16;a++){let{p:s,n:l}=G(e+(n-e)*t/16,r+(i-r)*a/16);s.addScaledVector(l,o),c.push(s.x,s.y,s.z)}let u=e=>new t(c[e*3],c[e*3+1],c[e*3+2]),d=new t().crossVectors(u(145).sub(u(144)),u(161).sub(u(144))).dot(G((e+n)/2,(r+i)/2).n)>0;for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=e*17+t;d?l.push(n,n+1,n+16+1,n+1,n+16+2,n+16+1):l.push(n,n+16+1,n+1,n+1,n+16+1,n+16+2)}let f=new a;return f.setAttribute(`position`,new s(c,3)),f.setIndex(l),f.computeBoundingSphere(),f}function ot(){let e=k();return j(e,z.map(e=>[0,0,e]),B,20),e}function st(){let e=k(),t=[],n=[];for(let e=0;e<12;e++){let r=e/11,i=.45+.8*r-.05*r*r,a=.98-.22*r-.08*r*r,o=-.12-1.25*r+.12*r*r;t.push([i,a,o]);let s=.27*(1-r)**.85+.015;n.push({w:s,top:s*1.1,bot:s*.9})}return j(e,t,n,9),ae(e,0),e}var ct=[.86,.62,.12];function lt(){let e=k();return j(e,[[0,0,.06],[.04,.04,-.3],[.08,.11,-.64],[.11,.22,-.95]],[{w:.1,top:.075,bot:.06},{w:.09,top:.06,bot:.05},{w:.05,top:.035,bot:.03},{w:.008,top:.008,bot:.008}],7,[.6,.8,0]),e}function ut(){let e=k();return j(e,V.map(e=>[0,0,e]),H,16),e}function dt(e){let t=k(),n=e?[.95,1.16,1.36,1.56,1.74]:[1,1.22,1.44,1.66],r=e?1.56:1.66;for(let i of n){let n=Math.abs(i-r)<1e-6,a=n?.26:e?.11:.07,o=n?.065:.04,s,c;if(e){let e=N(z,B,i);s=e.w*(n?.72:.5),c=(e.yc??0)-e.bot+(n?.03:.06)}else{let e=N(V,H,i);s=e.w*(n?.7:.58),c=(e.yc??0)+e.top-.02}let l=e?-1:1;j(t,[[s,c,i],[s,c+l*a*.6,i-.02],[s+.005,c+l*a,i-.05]],[{w:o,top:o,bot:o},{w:o*.55,top:o*.55,bot:o*.55},{w:.006,top:.006,bot:.006}],5,[0,0,1])}return ae(t,0),t}function q(){let e=k();return j(e,[[0,0,.08],[0,.35,-.12],[.04,.62,-.42],[-.03,.85,-.82],[.02,.96,-1.22]],[{w:.42,top:.12,bot:.12},{w:.34,top:.1,bot:.1},{w:.24,top:.07,bot:.07},{w:.12,top:.04,bot:.04},{w:.01,top:.01,bot:.01}],6,[0,0,1]),e}function J(e){let t=N(V,H,e);return(t.yc??0)+t.top+.012}function en(){let e=k(),t=[-.05,.34,.72,1.06,1.38,1.6];return j(e,t.map(e=>[0,J(e),e]),t.map((e,n)=>{let r=N(V,H,e).w*.8;return{w:n===t.length-1?r*.5:r,top:.012,bot:.012}}),10),e}function tn(){let e=k();return j(e,[[0,J(.15)+.02,.15],[0,J(.6)+.035,.6],[0,J(.95)+.04,.95],[0,J(1.18)+.03,1.18]],[{w:.22,top:.05,bot:.03},{w:.2,top:.05,bot:.03},{w:.13,top:.035,bot:.02},{w:.04,top:.015,bot:.015}],8),e}function nn(){let e=k(),t=[],n=[];for(let e=0;e<6;e++){let r=.42+e/5,i=N(z,B,r);t.push([i.w*.93,(i.yc??0)-i.bot*.72,r]);let a=.028*(1-e/5*.6);n.push({w:a,top:a,bot:a})}return j(e,t,n,5,[0,0,1]),e}function rn(){let e=k();return j(e,[[0,0,.02],[.01,.02,-.1],[.02,.07,-.2],[.02,.14,-.26]],[{w:.03,top:.03,bot:.03},{w:.028,top:.028,bot:.028},{w:.022,top:.022,bot:.022},{w:.008,top:.008,bot:.008}],5,[1,0,0]),e}var Y=.42;function an(){let n=k(),r=q(),i=new e,a=new u;for(let[e,s,c,l]of[[0,1.6,.5,0],[.16,1.42,.42,.35],[-.16,1.42,.42,-.35]]){let u=n.pos.length/3;n.idx.push(...r.idx.map(e=>e+u)),n.pos.push(...r.pos),a.setFromEuler(new o(-Math.PI*.82,l,0)),i.compose(new t(e,-.52,s),a,new t(c,c,c)),oe(n,u,i)}return n}function on(){let e=k(),t=[],n=[];for(let e=0;e<7;e++){let r=e/6*Math.PI*1.3-.2;t.push([.16+Math.cos(r)*.07,.44+Math.sin(r)*.035,1.84+Math.sin(r)*.05]);let i=.028*Math.sin(e/6*Math.PI)+.008;n.push({w:i,top:i,bot:i})}return j(e,t,n,6),e}function sn(){let e=k();for(let[t,n,r,i]of[[0,0,0,.5],[.38,.12,.08,.36],[-.3,.2,-.05,.32]]){let a=e.pos.length/3,o=new c(i,1),s=o.getAttribute(`position`),l=new Map,u=[];for(let i=0;i<s.count;i++){let o=`${s.getX(i).toFixed(4)},${s.getY(i).toFixed(4)},${s.getZ(i).toFixed(4)}`,c=l.get(o);c===void 0&&(c=e.pos.length/3-a,l.set(o,c),e.pos.push(s.getX(i)+t,s.getY(i)+n,s.getZ(i)+r)),u.push(c+a)}for(let t=0;t<s.count;t+=3)e.idx.push(u[t],u[t+1],u[t+2]);o.dispose()}return M(e)}var cn=16,X=6,Z=new t(.5,-.06,1.55),ln=2.3,un=class{geo=new a;pos=new Float32Array(291);nor=new Float32Array(291);pts=new Float32Array(48);tmp=new t;t=new t;s=new t;b=new t;up=new t(0,1,0);constructor(){let e=new l(this.pos,3).setUsage(f),n=new l(this.nor,3).setUsage(f);this.geo.setAttribute(`position`,e),this.geo.setAttribute(`normal`,n),this.geo.setAttribute(`smoothNormal`,n);let i=[];for(let e=0;e<15;e++)for(let t=0;t<X;t++){let n=e*X+t,r=e*X+(t+1)%X;i.push(n,r,n+X,r,r+X,n+X)}for(let e=0;e<X;e++)i.push(90+e,90+(e+1)%X,96);this.geo.setIndex(i),this.geo.boundingSphere=new r(new t(1,0,1),4)}build(e,t){let n=this.pts;n[0]=Z.x,n[1]=Z.y,n[2]=Z.z;let r=ln/15*t;for(let t=1;t<cn;t++)e(t,this.tmp),n[t*3]=n[t*3-3]+this.tmp.x*r,n[t*3+1]=n[t*3-2]+this.tmp.y*r,n[t*3+2]=n[t*3-1]+this.tmp.z*r;for(let e=0;e<cn;e++){let r=Math.max(0,e-1),i=Math.min(15,e+1);this.t.set(n[i*3]-n[r*3],n[i*3+1]-n[r*3+1],n[i*3+2]-n[r*3+2]).normalize(),this.s.crossVectors(this.up,this.t),this.s.lengthSq()<1e-6&&this.s.set(1,0,0),this.s.normalize(),this.b.crossVectors(this.t,this.s);let a=(.06*(1-e/15)**.8+.008)*Math.max(.3,t);for(let t=0;t<X;t++){let r=t/X*Math.PI*2,i=Math.cos(r),o=Math.sin(r),s=this.s.x*i+this.b.x*o,c=this.s.y*i+this.b.y*o,l=this.s.z*i+this.b.z*o,u=(e*X+t)*3;this.pos[u]=n[e*3]+s*a,this.pos[u+1]=n[e*3+1]+c*a*.7,this.pos[u+2]=n[e*3+2]+l*a,this.nor[u]=s,this.nor[u+1]=c,this.nor[u+2]=l}}this.pos[288]=n[45]+this.t.x*.02,this.pos[289]=n[46]+this.t.y*.02,this.pos[290]=n[47]+this.t.z*.02,this.nor[288]=this.t.x,this.nor[289]=this.t.y,this.nor[290]=this.t.z,this.geo.getAttribute(`position`).needsUpdate=!0,this.geo.getAttribute(`normal`).needsUpdate=!0}},Q=3,$=22,dn=class{group=new d;pivot=new d;jaw=new d;sides=[];brows=[];ears=[];inMouth=[];mouthFill=I({lit:h.garnet,shade:h.ink,step:-.35,rimStrength:0,inkGrain:.2});tongueFill=I({lit:h.ink,shade:h.ink,rim:h.garnet,rimStrength:1,step:.05,inkGrain:0});nostrils=[];puffs=[];mane;maneLine;appendages=[];whisker=new un;fill=I({lit:h.ink,shade:h.ink,step:.05,inkGrain:0,under:!0});jawFill=I({lit:h.ink,shade:h.ink,step:.05,inkGrain:0,under:!0,scutes:!0});plainFill=I({lit:h.ink,shade:h.ink,step:.05,inkGrain:0});line=L({widthPx:8});maneFill=I({lit:h.garnet,shade:h.ink,step:-.25,rimStrength:.8,inkGrain:.25});maneOut=L({widthPx:5});whiteFill=I({lit:h.mosaicWhite,shade:h.mosaicWhite,rimStrength:0,inkGrain:0});whiteLine=L({widthPx:3,wobble:.3});puffFill=I({lit:h.paper,shade:h.mosaicWhite,rimStrength:0,inkGrain:0,step:-.2,hatch:.09});puffLine=L({widthPx:5});eyeMat=tt(rt);browMat=nt(it);face=T({},w.breath);lagFace=T({},w.breath);faceAt=e=>T(e,w.breath);euler=new o;wEuler=new o;v=new t;p3=new t;m4=new e;q=new u;maneBase;puffsOn=!0;t=0;wscale=1;mscale=1;stream=0;press=0;eyes=[];teeth=[];corners=[];nm3=new i;constructor(){this.browMat.uniforms.uToCam.value=.35,this.group.add(this.pivot);let e=new d;e.position.set(-W[0],-W[1],-W[2]),this.pivot.position.set(...W),this.pivot.add(e),this.puffFill.uniforms.uLine.value.set(h.ink),this.puffFill.uniforms.uLineNight.value.set(h.ink);let t=(e,t,n)=>[new p(e,t),new p(e,n)];e.add(...t(M(ot()),this.fill,this.line)),e.add(...t(M(st()),this.plainFill,this.line));let n=t(M(dt(!0)),this.whiteFill,this.whiteLine);e.add(...n),this.teeth.push(...n),this.jaw.position.set(...U);let r=new d;r.position.set(-U[0],-U[1],-U[2]),this.jaw.add(r),r.add(...t(M(ut()),this.jawFill,this.line));let i=t(M(dt(!1)),this.whiteFill,this.whiteLine);r.add(...i),this.teeth.push(...i);let a=new p(M(en()),this.mouthFill),o=new p(M(tn()),this.tongueFill);r.add(a,o),this.inMouth.push(a,o);let s=new d;s.add(...t(M(an()),this.maneFill,this.maneOut)),r.add(s),this.appendages.push(s),e.add(this.jaw);let c=at(.22,1.36,.02,1.45,.012),l=at(.2,1.16,.3,1.52,.02),u=M(lt()),f=M(on()),g=M(nn()),_=M(rn()),v=sn();for(let n of[1,-1]){let r=new d;r.scale.x=n,e.add(r),this.sides.push(r);let i=new p(c,this.eyeMat);i.renderOrder=1,this.eyes.push(i),r.add(i);let a=new p(l,this.browMat);a.renderOrder=2,r.add(a),this.brows.push(a);let o=new d;o.position.set(...ct),o.add(...t(u,this.plainFill,this.line)),r.add(o),this.ears.push(o),r.add(new p(g,this.maneFill));let s=new d,h=N(z,B,Y);s.position.set(h.w*.93,(h.yc??0)-h.bot*.72,Y),s.add(new p(_,this.maneFill)),r.add(s),this.corners.push(s);let y=new d;y.add(...t(f,this.fill,this.line)),y.position.set(.16,.44,1.84),y.children.forEach(e=>e.position.set(-.16,-.44,-1.84)),r.add(y),this.nostrils.push(y);let b=new p(this.whisker.geo,this.fill),x=new p(this.whisker.geo,this.line);b.frustumCulled=!1,x.frustumCulled=!1,r.add(b,x),this.appendages.push(b,x);let S=new m(v,this.puffFill,Q),C=new m(v,this.puffLine,Q);this.puffs[0]&&(S.instanceMatrix=this.puffs[0].instanceMatrix),C.instanceMatrix=S.instanceMatrix,S.frustumCulled=!1,C.frustumCulled=!1,S.count=0,C.count=0,r.add(S,C),this.puffs.push(S,C)}let y=M(q());this.mane=new m(y,this.maneFill,$),this.maneLine=new m(y,this.maneOut,$),this.maneLine.instanceMatrix=this.mane.instanceMatrix,this.mane.frustumCulled=!1,this.maneLine.frustumCulled=!1,this.maneBase=new Float32Array(88);for(let e=0;e<$;e++){let t=(e/21-.5)*1.5+(P(e*5)-.5)*.2,n=e%2;this.maneBase[e*4]=t,this.maneBase[e*4+1]=n?-.7:-.45;let r=P(e*3+1);this.maneBase[e*4+2]=(.45+.7*r*r)*(1-.35*Math.abs(t)/1.2),this.maneBase[e*4+3]=(P(e*7+2)-.5)*.5}e.add(this.mane,this.maneLine),this.appendages.push(this.mane,this.maneLine)}setFaceSource(e){this.faceAt=e}setFlat(e){this.fill.uniforms.uFlat.value=e,this.plainFill.uniforms.uFlat.value=e,this.jawFill.uniforms.uFlat.value=e,this.maneFill.uniforms.uFlat.value=e;let t=1-e;this.line.uniforms.uWidthScale.value=t,this.maneOut.uniforms.uWidthScale.value=t,this.whiteLine.uniforms.uWidthScale.value=t}setGrowth(e,t=0,n=e,r=0){this.wscale=e,this.mscale=n,this.stream=t,this.press=r;for(let t of this.appendages)t.visible=e>.02;this.mane.visible=this.maneLine.visible=e>.02&&n>.02}setEyesVisible(e){for(let t of this.eyes)t.visible=e;for(let t of this.brows)t.visible=e}update(e){this.t=e;let t=this.face;this.faceAt(t,e),this.pivot.rotation.set(-t.pitch,0,t.roll),this.jaw.rotation.x=Math.max(0,t.jaw),this.jawFill.uniforms.uRimStrength.value=Math.min(1,Math.max(0,(t.jaw-.05)/.17));let n=t.jaw>C;for(let e of this.teeth)e.visible=n;for(let e of this.inMouth)e.visible=n;for(let e of this.corners)e.rotation.x=-.9*t.smile+.35;let r=this.eyeMat.uniforms;r.uOpen.value=t.eye,r.uArc.value=t.arc,r.uSlant.value=t.slant,r.uPupil.value=t.pupil,r.uRound.value=t.round,r.uWhite.value=t.white;let i=this.browMat.uniforms;i.uBrowY.value=t.browY,i.uBrowTilt.value=t.browTilt;let a=t.ear>=0?t.ear*1.25:t.ear*.6;for(let e of this.ears)e.rotation.set(a,-t.earOut*1.35,0,`YXZ`),e.scale.setScalar(t.earLen);let o=.8+.6*t.nostril;for(let e of this.nostrils)e.scale.set(o,o,o);this.placeWhiskers(),this.placeMane(),this.placePuffs()}wDir=(e,t)=>{let n=e/15,r=this.face,i=.25*n,a=this.lagFace;i>1e-4?this.faceAt(a,this.t-i):T(a,r);let o=this.t-i,s=this.stream,c=.95+(1+.3*s)*n**.7,l=.22*n*Math.sin(Math.PI*2*(.55*o-1.1*n))*(1-.6*s),u=-.05-.08*n+a.whisk*(.12+.3*n)+l+s*.35*n,d=Math.cos(u);t.set(Math.cos(c)*d,Math.sin(u),-Math.sin(c)*d),this.wEuler.set(r.pitch-a.pitch,0,a.roll-r.roll),t.applyEuler(this.wEuler)};placeWhiskers(){this.whisker.build(this.wDir,Math.max(.05,this.wscale))}placeMane(){let e=this.face,t=this.mane.instanceMatrix.array,n=this.press,r=(.1+.5*e.mane)*(1-n),i=Math.max(.05,this.mscale)*(1-.25*this.stream)*(1-.4*n),a=Math.floor(this.t*12+1e-6);for(let o=0;o<$;o++){let s=this.maneBase[o*4],c=this.maneBase[o*4+1],l=n>0?1-n*Math.min(1,Math.max(0,(Math.abs(s)-.3)/.25)):1,u=this.maneBase[o*4+2]*i*Math.max(.02,l),d=this.maneBase[o*4+3],[f,p]=A(N(z,B,c),Math.PI/2-s),m=(P(o*13+a)-.5)*.08*(.3+e.mane);this.euler.set(-(1.05+.4*this.stream+.35*n)+r*.8+m*(1-n),d,-s*.8*(1-.5*n)*(1-.35*e.mane),`ZXY`),this.q.setFromEuler(this.euler),this.v.set(u*.85,u,u),this.m4.compose(this.p3.set(f*.92,p*.92,c),this.q,this.v),this.m4.toArray(t,o*16)}this.mane.instanceMatrix.needsUpdate=!0}placePuffs(){let e=this.face,t=D(this.t,e.rate),n=this.puffs,r=n[0].instanceMatrix.array,i=0;if(this.puffsOn&&e.puff>.05&&this.wscale>.5)for(let n=0;n<Q;n++){let a=t.cycle-n,o=(t.phase-.6+n)/Math.max(.05,e.rate),s=.9;if(o<0||o>s)continue;let c=o/s,l=.2*(c<.85?.45+.75*_(c*1.4):1.2*(1-(c-.85)/.15))*e.puff,u=.05+.9*_(c),d=P(a*5+3)-.5;this.p3.set(.16+u*.06+d*.04,.32-u*.6+c*c*.2,2.02+u*.4),this.q.setFromEuler(this.euler.set(c*.8,a*1.3,0,`XYZ`)),this.m4.compose(this.p3,this.q,this.v.set(l,l,l)),this.m4.toArray(r,i*16),i++}for(let e of n)e.count=i;n[0].instanceMatrix.needsUpdate=!0}eyeWorld(e,t){this.group.updateMatrixWorld(!0);let n=this.sides[0];e.copy(K.c).applyMatrix4(n.matrixWorld),t.copy(K.n).applyMatrix3(this.nm3.getNormalMatrix(n.matrixWorld)).normalize()}dispose(){this.group.traverse(e=>{e instanceof p&&e.geometry.dispose()});for(let e of[this.fill,this.plainFill,this.jawFill,this.mouthFill,this.tongueFill,this.line,this.maneFill,this.maneOut,this.whiteFill,this.whiteLine,this.puffFill,this.puffLine,this.eyeMat,this.browMat])e.dispose()}};export{I as a,k as c,ne as d,D as f,ie as g,O as h,L as i,x as l,ee as m,q as n,M as o,T as p,F as r,j as s,dn as t,w as u};