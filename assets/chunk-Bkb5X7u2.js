import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{C as t,H as n,L as r,U as i,V as a,_ as o,j as s,m as c,r as l,u,w as d,y as f}from"./three-DWVm4f4n.js";import{s as p}from"./ease-DeQYeYsc.js";import{n as m}from"./rng-BmyCmsIb.js";import{D as h,E as g,S as _,T as v,b as y,d as b,f as x,u as ee,x as S}from"./cuesheet-BxFp6Pxq.js";import{t as C}from"./palette-D_KySBiw.js";import{n as w,r as T,t as te}from"./shared-XHG3OZIP.js";var E=Math.PI/2,D=18.5;function ne(e){let{R:t,add:n,rnd:r,q:i}=e,a=e.ground,o=e.floor,s={lines:[],antennas:[],leaves:[],papers:[],cats:[]},c=(e,n,r)=>{let[i,a,,o,s]=t(e);return[i+o*n-s*r,a+s*n+o*r,Math.atan2(s,o)]},l=(t,n,i)=>{s.antennas.push([t,n,i,1.6+r()*1.4,e.pass(t,n,i,12,34)])},u=(e,t,s,u,d,f,p={})=>{let[m,h,g]=c(e,t,s),_=f?g+E:g,v=n({u:m,v:h,L:u,W:2.6,H:o*d,a:_,mos:r()*4|0,ends:3,balc:.55,lit:.5,...p});if(!v)return null;let y=a+v.H,b=Math.cos(_),x=Math.sin(_),ee=f?Math.sign(s)*u*.3:(r()-.5)*u*.5;n({u:m+b*ee,v:h+x*ee,y0:y,L:1.6,H:1.1,W:1.4,a:_,kind:2});let S=i===0?1:2;for(let e=0;e<S;e++){let t=f?-Math.sign(s)*(u*.15+e*u*.2):(e-.5)*u*.45;l(m+b*t-x*.6,h+x*t+b*.6,y)}return v},d=[[14.95,5.2,9,5],[17.05,4.5,5,9],[19.3,4.5,9,9],[21.55,4.9,12,9]],f=e.metroSide;{let t=e.right,r=t===f?7:9,[i,l,u]=c(D,0,t*(3.35+r/2)),d=n({u:i,v:l,L:r,W:3.6,H:o*5,a:u+E,mos:0,ends:3,balc:.5,lit:.55});if(d){let[r,i]=c(D,0,t*3.6),o=.4;n({u:r,v:i,y0:a+d.H,L:.62,H:o,W:.6,a:u,kind:9,mos:3}),s.cats.push([r,i,a+d.H+o,u-t*E,e.pass(r,i,a+d.H,17,20)])}}d.forEach(([e,t,n,r])=>{for(let i of[1,-1]){let a=i===f?6.5:13;u(e,0,i*(t+a/2),a,i>0?n:r,!0)}});for(let l=0;l<d.length-1;l++){let p=d[l][0],m=d[l+1][0],h=(p+m)/2,g=Math.hypot(t(m)[0]-t(p)[0],t(m)[1]-t(p)[1]),_=g-9,v=+(l===1);for(let t of[1,-1]){if(v&&t>0){let[e,t,r]=c(h,0,11.5);n({u:e,v:t,L:_*.8,W:3.2,H:o*1.1,a:r,lit:.7,mos:-1});let[i,s]=c(h-2,0,6.2);n({u:i,v:s,L:2.2,H:1.8,W:.08,a:r,kind:9,mos:1}),n({u:i,v:s,y0:a+1.8,L:2.4,H:.08,W:.9,a:r,kind:9,mos:1});let[l,u]=c(h+3,0,6.6);n({u:l,v:u,L:2.6,H:1,W:.7,a:r+.4,kind:9,mos:0});continue}let s=[5,9,5,9,5,9][(l*2+(t>0?0:1)+(r()*2|0))%6];u(h,0,t*9.2,_,s,!1),t!==f&&u(h,.6,t*16,g-6.5,[9,12,16][l%3],!1);let d=i===0?2:4;for(let n=0;n<d;n++){let[i,a,o]=c(h,(n-(d-1)/2)*2.5,t*6.5);e.car(i,a,o,r)}}for(let[t,n,i]of[[-_*.3,6.2,.72],[_*.25,-6,.68],[_*.05,v?7.5:6.1,.7]]){let[a,o]=c(h,t,n);e.tree(a,o,r,i)}{let[t,n,r]=c(h,-_*.3,-5.2);e.tapchan(t,n,r+.3)}let y=l===1?h-.62:h+.18,[,,b]=t(y),x=b+1.05,[ee,S]=c(y,0,v?6.8:7.85),[C,w]=c(y,0,-7.85);v&&n({u:ee,v:S,L:.12,H:x-a+.2,W:.12,kind:2});let T=[],te=i===0?4:8;for(let e=0;e<te;e++){let t=(e+.5+(r()-.5)*.4)/te,n=r()<.2;T.push([t,n?.7:.3+r()*.14,n?.55:.36+r()*.16,r()<.4?0:r()<.5?1:r()<.5?2:3])}s.lines.push({a:[ee,S,x],b:[C,w,x],t:e.pass((ee+C)/2,(S+w)/2,x,h-1.2,h+1.5)-.12,items:T});let E=(e,t,r,i,o,s)=>{let[l,u,d]=c(h,e,t);n({u:l,v:u,y0:a+s,L:r,H:.04,W:i,a:d,kind:10,mos:o,keep:!0})};E(0,-2.6,g+3,3.4,1,.05),E(l===1?2.5:-2,3.1,8.4,5.2,2,.1);for(let t=0;t<(i===0?2:4);t++){let[n,i,a]=c(h,(t-1.5)*4.1+r(),-3.5);e.car(n,i,a,r)}if(i>0)for(let t=0;t<3;t++){let[t,n]=c(h,(r()-.5)*_*.7,(r()-.5)*5);s.papers.push([t,n,e.pass(t,n,a,p-.5,m+.5)])}}{let e=30.2,t=22.599999999999998,r=0;for(;t<e;){let e=[9,12,9,16,9,12][r%6],n=14+r*7%3*2,i=(n+5)/9;u(t+i/2,0,-f*8.6,n,e,!1,{screen:+(r%3==1)}),t+=i,r++}for(t=23.099999999999998,r=0;t<31.2;){let e=[16,12,16,9][r%4],n=2.6;u(t+n/2,0,f*13.2,17,e,!1),t+=n,r++}for(let t=22.5;t<e;t+=.75){let[e,r,i]=c(t,0,-f*5.3);if(n({u:e,v:r,L:.12,H:2.8,W:.12,kind:2})){let[e,r]=c(t,0,-f*4.95);n({u:e,v:r,y0:a+2.75,L:.75,H:.16,W:.45,a:i,kind:6})}}}for(let t of e.walls){n({u:t.lu-t.nu*12,v:t.lv-t.nv*12,L:24,W:t.width,H:o*16,a:Math.atan2(-t.nv,-t.nu),mos:-1,ends:0,balc:.5,lit:.55,keep:!0});for(let n of[1,-1]){let i=-t.nv,a=t.nu;e.tree(t.lu+i*n*(t.width/2+3.6)-t.nu*5,t.lv+a*n*(t.width/2+3.6)-t.nv*5,r,.95)}}return s}var O=e=>({cNight:w(C.night),cHi:w(C.nightHi),cInk:w(C.ink),cMos:w(C.mosaic),cMosW:w(C.mosaicWhite),cWin:w(C.window),uKey:T.uKeyDir,uRes:T.uResolution,uPose:e.uPose,uSide:e.uSide,uStreak:e.uStreak,uHole:e.uHole,uFlash:e.uFlash,uFlashDur:e.uFlashDur,uLite:e.uLite}),re=`
uniform vec3 cNight, cHi, cInk, cMos, cMosW, cWin, uKey;
uniform vec2 uRes;
uniform float uPose, uSide, uStreak, uFlashDur, uLite;
uniform vec3 uHole;
uniform vec4 uFlash;
// Пока камера над листом, город виден только сквозь пробоину: луч к точке должен пройти
// плоскость листа внутри радиуса. Иначе у края листа торчали бы дома.
bool outside(vec3 w) {
  // камера у самого листа (сбоку от пробоины, чуть ниже/выше) видит город целиком;
  // после вылета листа нет: город и облака видны отовсюду
  if (uHole.z < 0.0 || cameraPosition.y <= 0.25) return false;
  if (w.y >= 0.0) return true;
  vec2 xz = mix(cameraPosition.xz, w.xz, cameraPosition.y / (cameraPosition.y - w.y));
  return length(xz - uHole.xy) > uHole.z;
}
${te}
float boil() { return floor(uPose * 12.0); }
// Луна: по азимуту общего света, низко (24°), чтобы попадала в кадр над городом.
vec3 moonDir() { vec3 h = normalize(vec3(uKey.x, 0.0, uKey.z)); return normalize(h * 0.9135 + vec3(0.0, 0.4067, 0.0)); }
// Линия тушью: d расстояние в мировых единицах, w толщина в пикселях кадра высотой 1920.
float inkLine(float d, float w) {
  float fw = max(fwidth(d), 1e-6);
  float px = w * uRes.y / 1920.0 * fw;
  return 1.0 - smoothstep(px * 0.5, px * 0.5 + fw, d);
}
float fillSd(float d) { float fw = max(fwidth(d), 1e-6); return 1.0 - smoothstep(-fw * 0.5, fw * 0.5, d); }
float rectSd(vec2 p, vec2 c, vec2 h) { vec2 d = abs(p - c) - h; return max(d.x, d.y); }
float starSd(vec2 p, float r) { vec2 a = abs(p); return min(max(a.x, a.y) - r, (a.x + a.y) * 0.70710678 - r); }
`,ie=`
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
`,k=`
attribute vec4 aInfo;   // зерно, вид, дымка, мозаика (-1 нет)
attribute vec4 aMore;   // доля балконов, решётка-панджара, доля горящих окон, торцы с мозаикой (1 +x, 2 −x, 3 оба)
varying vec3 vO, vS, vNo, vNw, vW, vAx, vAz;
varying vec4 vInfo, vMore;
void main() {
  vAx = normalize(mat3(modelMatrix) * instanceMatrix[0].xyz);
  vAz = normalize(mat3(modelMatrix) * instanceMatrix[2].xyz);
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vO = position;
  vNo = normal;
  vNw = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * (normal / vS)));
  vInfo = aInfo;
  vMore = aMore;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,A=`
${re}
varying vec3 vO, vS, vNo, vNw, vW, vAx, vAz;
varying vec4 vInfo, vMore;

const float F = 1.1;
float PX;
float fw(float d) { return 1.0 - smoothstep(-PX * 0.5, PX * 0.5, d); }
float lw(float d, float w) { float px = w * uRes.y / 1920.0 * PX; return 1.0 - smoothstep(px * 0.5, px * 0.5 + PX, d); }

// Истории в горящем окне: силуэты цветом ночи. q 0..1 внутри стекла, k мир на единицу q.
vec3 story(vec2 q, float h, vec3 c, float fine, float k) {
  float s = 1.0;
  if (h < 0.17) {
    // человек у окна
    s = min(length((q - vec2(0.6, 0.6)) * vec2(1.0, 0.85)) - 0.15, length((q - vec2(0.6, 0.0)) * vec2(0.75, 1.5)) - 0.4);
  } else if (h < 0.28) {
    // цветок на подоконнике: горшок и узкие длинные листья (круглые шары читались чужой мышиной головой)
    s = rectSd(q, vec2(0.24, 0.09), vec2(0.09, 0.09));
    s = min(s, length((q - vec2(0.24, 0.42)) * vec2(3.4, 1.0)) - 0.24);
    s = min(s, length((q - vec2(0.14, 0.32) - vec2(0.0, (q.x - 0.14) * -0.9)) * vec2(3.2, 1.0)) - 0.15);
    s = min(s, length((q - vec2(0.34, 0.3) - vec2(0.0, (q.x - 0.34) * 0.9)) * vec2(3.2, 1.0)) - 0.14);
  } else if (h < 0.37) {
    // кот на подоконнике
    vec2 e1 = q - vec2(0.64, 0.4), e2 = q - vec2(0.8, 0.4);
    s = min(length((q - vec2(0.68, 0.08)) * vec2(1.0, 1.6)) - 0.2, length(q - vec2(0.72, 0.33)) - 0.11);
    s = min(s, min(max(-e1.y, abs(e1.x) * 2.2 + e1.y - 0.12), max(-e2.y, abs(e2.x) * 2.2 + e2.y - 0.12)));
    s = min(s, rectSd(q, vec2(0.45, 0.04), vec2(0.12, 0.025)));
  } else if (h < 0.6) {
    // занавески со складками
    float w = 0.035 * sin(q.y * 26.0 + h * 40.0);
    float cur = min(q.x - (0.2 + w + h * 0.2), (1.0 - q.x) - (0.16 - w));
    float inC = fw(cur * k);
    c = mix(c, mix(cWin, cMosW, 0.55), inC);
    c = mix(c, cWin, lw(abs(fract(q.x * 7.0) - 0.5) * k / 7.0, 1.2) * inC * fine);
    return c;
  } else if (h < 0.68) {
    // лампа под потолком
    s = min(rectSd(q, vec2(0.5, 0.86), vec2(0.012, 0.14)), max(rectSd(q, vec2(0.5, 0.66), vec2(0.16, 0.08)), (q.y - 0.66) * 1.4 - (0.16 - abs(q.x - 0.5))));
  }
  return mix(c, cNight, fw(s * k));
}

// Пассажиры в окне вагона (этап 6): силуэты цветом ночи на тёплом свете, сцена по h.
// В первом вагоне (front) все смотрят на дракона: машут, ребёнок ладонями на стекле, снимают на телефон.
float limb(vec2 p, vec2 a, vec2 b, float r) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0)) - r; }
float bust(vec2 q, vec2 c, float r) {
  float s = min(length((q - c) * vec2(1.1, 0.95)) - r, limb(q, c, c - vec2(0.0, r * 1.5), r * 0.45));
  return min(s, limb(q, c - vec2(r * 0.95, r * 2.3), c - vec2(-r * 0.95, r * 2.3), r * 0.75));
}
vec3 rider(vec2 q, float h, float front, vec3 c, float k) {
  float s = 1.0, w = 1.0;
  if (front > 0.5) {
    if (h < 0.34) {
      // ребёнок: обе ладони на стекле, руки от плеч
      s = min(bust(q, vec2(0.5, 0.44), 0.15), rectSd(q, vec2(0.5, 0.0), vec2(0.2, 0.12)));
      s = min(s, min(limb(q, vec2(0.36, 0.12), vec2(0.17, 0.5), 0.05), limb(q, vec2(0.64, 0.12), vec2(0.83, 0.5), 0.05)));
      s = min(s, min(length(q - vec2(0.17, 0.55)) - 0.075, length(q - vec2(0.83, 0.55)) - 0.075));
    } else if (h < 0.67) {
      // машет рукой
      s = min(bust(q, vec2(0.42, 0.6), 0.15), rectSd(q, vec2(0.42, 0.08), vec2(0.25, 0.2)));
      s = min(s, min(limb(q, vec2(0.6, 0.24), vec2(0.8, 0.45), 0.055), limb(q, vec2(0.8, 0.45), vec2(0.76, 0.78), 0.055)));
      s = min(s, length(q - vec2(0.76, 0.84)) - 0.08);
    } else {
      // снимает на телефон: экран светлый
      s = min(bust(q, vec2(0.62, 0.58), 0.15), rectSd(q, vec2(0.62, 0.07), vec2(0.25, 0.19)));
      s = min(s, limb(q, vec2(0.42, 0.2), vec2(0.24, 0.5), 0.055));
      s = min(s, rectSd(q, vec2(0.24, 0.62), vec2(0.075, 0.14)));
      w = rectSd(q, vec2(0.24, 0.62), vec2(0.045, 0.1));
    }
  } else if (h < 0.25) {
    // стоит, держится за поручень
    s = min(bust(q, vec2(0.45, 0.6), 0.14), rectSd(q, vec2(0.45, 0.08), vec2(0.23, 0.2)));
    s = min(s, min(limb(q, vec2(0.62, 0.26), vec2(0.72, 0.92), 0.045), rectSd(q, vec2(0.5, 0.95), vec2(0.5, 0.022))));
  } else if (h < 0.45) {
    // читает газету
    s = min(bust(q, vec2(0.5, 0.62), 0.14), rectSd(q, vec2(0.5, 0.08), vec2(0.24, 0.2)));
    w = rectSd(q, vec2(0.5, 0.2), vec2(0.26, 0.14));
  } else if (h < 0.62) {
    // старик в тюбетейке
    s = min(bust(q, vec2(0.55, 0.52), 0.14), rectSd(q, vec2(0.55, 0.03), vec2(0.24, 0.17)));
    s = min(s, rectSd(q, vec2(0.55, 0.67), vec2(0.115, 0.055)));
  } else if (h < 0.78) {
    // двое рядом
    s = min(bust(q, vec2(0.29, 0.56), 0.125), rectSd(q, vec2(0.29, 0.1), vec2(0.18, 0.18)));
    s = min(s, min(bust(q, vec2(0.71, 0.46), 0.12), rectSd(q, vec2(0.71, 0.04), vec2(0.17, 0.14))));
  }
  c = mix(c, cNight, fw(s * k));
  return mix(c, cMosW, fw(w * k));
}

// Мозаика торца: m по ширине панели −0.5..0.5. 0 = бирюза, 1 = белый.
float mosaic(vec2 m, float id) {
  if (id < 0.5) {
    vec2 g = m * 3.2;
    float d = min(abs(starSd(fract(g) - 0.5, 0.3)), abs(starSd(fract(g + 0.5) - 0.5, 0.12)));
    return step(d, 0.055);
  } else if (id < 1.5) {
    vec2 c = m - vec2(0.0, 0.55);
    float r = length(c), a = atan(c.y, c.x);
    float sun = step(r, 0.2) + step(0.27, r) * step(r, 0.42) * step(0.5, fract(a * 2.546));
    float water = step(m.y, -0.25) * step(0.5, fract(m.y * 6.0 + 0.35 * sin(m.x * 14.0)));
    float bird = step(abs(m.y + 0.05 - 0.18 * abs(sin(m.x * 6.0))), 0.04) * step(abs(m.x), 0.4);
    return clamp(sun + water + bird, 0.0, 1.0);
  } else if (id < 2.5) {
    return step(0.5, fract((abs(m.x) + abs(fract(m.y * 0.9) - 0.5) * 1.2) * 4.0));
  }
  float rag = 0.12 * (hash12(floor(m * 7.0)) - 0.5);
  return step(0.55 + rag, fract(m.y * 1.6 + abs(fract(m.x * 2.5) - 0.5) * 1.8));
}

void main() {
  if (outside(vW)) discard;
  PX = max(length(dFdx(vW)), length(dFdy(vW)));
  // зерно целое: varying приходит с ошибкой в 1e-6, а hash12 её раздувает в полосы по строкам
  float seed = floor(vInfo.x + 0.5), kind = floor(vInfo.y + 0.5), haze = vInfo.z, mosId = floor(vInfo.w + 0.5);
  vec3 a = abs(vNo);
  vec2 p, sz;
  float face;
  if (a.y > 0.5) { p = (vO.xz + 0.5) * vS.xz; sz = vS.xz; face = 0.0; }
  else if (a.z > 0.5) { p = vec2((vO.x * sign(vNo.z) + 0.5) * vS.x, (vO.y + 0.5) * vS.y); sz = vS.xy; face = 1.0 + step(0.0, vNo.z); }
  else { p = vec2((-vO.z * sign(vNo.x) + 0.5) * vS.z, (vO.y + 0.5) * vS.y); sz = vS.zy; face = 3.0 + step(0.0, vNo.x); }

  float lit = step(0.12, dot(normalize(vNw), uKey));
  vec3 wall = mix(cNight, cHi, lit);
  vec3 col = wall;
  float glow = 0.0;
  // пикселей на этаж: мелкое не рисуем, иначе фасад рябит
  float cpx = F / PX;
  float lod1 = smoothstep(6.0, 11.0, cpx), lod2 = step(16.0, cpx), lod3 = step(34.0, cpx);

  bool roof = face < 0.5;
  bool endF = face > 2.5;
  float mosMask = vMore.w;
  bool hasMos = endF && mosId > -0.5 && (mosMask > 2.5 || (face > 3.5 ? mosMask > 0.5 && mosMask < 1.5 : mosMask > 1.5));

  if (kind > 9.5) {
    // Земля дворов (этап 6). 0: газоны и плитка в мировых осях (перекрытые пятна совпадают без швов),
    // 1: проезд с бордюром и пунктиром, 2: спортплощадка с разметкой.
    vec2 g = vW.xz;
    if (mosId > 1.5) {
      vec2 c = p - sz * 0.5;
      float in1 = rectSd(c, vec2(0.0), sz * 0.5 - 0.35);
      col = mix(mix(cMos, cNight, 0.62), mix(cMos, cNight, 0.72), step(0.0, in1));
      float ln = min(abs(in1), min(abs(c.x), abs(length(c) - 0.95)));
      ln = min(ln, max(abs(length(vec2(abs(c.x) - sz.x * 0.5 + 0.35, c.y)) - 1.5), in1));
      col = mix(col, cMosW, lw(ln, 5.0) * (1.0 - step(0.06, in1)));
      col = mix(col, cInk, lw(min(min(p.x, sz.x - p.x), min(p.y, sz.y - p.y)), 5.0));
    } else if (mosId > 0.5) {
      float e = min(p.y, sz.y - p.y);
      col = mix(cNight, cInk, 0.6);
      col = mix(col, cMosW, fw(abs(p.y - sz.y * 0.42) - 0.05) * step(0.5, fract(p.x / 1.6)) * 0.75);
      col = mix(col, mix(cHi, cMosW, 0.4), 1.0 - smoothstep(0.16 - PX, 0.16, e));
      // свет окон лежит на асфальте косыми пятнами с переплётом
      vec2 w = vec2(p.x / 5.2 + p.y * 0.12, p.y);
      vec2 wq = vec2(fract(w.x) * 5.2, w.y);
      float spill = fw(rectSd(wq, vec2(2.0, sz.y * 0.72), vec2(0.8, 0.55))) * step(0.35, hash12(vec2(floor(w.x), seed)));
      spill *= 1.0 - fw(min(abs(wq.x - 2.0), abs(wq.y - sz.y * 0.72)) - 0.05);
      col = mix(col, mix(cWin, cNight, 0.45), spill);
    } else {
      float n = vnoise(g * 0.3 + 3.1);
      float lawn = step(0.55, n);
      col = mix(mix(cNight, cHi, 0.42), mix(cNight, cInk, 0.28), lawn);
      // край газона бордюром, внутри пучки травы тушью
      col = mix(col, mix(cHi, cMosW, 0.22), step(0.525, n) * step(n, 0.55));
      vec2 tc = floor(g / 0.7);
      vec2 tq = fract(g / 0.7) - 0.5 + (vec2(hash12(tc), hash12(tc + 7.0)) - 0.5) * 0.5;
      float tuft = fw((max(abs(tq.x) * 2.6 + tq.y, -tq.y) - 0.16) * 0.7) * step(0.6, hash12(tc + 3.0));
      col = mix(col, mix(cHi, cMos, 0.25), tuft * lawn * lod1);
      vec2 tl = abs(fract(g / 1.1) - 0.5) * 1.1;
      col = mix(col, mix(cNight, cHi, 0.12), lw(0.55 - max(tl.x, tl.y), 2.0) * (1.0 - step(0.525, n)) * lod1);
    }
    ${ie}
    return;
  } else if (kind > 5.5 && kind < 6.5) {
    // плафон фонаря: светится
    col = cWin; glow = 1.0;
  } else if (kind > 4.5 && kind < 5.5) {
    // ствол чинары: пятнистая светлая кора
    float b = vnoise(vec2(p.x * 7.0, p.y * 3.0) + seed);
    col = mix(mix(cHi, cMosW, 0.55 * lit + 0.2), cNight, step(0.55, b) * 0.7);
  } else if (kind > 6.5 && kind < 7.5) {
    // вагон метро: светлый кузов, бирюзовая полоса, лента окон с пассажирами, фары на торцах
    col = mix(mix(cHi, cMosW, 0.2), mix(cHi, cMosW, 0.62), lit);
    if (face > 0.5 && face < 2.5) {
      float cw = 0.95;
      float cx = floor(p.x / cw);
      vec2 q2 = vec2(fract(p.x / cw), (p.y - sz.y * 0.44) / (sz.y * 0.4));
      float win = fw(rectSd(q2, vec2(0.5, 0.5), vec2(0.4, 0.5)) * cw) * step(0.6, cx) * step(cx, floor(sz.x / cw) - 1.6);
      float who = vMore.y > 0.5 ? fract(cx * 0.34 + 0.1) : hash12(vec2(cx, seed + face));
      vec3 wc = (lod2 > 0.5 && uLite < 0.5) ? rider(q2, who, vMore.y, cWin, cw) : cWin;
      col = mix(col, cMos, fw(abs(p.y - sz.y * 0.26) - 0.09));
      col = mix(col, wc, win);
      glow = win;
    } else if (face > 2.5) {
      vec2 hp = vec2(abs(p.x - sz.x * 0.5) - sz.x * 0.3, p.y - sz.y * 0.28);
      float hl = fw(length(hp) - 0.11);
      float cab = fw(rectSd(p, vec2(sz.x * 0.5, sz.y * 0.66), vec2(sz.x * 0.36, sz.y * 0.16)));
      col = mix(col, mix(cNight, cInk, 0.4), cab);
      col = mix(col, cWin, hl);
      glow = hl;
    }
  } else if (kind > 8.5) {
    // мелочи двора: машины, топчан, бельё. Цвет по номеру мозаики: 0 белый, 1 бирюза, 2 окна, 3 тёмный;
    // +4 кабина машины: стёкла тёмные, крыша цветом кузова
    float pid = mod(mosId, 4.0);
    vec3 pc = pid < 0.5 ? cMosW : pid < 1.5 ? cMos : pid < 2.5 ? cWin : mix(cInk, cHi, 0.35);
    col = mix(mix(pc, cNight, 0.42), pc, roof ? 1.0 : lit);
    if (mosId > 3.5 && mosId < 7.5 && !roof) col = mix(cInk, cHi, 0.3);
    if (mosId > 7.5) {
      // кондиционер: серо-белый корпус, спереди круг вентилятора и решётка, бока в тени
      col = mix(mix(cMosW, cHi, 0.45), mix(cMosW, cHi, 0.18), roof ? 1.0 : lit);
      if (face > 0.5 && face < 2.5) {
        vec2 fc = p - vec2(sz.x * 0.36, sz.y * 0.5);
        float ring = lw(abs(length(fc) - sz.y * 0.32), 2.0);
        float blade = fw(length(fc) - sz.y * 0.3) * step(0.5, fract(atan(fc.y, fc.x) * 0.477 + boil() * 0.25));
        float grill = lw(abs(fract(p.y / (sz.y * 0.16)) - 0.5) * sz.y * 0.16, 1.2) * step(sz.x * 0.72, p.x);
        col = mix(col, mix(cInk, cHi, 0.35), max(max(ring, blade * 0.8), grill));
      }
    }
  } else if (kind > 7.5) {
    // эстакада метро и опоры: бетон в два тона, бирюзовая полоса по кромке, огни вдоль, рельсы сверху
    col = mix(mix(cNight, cHi, 0.4), mix(cNight, cHi, 0.9), lit);
    if (roof) {
      // рельсы только вблизи: вдали линии мельче пикселя рябят
      float rl = abs(abs(abs(p.y - sz.y * 0.5) - 0.78) - 0.34);
      col = mix(col, mix(cNight, cInk, 0.5), fw(abs(abs(p.y - sz.y * 0.5) - 0.78) - 0.55) * lod1);
      col = mix(col, mix(cMosW, cHi, 0.35), lw(rl, 1.4) * lod2);
    } else if (sz.y < 2.0) {
      col = mix(col, cMos, fw(abs(p.y - (sz.y - 0.24)) - 0.09));
      float dot2 = fw(length(vec2((fract(p.x / 3.0) - 0.5) * 3.0, p.y - 0.22)) - 0.09);
      col = mix(col, cWin, dot2);
      glow = dot2;
    }
  } else if (roof) {
    col = cHi;
    // парапет: внутренний бортик темнее; по кромке тёплый контровой свет
    float e = min(min(p.x, sz.x - p.x), min(p.y, sz.y - p.y));
    float big = step(kind, 1.5) + step(2.5, kind) * step(kind, 3.5);
    col = mix(col, mix(cHi, cNight, 0.45), step(0.22, e) * big);
    col = mix(col, cWin, lw(abs(e - 0.07), 2.2) * big);
  } else if (kind > 1.5 && kind < 2.5) {
    // будка на крыше: дверь со светом на одной стороне
    float door = fw(rectSd(p, vec2(sz.x * 0.5, 0.42), vec2(0.22, 0.42))) * step(face, 1.5) * step(0.8, sz.x);
    col = mix(col, cWin, door);
    glow = door;
  } else if (hasMos) {
    // мозаика на торце: плитка, швы, рамка
    vec2 lo = vec2(0.45, F * 1.15), hi = sz - vec2(0.45, F * 0.75);
    float inPanel = step(lo.x, p.x) * step(p.x, hi.x) * step(lo.y, p.y) * step(p.y, hi.y);
    float T = 0.17;
    float tilePx = T / PX;
    vec2 tc = (floor(p / T) + 0.5) * T;
    vec2 m = (tc - (lo + hi) * 0.5) / (hi.x - lo.x);
    // Мелкая плитка вдали: узор рисуется без плитки (крупный рисунок панели читается с полёта),
    // совсем далеко гаснет в бирюзу, без «штрихкода» и без серой заливки.
    vec2 mC = (p - (lo + hi) * 0.5) / (hi.x - lo.x);
    float panelPx = (hi.x - lo.x) / PX;
    float v = tilePx > 4.0 ? mosaic(m, mosId) : mix(0.22, mosaic(mC, mosId), smoothstep(10.0, 22.0, panelPx));
    float jit = hash12(floor(p / T) + seed);
    vec3 mc = mix(cMos, cMosW, v);
    mc = mix(mc, mix(cMosW, cMos, v), step(0.93, jit) * 0.5 * step(5.0, tilePx));
    mc = mix(mc, cNight, (1.0 - lit) * 0.38);
    vec2 g = abs(fract(p / T) - 0.5) * T;
    mc = mix(mc, cNight, lw(T * 0.5 - max(g.x, g.y), 1.0) * smoothstep(6.0, 12.0, tilePx) * 0.5);
    col = mix(col, mc, inPanel);
    float fr = rectSd(p, (lo + hi) * 0.5, (hi - lo) * 0.5);
    col = mix(col, cMosW, lw(abs(fr + 0.06), 2.0) * (1.0 - lit * 0.3));
    col = mix(col, cInk, lw(abs(fr), 2.5));
  } else {
    // окна
    if (uLite > 0.5) { lod2 = 0.0; lod3 = 0.0; }
    float far = step(2.5, kind);
    float nC = max(1.0, floor(sz.x / (far > 0.5 ? 1.6 : 1.25) + 0.5));
    float C = sz.x / nC;
    vec2 cell = vec2(C, F);
    vec2 id = floor(p / cell);
    vec2 q = fract(p / cell);
    float topFloor = floor(sz.y / F) - 1.0;
    vec2 hid = id + vec2(seed * 13.7 + face * 5.3, seed * 7.1);
    float h1 = hash12(hid), h2 = hash12(hid + 3.7), h3 = hash12(hid + 9.1);
    float K = (C + F) * 0.5;

    // стыки панелей
    float joint = min(abs(fract(p.y / F + 0.5) - 0.5) * F, abs(fract(p.x / (C * 2.0) + 0.5) - 0.5) * C * 2.0);
    col = mix(col, mix(wall, cNight, 0.55), lw(joint, 1.2) * (1.0 - far) * lod1 * (1.0 - step(0.22, uStreak)));

    float inside = step(id.y, topFloor) * step(0.0, id.y);
    float ground = step(id.y, 0.5) * step(kind, 2.5) * inside;
    // первый этаж: витрины, подъезды с лампой, вывески
    float shop = step(0.45, hash12(vec2(id.x, seed))) * ground;
    float gl = fw(rectSd(q, vec2(0.5, 0.4), vec2(0.42, 0.33)) * K);
    vec3 sc = mix(cWin, cNight, lw(abs(fract(q.x * 3.0) - 0.5) * C / 3.0, 1.4) * lod1);
    float door = fw(rectSd(q, vec2(0.5, 0.33), vec2(0.17, 0.33)) * K) * (ground - shop);
    float lamp = fw((length((q - vec2(0.5, 0.8)) * vec2(1.0, 1.4)) - 0.07) * K) * (ground - shop);
    col = mix(col, cMos, fw(rectSd(q, vec2(0.5, 0.88), vec2(0.46, 0.08)) * K) * shop);
    col = mix(col, sc, gl * shop);
    col = mix(col, cNight, door);
    col = mix(col, cWin, lamp);
    glow = max(gl * shop, lamp);
    col = mix(col, cInk, lw(abs(rectSd(q, vec2(0.5, 0.4), vec2(0.42, 0.33))) * K, 1.6) * shop * lod1);

    // жилые этажи
    float upper = inside * (1.0 - ground);
    // полосы вылета: окна этажей сливаются в столбцы, ближние сильнее (параллакс)
    float stk = uStreak * clamp(9.0 / length(vW - cameraPosition), 0.0, 1.0) * (1.0 - far);
    // полоса включается рывком, без полупрозрачных промежуточных кадров
    float bar = step(0.22, stk);
    vec2 sid = vec2(id.x, floor(id.y / (1.0 + floor(stk * 7.0)))) + vec2(seed * 13.7 + face * 5.3, seed * 7.1);
    float litP = vMore.z * (1.0 + 0.5 * step(id.y, 3.0));
    float on = step(mix(h1, hash12(sid + 0.5), step(0.15, stk)), litP);
    // редкие окна гаснут и загораются по времени позы
    float kk = floor(uPose * 12.0 / (3.0 + floor(h2 * 4.0)));
    on = mix(on, step(hash12(hid + kk * 1.37), 0.5), step(0.955, h3));
    // world.flash: волна от точки за uFlashDur, по одному окну (центр ячейки в мире), ступенями позы.
    // Окно, до которого дошла волна, на два кадра позы раздувается во всю ячейку, потом горит.
    float pop = 0.0;
    if (uFlash.w >= 0.0) {
      vec2 cc = (id + 0.5) * cell;
      vec3 tx = face < 2.5 ? vAx * sign(vNo.z) : -vAz * sign(vNo.x);
      vec3 wcen = vW + tx * (cc.x - p.x) + vec3(0.0, cc.y - p.y, 0.0);
      float fd = length(wcen - uFlash.xyz);
      float arr = fd / 64.0 * uFlashDur + hash12(hid + 5.5) * 0.12;
      float hitW = step(arr, uFlash.w + 1e-3) * step(fd, 64.0) * upper * (1.0 - far);
      pop = hitW * step(uFlash.w, arr + 0.16);
      on = max(on, hitW * step(h3, 0.4));
    }
    vec2 wh = far > 0.5 ? vec2(0.28, 0.25) : vec2(0.33, 0.3);
    wh = mix(wh, vec2(0.42, 0.4), pop);
    // чем быстрее, тем уже и длиннее полоса (ступенями по скорости, без плавного перехода)
    float thin = floor(clamp((stk - 0.22) / 0.5, 0.0, 1.0) * 3.0) / 3.0;
    wh = vec2(wh.x * (1.0 - bar * (0.3 + 0.45 * thin)), mix(wh.y, 0.56, bar));
    float wsd = rectSd(q, vec2(0.5, 0.52), wh) * K;
    vec2 wq = (q - vec2(0.5, 0.52) + wh) / (2.0 * wh);
    float wk = K * 2.0 * (wh.x + wh.y) * 0.5;
    vec3 lc = mix(cWin, cMos, step(h2, 0.12));
    lc = mix(lc, cWin, pop);
    vec3 lwc = (far > 0.5 || lod2 < 0.5 || bar > 0.01 || pop > 0.5) ? lc : story(wq, h3, lc, lod3, wk);
    lwc = mix(lwc, cNight, lw(min(abs(wq.x - 0.5) * wh.x * 2.0 * C, abs(wq.y - 0.62) * wh.y * 2.0 * F), 1.3) * (1.0 - far) * lod1 * (1.0 - bar) * (1.0 - pop));
    vec3 dwc = mix(cNight, cInk, 0.45);
    dwc = mix(dwc, cHi, fw((abs(wq.x + wq.y * 0.7 - 0.55 - h2 * 0.5) - 0.045) * wk) * step(0.45, h3) * (1.0 - far) * lod2 * (1.0 - bar));
    vec3 wc = mix(dwc, lwc, on);
    float inW = fw(wsd) * upper;
    col = mix(col, wc, inW);
    glow = max(glow, inW * on);
    col = mix(col, cInk, lw(abs(wsd), 1.4) * (1.0 - far) * lod1 * upper);

    // Падение: окна летят рваными штрихами разной длины с промежутками. Каждый этаж колонки горит
    // или нет по зерну, горящие подряд сливаются в штрих, концы срезаны наискось. Колонки сдвинуты
    // по высоте и вздрагивают с позой (12 к/с): концы не на одной линии. В промежутках видны
    // перекрытия: светлая кромка и тень под ней, они едут вместе со стеной и дают скорость.
    if (bar > 0.5 && upper > 0.5) {
      float bo = floor(uPose * 12.0);
      float yoff = (hash12(vec2(id.x, seed + 3.3)) + 0.35 * hash12(vec2(id.x, bo + seed))) * F;
      float ry = (p.y + yoff) / F;
      vec2 rid = vec2(id.x, floor(ry)) + vec2(seed * 13.7 + face * 5.3, seed * 7.1);
      float rq = fract(ry);
      float pr = 0.4 + 0.3 * vMore.z;
      float onR = step(hash12(rid + 0.5), pr);
      float upR = step(hash12(rid + vec2(0.0, 1.0) + 0.5), pr);
      float dnR = step(hash12(rid - vec2(0.0, 1.0) + 0.5), pr);
      float cut = min(1.0, (1.0 - upR) * step(0.62 + 0.18 * q.x, rq) + (1.0 - dnR) * step(rq, 0.1 + 0.18 * (1.0 - q.x)));
      float dash = onR * (1.0 - cut) * fw(abs(q.x - 0.5) * C - C * (0.3 - 0.12 * thin));
      float fy = fract(p.y / F) * F;
      vec3 base = mix(wall, mix(cHi, cMosW, 0.3), fw(fy - 0.11));
      base = mix(base, mix(cNight, cInk, 0.5), fw(abs(fy - 0.17) - 0.06));
      vec3 dc = mix(cWin, cMos, step(hash12(rid + 3.7), 0.14));
      col = mix(base, dc, dash);
      glow = dash;
    }
    // Высокий фасад (стена A, башня B): узкие мозаичные простенки через восемь колонок окон, на всю
    // высоту, приглушённые (главная точка кадра дракон). При падении остаются чёткими и едут со стеной.
    if (sz.y > 20.0 && face > 0.5 && face < 2.5 && mosId > -0.5 && upper > 0.5) {
      float grp = floor(id.x / 9.0);
      float px = p.x - grp * 9.0 * C - C * 4.1;
      if (px > 0.0 && px < C * 0.8) {
        vec2 mm = vec2(px / (C * 0.8) - 0.5, fract(p.y / (1.3 * C) + grp * 0.37) - 0.5);
        float v = mosaic(mm, mosId);
        vec3 mc = mix(cMos, cMosW, v * 0.8);
        mc = mix(mc, cNight, 0.35 + (1.0 - lit) * 0.3);
        mc = mix(mc, cInk, lw(min(px, C * 0.8 - px), 2.2));
        col = mc;
        glow = 0.0;
      }
    }
    // балкон: бортик с прутьями, иногда бельё
    float bal = step(hash12(vec2(floor(id.x * 0.5), seed + 1.0)), vMore.x) * (1.0 - far) * upper * (1.0 - bar) * (1.0 - uLite) * (1.0 - pop);
    float rail = rectSd(q, vec2(0.5, 0.16), vec2(0.47, 0.16)) * K;
    vec3 rc = mix(wall, cMosW, 0.22);
    rc = mix(rc, mix(wall, cNight, 0.5), lw(abs(fract(q.x * 7.0) - 0.5) * C / 7.0, 1.0) * lod3);
    col = mix(col, rc, fw(rail) * bal);
    col = mix(col, cInk, lw(abs(rail), 1.6) * lod1 * bal);
    float lnd = step(0.8, h2) * fw(rectSd(q, vec2(0.3 + h1 * 0.4, 0.4), vec2(0.07, 0.09)) * K) * lod2 * bal;
    col = mix(col, mix(cMosW, cMos, step(0.9, h2)), lnd);

    // издалека (меньше 2.5 px на этаж) окна сливаются в тёплый тон стены: без ряби
    float avg = 1.0 - smoothstep(1.2, 2.5, cpx);
    col = mix(col, mix(wall, cWin, vMore.z * 0.6), avg * inside);
    glow = mix(glow, vMore.z * 0.6, avg);

    // панджара: солнцезащитная решётка ташкентского модернизма поверх фасада
    vec2 r = p * vec2(1.25, 1.0 / F);
    float dd = min(abs(fract(r.x + r.y) - 0.5), abs(fract(r.x - r.y) - 0.5));
    // вдали решётка мельче своей линии: гаснет, иначе фасад заливается серым
    float scr = lw(dd * 0.8, 2.6 + 1.2 * lit) * step(0.5, vMore.y) * step(0.5, id.y) * (1.0 - pop) * smoothstep(7.0, 13.0, 0.8 / PX);
    col = mix(col, mix(cMosW, cHi, 0.35 + 0.4 * (1.0 - lit)), scr);
    glow *= 1.0 - scr;
  }

  // контур по рёбрам: толщина гуляет вдоль ребра, кипит с позой
  vec2 e2 = min(p, sz - p);
  float ed = min(e2.x, e2.y);
  float wob = 0.65 + 0.7 * vnoise(vec2((p.x + p.y) * 0.9 + seed, boil() * 0.37));
  float w = (kind > 2.5 && kind < 3.5 ? 1.6 : kind > 4.5 && kind < 5.5 ? 1.5 : kind > 6.5 ? 2.4 : 3.4) * wob;
  col = mix(col, cInk, lw(ed, w) * (1.0 - step(5.5, kind) * step(kind, 6.5)));

  col = mix(col, cHi, haze * (1.0 - glow * 0.75));
  ${ie}
}
`;function ae(e){return new r({uniforms:O(e),vertexShader:k,fragmentShader:A})}var oe=`
attribute vec4 aInfo;
varying vec3 vN, vV, vO, vW;
varying float vHaze;
void main() {
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vec4 mv = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
  vV = mv.xyz;
  vO = position + aInfo.x;
  vHaze = aInfo.z;
  vN = normalize(mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  gl_Position = projectionMatrix * mv;
}
`,se=`
${re}
varying vec3 vN, vV, vO, vW;
varying float vHaze;
void main() {
  if (outside(vW)) discard;
  vec3 N = normalize(vN), V = normalize(-vV);
  vec3 L = normalize((viewMatrix * vec4(uKey, 0.0)).xyz);
  // граница света рваная: листва гроздьями
  float ndl = dot(N, L) + (vnoise(vO.xz * 3.0 + vO.y * 2.0) - 0.5) * 0.7;
  float aa = fwidth(ndl) * 0.75;
  float lit = smoothstep(0.15 - aa, 0.15 + aa, ndl);
  vec3 col = mix(mix(cNight, cInk, 0.35), cHi, lit);
  // гроздья листвы: тёмные пятна с чётким краем и в свету
  float cl = vnoise(vO.xz * 2.4 + vO.y * 1.7);
  float ca = fwidth(cl) * 0.75;
  col = mix(col, mix(cNight, cInk, 0.2), smoothstep(0.64 - ca, 0.64 + ca, cl) * lit);
  float fres = 1.0 - max(dot(N, V), 0.0);
  float back = max(dot(-V, L), 0.0) * 0.5 + 0.5;
  float r = fres * back, ra = fwidth(r) * 0.75;
  col = mix(col, cMos, smoothstep(0.6 - ra, 0.6 + ra, r));
  col = mix(col, cHi, vHaze);
  ${ie}
}
`,j=`
uniform float uWidth;
uniform vec2 uRes;
uniform float uPose;
varying vec3 vW;
${te}
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  vec4 wp = m * vec4(position, 1.0);
  vW = wp.xyz;
  vec4 clip = projectionMatrix * viewMatrix * wp;
  vec3 nV = normalize(mat3(viewMatrix) * mat3(m) * normal);
  vec2 nC = (projectionMatrix * vec4(nV, 0.0)).xy;
  float len = length(nC);
  nC = len > 1e-5 ? nC / len : vec2(0.0);
  float w = uWidth * (0.7 + 0.6 * vnoise(position.xy * 3.1 + position.z * 2.3 + floor(uPose * 12.0) * 0.37));
  clip.xy += nC * w * (uRes.y / 1920.0) * 2.0 / uRes * clip.w;
  gl_Position = clip;
}
`;function ce(e,t,n=`cInk`){return new r({side:1,uniforms:{...O(e),uWidth:{value:t}},vertexShader:j,fragmentShader:`${re}
varying vec3 vW;
void main() { if (outside(vW)) discard; vec3 col = ${n}; ${ie} }`})}var M=`
varying vec3 vN, vV, vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vV = mv.xyz;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;function le(e,t){let n=(t.bands??[]).concat([1e4,1e4,1e4,1e4]).slice(0,4);return new r({uniforms:{...O(e),uCenter:{value:t.center},uHaze:{value:t.haze},uTile:{value:+!!t.tile},uBands:{value:new i(...n)},uTop:{value:t.top??1e4}},vertexShader:M,fragmentShader:`
      ${re}
      uniform float uHaze, uTile, uTop;
      uniform vec4 uBands;
      uniform vec3 uCenter;
      varying vec3 vN, vV, vW;
      void main() {
        if (outside(vW)) discard;
        vec3 N = normalize(vN), V = normalize(-vV);
        vec3 L = normalize((viewMatrix * vec4(uKey, 0.0)).xyz);
        float ndl = dot(N, L), aa = fwidth(ndl) * 0.75;
        float lit = smoothstep(0.1 - aa, 0.1 + aa, ndl);
        // силуэт темнее ночи: читается на зареве у горизонта
        vec3 col = mix(mix(cNight, cInk, 0.55), cNight, lit);
        vec2 rc = vW.xz - uCenter.xz;
        float ang = atan(rc.y, rc.x) * 0.15915494;
        if (uTile > 0.5) {
          // бирюза с белыми рёбрами: купол и пояс изразцов
          col = mix(mix(cMos, cNight, 0.45), cMos, lit);
          col = mix(col, cMosW, inkLine(abs(fract(ang * 16.0) - 0.5) * length(rc) * 0.39, 1.6));
        }
        float glow = 0.0;
        for (int i = 0; i < 4; i++) {
          float b = step(abs(vW.y - uBands[i]), 0.35);
          float win = step(0.35, fract(ang * 24.0));
          col = mix(col, mix(cNight, cWin, win), b);
          glow = max(glow, b * win);
        }
        // сигнальный огонь на вершине: горит полсекунды через полсекунды
        float beacon = step(uTop - 0.6, vW.y) * step(0.5, fract(floor(uPose * 12.0) / 12.0));
        col = mix(col, cWin, beacon);
        glow = max(glow, beacon);
        float fres = 1.0 - max(dot(N, V), 0.0);
        float r = fres * (max(dot(-V, L), 0.0) * 0.5 + 0.5), ra = fwidth(r) * 0.75;
        col = mix(col, cWin, smoothstep(0.62 - ra, 0.62 + ra, r) * (1.0 - glow));
        col = mix(col, cHi, uHaze * (1.0 - glow * 0.7));
        ${ie}
      }
    `})}var ue=14,de=27;function et(e,i){let{rnd:a,quality:c}=i,l=[],u=(e,t,n,r)=>{if(!i.free(e,t,n*2.2))return;let o=14+a()*3,s=c===2?6+(a()*4|0):c===1?5:3,u=a()*Math.PI,d=Math.cos(u),f=Math.sin(u),p=n*2.8;for(let i=0;i<s;i++){let c=(i/(s-1)-.5)*p+(a()-.5)*n*.5,u=(a()-.5)*n*.9,m=Math.max(0,1-Math.abs(c)/(p*.62)),h=n*(.42+.58*m)*(.85+a()*.3);l.push({u:e+d*c-f*u,v:t+f*c+d*u,y:o+h*(.15+.45*m),r:h,base:o,haze:r})}l.push({u:e+(a()-.5)*n*.4,v:t+(a()-.5)*n*.4,y:o+n*.95,r:n*.72,base:o,haze:r})},[d,p]=i.center,m=c===2?58:c===1?40:22;for(let e=0;e<m;e++){let e=a()*Math.PI*2,t=70+a()**.55*260,n=(4.5+a()*4.5)*(1+t/260);u(d+Math.cos(e)*t,p+Math.sin(e)*t,n,t>210?.4:t>130?.2:0)}for(let[e,t]of i.banks)u(e+(a()-.5)*8,t+(a()-.5)*8,8+a()*3,0);let h=x(c===0?10:14,c===0?7:9,.13,.06),g=new Float32Array(l.length*4),_=new f(h,function(e){return new r({uniforms:O(e),vertexShader:`
      attribute vec4 aCloud;   // низ облака (y мира), зерно, дымка
      varying vec3 vN, vW, vO;
      varying float vHaze, vBase;
      void main() {
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        // плоское дно: всё ниже основания ложится на него
        w.y = max(w.y, aCloud.x);
        vN = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * (normal / (sc * sc))));
        vW = w.xyz;
        vO = position * 1.6 + aCloud.y;
        vHaze = aCloud.z;
        vBase = aCloud.x;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      ${re}
      varying vec3 vN, vW, vO;
      varying float vHaze, vBase;
      void main() {
        if (outside(vW)) discard;
        vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
        vec3 M = moonDir();
        float bot = step(vW.y, vBase + 0.06);
        // граница света рваная: клубы
        float ndl = dot(N, M) + (vnoise(vO.xz * 0.9 + vO.y * 0.7) - 0.5) * 0.6;
        float aa = fwidth(ndl) * 0.75;
        float lit = smoothstep(0.05 - aa, 0.05 + aa, ndl) * (1.0 - bot);
        vec3 shade = mix(cNight, cHi, 0.6);
        vec3 col = mix(shade, mix(cHi, cMosW, 0.45), lit);
        float n2 = vnoise(vO.xz * 1.6 - vO.y * 1.2 + 3.0);
        float a2 = fwidth(n2) * 0.75;
        col = mix(col, mix(cNight, cHi, 0.36), smoothstep(0.62 - a2, 0.62 + a2, n2) * (1.0 - lit) * (1.0 - bot));
        // дно тёмное, по нижней кромке тонкая тёплая полоса: свет города снизу
        col = mix(col, mix(cNight, cHi, 0.34), bot);
        float lip = step(vW.y, vBase + 0.45) * (1.0 - bot) * step(N.y, 0.25);
        col = mix(col, mix(cWin, cMosW, 0.35), lip);
        float fres = 1.0 - max(dot(N, V), 0.0);
        float r = fres * (max(dot(-V, M), 0.0) * 0.7 + 0.3), ra = fwidth(r) * 0.75;
        col = mix(col, cMosW, smoothstep(0.72 - ra, 0.72 + ra, r) * (1.0 - bot));
        col = mix(col, mix(cNight, cHi, 0.5), vHaze);
        ${ie}
      }
    `})}(e),l.length),v=new t,y=new s,b=new n,ee=new n;return l.forEach((e,t)=>{v.compose(b.set(i.side*e.v,e.y,e.u),y.identity(),ee.set(e.r*1.2,e.r*.92,e.r*1.05)),_.setMatrixAt(t,v),g.set([e.base,t*7.3%61,e.haze,0],t*4)}),h.setAttribute(`aCloud`,new o(g,4)),_.frustumCulled=!1,_.name=`clouds`,_}var tt=6.5-85/24;function nt(e){let[t,n]=e.dir,r=n*e.side,i=-t*e.side;return{toLocal:a=>{let o=a[0]-e.head[0],s=a[2]-e.head[2];return[o*t+s*n,o*r+s*i,a[1]]},toWorld:(a,o,s)=>[e.head[0]+t*a+r*o,s,e.head[2]+n*a+i*o]}}function N(e){let{toLocal:t,toWorld:n}=nt(e),r=t(e.dive(tt)),i=t(e.dive(tt-1/60)),a=r[0],o=[[0,r[0],r[1],r[2]],[.3,a+.5,6.5,-39.8],[.55,a-.5,16,-39.2],[.85,a+1.5,22.5,-33],[1.35,a+10,29,-23],[2,a+26,39,-13],[2.6,a+44,47,-8]],s=o.length,c=[];for(let e=0;e<s;e++){if(e===0){c.push([(r[0]-i[0])*60,(r[1]-i[1])*60,(r[2]-i[2])*60]);continue}let t=o[Math.max(0,e-1)],n=o[Math.min(s-1,e+1)],a=n[0]-t[0];c.push([(n[1]-t[1])/a,(n[2]-t[2])/a,e===s-1?0:(n[3]-t[3])/a])}let l=o[s-1],u=c[s-1],d=Math.hypot(u[0],u[1]),f=u[0]/d,p=u[1]/d,m=p*l[1]-f*l[2]>=0?1:-1,h=-p*m,g=f*m,_=l[1]+h*78,v=l[2]+g*78,y=Math.atan2(l[2]-v,l[1]-_),b=d/78*m;return e=>{if(e>=l[0]){let t=e-l[0],r=y+b*t,i=l[3]+3*(1-Math.cos(t*.45))-1.5*Math.sin(t*.17)*Math.min(1,t*.3);return n(_+Math.cos(r)*78,v+Math.sin(r)*78,i)}let t=0;for(;t<s-2&&e>o[t+1][0];)t++;let r=o[t],i=o[t+1],a=i[0]-r[0],u=Math.max(0,Math.min(1,(e-r[0])/a)),d=u*u,f=d*u,p=2*f-3*d+1,m=f-2*d+u,h=-2*f+3*d,g=f-d,x=c[t],ee=c[t+1],S=e=>p*r[e+1]+m*a*x[e]+h*i[e+1]+g*a*ee[e];return n(S(0),S(1),S(2))}}var P=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function rt(e,r,i,a,s,p){let m=new c;m.name=`wind`;let h=[],g=(e,t)=>(h.push({kind:e,mos:t,seed:h.length*7+3}),h.length-1),_=i.lines.map(e=>({l:e,rope:[g(9,3),g(9,3)],items:e.items.map(e=>g(9,e[3]))})),v=i.antennas.map(e=>({a:e,ids:[g(2,0),g(2,0),g(2,0)]})),y=a===2?10:a===1?6:0,x=i.leaves.map((e,t)=>({c:e,ids:Array.from({length:y},(e,n)=>g(9,P(t,n)<.7?3:1))})),S=i.papers.map(e=>({p:e,id:g(9,0)})),C=s?Array.from({length:s.cars},()=>g(7,-1)):[],w=i.cats.map(()=>[g(6,0),g(6,0)]),T=new l(1,1,1),te=Math.max(1,h.length),E=new Float32Array(te*4),D=new Float32Array(te*4);h.forEach((e,t)=>{E.set([e.seed%97,e.kind,0,e.mos],t*4),D.set([0,+(e.kind===7&&t-C[0]<=2),1,0],t*4)}),T.setAttribute(`aInfo`,new o(E,4)),T.setAttribute(`aMore`,new o(D,4));let ne=ae(e),O=new f(T,ne,te);O.instanceMatrix.setUsage(u);let re=new t().makeScale(0,0,0);for(let e=0;e<te;e++)O.setMatrixAt(e,re);O.frustumCulled=!1,m.add(O);let ie=[ne],k=[T],A=le(e,{haze:0,center:new n}),oe=ce(e,7,`cWin`);ie.push(A,oe);let se=ee(12,8),j=b([.055,0,.001,.13],6);k.push(se,j);let M=(e,t,n,r,i=0)=>{let a=new c;return a.position.set(...n),a.rotation.z=i,a.add(new d(e,A),new d(e,oe)),a.scale.set(...r),t.add(a),a},ue=i.cats.map(([e,t,i,a,o])=>{let s=new c;s.position.set(r*t,i,e);let l=new n(r*Math.sin(a),0,Math.cos(a));s.rotation.y=Math.atan2(-l.z,l.x);let u=new c;s.add(u),M(se,u,[-.06,.14,0],[.2,.15,.15]),M(se,u,[.08,.22,0],[.11,.17,.12],-.4);let d=new c;d.position.set(-.22,.06,0),u.add(d),M(se,d,[0,0,.1],[.12,.03,.03],0);let f=M(se,d,[.14,.03,.17],[.09,.028,.028],.5),p=new c;return p.position.set(.12,.42,0),u.add(p),M(se,p,[0,0,0],[.1,.085,.105]),M(se,p,[.1,-.03,0],[.055,.036,.045]),M(j,p,[.01,.055,.055],[1,1,1],-.15),M(j,p,[.01,.055,-.055],[1,1,1],-.15),m.add(s),{root:s,head:p,body:u,tip:f,tp:o,yaw:0,k:-1}}),de=new t,et=new n,tt=new n,nt=new n,N=new n,rt=new n,it=new t().makeScale(0,0,0),F=(e,t,n,i)=>e.set(r*n,i,t),I=(e,t,n,r,i,a,o)=>{et.copy(n).normalize(),nt.crossVectors(et,r),nt.lengthSq()<1e-8&&nt.set(0,0,1).cross(et),nt.normalize(),tt.crossVectors(nt,et).normalize(),de.makeBasis(et.multiplyScalar(i),tt.multiplyScalar(a),nt.multiplyScalar(o)).setPosition(t),O.setMatrixAt(e,de)},L=e=>O.setMatrixAt(e,it),R=new n(0,1,0),at=new n,ot=new n,st=new n,z=(e,t,n,r,i,a)=>{let o=(1-Math.exp(-1.1*n))/1.1,s=1.5+2.5*P(i,1),c=(P(i,2)<.5?-1:1)*(3.5+3*P(i,9)),l=t[0]+(r[0]*s-r[1]*c)*o,u=t[1]+(r[1]*s+r[0]*c)*o,d=t[2]+a*o*(1.2+P(i,3))-.25*n*n+.25*Math.sin(n*5+i);return F(e,l,u,d)},B=(e,t,n)=>e.set(Math.sin(t*(3+4*P(n,4))+n),Math.cos(t*(2+3*P(n,5))+n*2),Math.sin(t*2.3+n*3)).normalize();return{group:m,update(e,t,r,i){let a=e.t,o=e.poseT,c=F(rt,t.x,t.y,t.z).clone();for(let{l:e,rope:t,items:i}of _){let s=a-e.t,l=F(new n,...e.a),u=F(new n,...e.b),d=l.clone().add(u).multiplyScalar(.5),f=l.distanceTo(u)/2,p=u.clone().sub(l).normalize(),m=c.distanceTo(d),h=Math.max(0,1-m/9);if(s<0){for(let e=0;e<2;e++){let n=(e?u:l).clone().lerp(d,.5).add(N.set(0,-.08,0));I(t[e],n,p,R,f,.05,.05)}i.forEach((t,r)=>{let[i,a,s]=e.items[r],c=t,d=.08*Math.sin(o*2.1+c)+h*h*.9*Math.sin(o*9+c),f=l.clone().lerp(u,i).add(N.set(0,-.1-.12*Math.sin(Math.PI*i),0)),m=new n(0,-1,0).applyAxisAngle(p,d);I(t,f.clone().addScaledVector(m,s/2),p,m.clone().negate(),a,s,.04)});continue}let g=Math.min(1.45,6*s*s+2.2*s);for(let e=0;e<2;e++){let n=e?u:l;at.copy(d).sub(n).setY(0).normalize(),ot.copy(at).multiplyScalar(Math.cos(g)).addScaledVector(R,-Math.sin(g)),I(t[e],n.clone().addScaledVector(ot,f/2),ot,R,f,.05,.05)}let _=r(e.t);i.forEach((t,n)=>{let[r,i,a]=e.items[n],c=s-r*.12;if(c>2.6)return L(t);let l=e.a.map((t,n)=>t+(e.b[n]-t)*r);l[2]-=a/2,z(N,l,Math.max(0,c),_,t,3),I(t,N,B(st,o,t),R,i,a,.04)})}for(let{a:e,ids:t}of v){let[i,s,l,u,d]=e,f=F(new n,i,s,l),p=f.clone().add(N.set(0,u,0)),m=c.distanceTo(p),h=a-d,g=r(d),_=Math.max(0,1-m/7),v=.45*_*_;h>0&&(v+=.32*Math.exp(-1.8*h)*Math.sin(10*h)),F(at,g[0],g[1],0);let y=new n().crossVectors(R,at).normalize(),b=R.clone().applyAxisAngle(y,-v*(.8+.4*Math.sin(o*6+i)));I(t[0],f.clone().addScaledVector(b,u/2),b,at,u,.07,.07);let x=new n(Math.cos(i*3.1),0,Math.sin(i*3.1));for(let e=1;e<3;e++){let n=f.clone().addScaledVector(b,u*(.62+.24*e));I(t[e],n,x,b,1.25-e*.3,.045,.045)}}for(let{c:e,ids:t}of x){let[n,i,s,c,l]=e,u=a-l,d=r(l);t.forEach((e,t)=>{let r=u-P(e,6)*.25;if(r<0||r>3.5)return L(e);let a=P(e,7)*Math.PI*2,l=[n+Math.cos(a)*c*.7,i+Math.sin(a)*c*.7,s+(P(e,8)-.3)*c];z(N,l,r,d,e,1.6),I(e,N,B(st,o,e),R,.24,.03,.17)})}for(let{p:e,id:t}of S){let[n,i,s]=e,c=a-s-.1;c<0?I(t,F(N,n,i,p+.03),F(st,Math.cos(n),Math.sin(n),0),R,.62,.02,.46):c>5?L(t):(z(N,[n,i,p+.03],c,r(s),t,4.5),I(t,N,B(st,o*.7,t),R,.62,.02,.46))}s&&C.forEach((e,t)=>{let n=s.at(a,(t+.5)*s.step);if(!n)return L(e);let[r,i,o,c]=n,l=r-c*s.lane,u=i+o*s.lane;I(e,F(N,l,u,s.y+.9),F(st,o,c,0),R,s.step-.3,1.7,1.45)}),ue.forEach((e,t)=>{let r=Math.floor(o*12+1e-6);e.root.updateMatrixWorld();let a=e.root.worldToLocal(m.localToWorld(c.clone())),s=a.length();if(r!==e.k){e.k=r;let t=e.root.worldToLocal(m.localToWorld(F(new n,i.x,i.y,i.z))),a=Math.atan2(-t.z,t.x);e.yaw=Math.max(-2,Math.min(2,a))}e.head.rotation.set(0,e.yaw,Math.max(-.5,Math.min(.6,Math.atan2(a.y-.42,Math.hypot(a.x,a.z)))));let l=Math.max(0,1-s/5);e.body.scale.set(1,1+.18*l,1),e.tip.rotation.z=.5+.9*l+.2*Math.sin(o*5+t),e.head.updateMatrixWorld();let[u,d]=w[t];for(let[t,r]of[[u,.042],[d,-.042]]){let i=new n(.098,.014,r*1.1).applyMatrix4(e.head.matrixWorld);m.worldToLocal(i);let a=new n(1,0,0).transformDirection(e.head.matrixWorld);I(t,i,a,R,.03,.036,.04)}}),O.instanceMatrix.needsUpdate=!0},dispose(){for(let e of k)e.dispose();for(let e of ie)e.dispose();O.dispose()}}}var it=e({CITY_GROUND:()=>-42,CLOUD_BASE:()=>14,CLOUD_TOP:()=>27,FLOOR:()=>I,ROUTE_MARGIN:()=>nn,chaseSide:()=>cn,createCityChunk:()=>an,warmCityMaterials:()=>sn}),F=-42,I=1.1,L=-42,R=I,at=.5,ot=.875,st=3.2,z=4,B=30,ct=26,lt=36,V=.04,ut=84,dt=_-6.5,en=2.4,tn=2.2,nn=.9,rn=13;function an(e){let u=e.side??1,[_,C]=e.dir,w=e.quality,T={uPose:{value:0},uSide:{value:u},uStreak:{value:0},uHole:{value:new n(e.head[0],e.head[2],e.portal??3)},uFlash:{value:new i(0,0,0,-1)},uFlashDur:{value:.5},uLite:{value:+(w<2)}},te=e.portal??3,E=m(e.seed*7919+1013>>>0),D=new c;D.name=`city`,D.position.set(e.head[0],0,e.head[2]),D.rotation.y=Math.atan2(_,C);let k=[C,-_],A=t=>{let n=t[0]-e.head[0],r=t[2]-e.head[2];return[n*_+r*C,(n*k[0]+r*k[1])*u,t[1]]},j=(t,n,r)=>[e.head[0]+_*t+k[0]*u*n,r,e.head[2]+C*t+k[1]*u*n],M=e.diveHead??(t=>{let n=12*p(t/at),r=Math.sin(n*.9)*.45*Math.min(1,n*.5),i=n*.28;return[e.head[0]+_*i-k[0]*r,-.3-n*.96,e.head[2]+C*i-k[1]*r]}),ue=0,de=0,nt=0,P=0;for(let e=0;e<=96;e++){let[t,n]=A(M(e/96*st));ue=Math.min(ue,t),de=Math.max(de,t),nt=Math.min(nt,n),P=Math.max(P,n)}let it=A(M(ot))[0],F=e.diveHead!==void 0&&Math.hypot(...[0,1,2].map(e=>M(3.9583333333333335)[e]-M(2.9583333333333335)[e]))>1,I=e.flightHead??(F?e=>M(2.9583333333333335+e):N({head:e.head,dir:e.dir,side:u,dive:M})),an=[];for(let e=0;e*V<=lt;e++)an.push(A(I(e*V)));let sn=e=>an[Math.min(an.length-1,Math.round(e/V))],cn=(e,t,n=0,r=lt)=>{let i=1/0;for(let a=Math.round(n/V);a<=Math.min(an.length-1,Math.round(r/V));a++)i=Math.min(i,Math.hypot(an[a][0]-e,an[a][1]-t));return i},H=e.route??h({head:e.head,dir:e.dir,side:u,seed:e.seed,flight:I}),U=v(H),ln=new n,W=[],un=[];for(let e=0;e*V<=ut;e++){let t=e*V;t<dt-1e-9?(W.push(A(I(t))),un.push(0)):(H.at(6.5+t,ln),W.push(A([ln.x,ln.y,ln.z])),un.push(H.corridor(6.5+t)+nn))}let dn=(e,t)=>{let n=1/0;for(let r of W)n=Math.min(n,Math.abs(r[0]-e)+Math.abs(r[1]-t)<n*1.5?Math.hypot(r[0]-e,r[1]-t):n);return n},er=W.map((e,t)=>t*V>7.9&&t*V<46&&e[2]<-18),tr=new Map,nr=(e,t)=>(e+2048)*4096+(t+2048);W.forEach(([e,t],n)=>{let r=nr(Math.floor(e/12),Math.floor(t/12)),i=tr.get(r);i||tr.set(r,i=[]),i.push(n)});let rr=(e,t,n,r)=>{for(let i=Math.floor((e-n)/12);i<=Math.floor((e+n)/12);i++)for(let e=Math.floor((t-n)/12);e<=Math.floor((t+n)/12);e++){let t=tr.get(nr(i,e));if(t)for(let e of t)r(e)}},ir=(e,t,n)=>{let r=Math.cos(e.a),i=Math.sin(e.a),a=t-e.u,o=n-e.v;return Math.hypot(Math.max(0,Math.abs(a*r+o*i)-e.L/2),Math.max(0,Math.abs(-a*i+o*r)-e.W/2))},G=new n,ar=e=>{H.at(e,ln),H.tangent(e,G);let[t,n,r]=A([ln.x,ln.y,ln.z]),i=G.x*_+G.z*C,a=(G.x*k[0]+G.z*k[1])*u,o=Math.hypot(i,a)||1;return i/=o,a/=o,[t,n,r,i,a]},or=(e,t,n,r,i)=>{let a=1/0,o=r;for(let s=Math.max(0,Math.round((r-6.5)/V));s<=Math.min(W.length-1,Math.round((i-6.5)/V));s++){let r=W[s],i=Math.hypot(r[0]-e,r[1]-t,(r[2]-n)*.7);i<a&&([a,o]=[i,6.5+s*V])}return o},sr=0,cr=0;for(let e of W)sr+=e[0]/W.length,cr+=e[1]/W.length;let lr=[sr*.5,cr*.5],ur=[],dr=[],ei=[],ti=(e,t,n)=>ei.some(([r,i,a])=>Math.hypot(e-r,t-i)<a+n),ni=[],ri=(e,t,n)=>{if(Math.hypot(e.u-t.u,e.v-t.v)>(Math.hypot(e.L,e.W)+Math.hypot(t.L,t.W))/2+n)return!1;for(let r of[e,t]){let i=[Math.cos(r.a),Math.sin(r.a)];for(let[r,a]of[i,[-i[1],i[0]]]){let i=e=>{let t=e.u*r+e.v*a,n=Math.cos(e.a),i=Math.sin(e.a),o=Math.abs(n*r+i*a)*e.L/2+Math.abs(-i*r+n*a)*e.W/2;return[t-o,t+o]},[o,s]=i(e),[c,l]=i(t);if(s+n<c||l+n<o)return!1}}return!0},ii=e=>ni.some(t=>t!==e&&ri(e,t,.6)),ai=e=>{let t=!1;return rr(e.u,e.v,Math.hypot(e.L,e.W)/2+rn,n=>{!t&&er[n]&&ir(e,W[n][0],W[n][1])<rn&&(t=!0)}),t},oi=!1,si=!1,ci=e=>{if(e.keep)return e;let t=e.y0+e.H,n=t,r=!1;if(rr(e.u,e.v,Math.hypot(e.L,e.W)/2+10,t=>{if(r)return;let[i,a,o]=W[t],s=un[t],c=ir(e,i,a);if(s===0){c<=tn&&o-en<n&&(n=o-en);return}if(c>=s)return;let l=Math.sqrt(s*s-c*c);e.y0>o+l||n<=o-l||(e.band||e.y0>-41.99?r=!0:n=o-l)}),r)return null;if(n>=t)return e;let i=e.kind<=1,a=i?Math.floor((n-e.y0)/R)*R:n-e.y0;return a<(i?R*2:.5)?null:(e.H=a,e)},K=e=>{let t={y0:L,a:0,kind:0,haze:0,mos:-1,ends:0,balc:.3,screen:0,lit:.42,...e};oi&&(t.res=!0),si&&(t.band=!0);let n=t.kind===10;if(!t.keep&&!n){let e=Math.max(t.L,t.W)*.5;if(t.kind!==8&&ti(t.u,t.v,e)||t.y0<=-41.99&&ii(t)||!t.band&&!t.res&&ai(t))return null}let r=ci(t);return r?(ur.push(r),(r.band||r.kind===8)&&!n&&r.y0<=-41.99&&r.kind!==2&&ni.push(r),r):null},q=(e,t)=>{if(!e)return;let n=e.y0+e.H,r=e.L>8?2:1,i=Math.cos(e.a),a=Math.sin(e.a);for(let o=0;o<r;o++){let s=(r===1?0:(o/(r-1)-.5)*.6)*e.L+(t()-.5)*.8;K({u:e.u+i*s,v:e.v+a*s,y0:n,L:1.6,H:1.1,W:1.4,a:e.a,kind:2,haze:e.haze})}if(t()<.6){let r=(t()-.5)*e.L*.7;K({u:e.u+i*r+.4,v:e.v+a*r,y0:n,L:.09,H:1.6+t()*2.2,W:.09,kind:2,haze:e.haze})}},J={lines:[],antennas:[],leaves:[],papers:[],cats:[]},Y=(e,t,n,r=1,i=0,a=!1)=>{let o=(6.5+n()*2.5)*r,s=(2.4+n()*1)*r,c=n()*3,l={u:e,v:t,y0:L,L:s*1.6,H:o,W:s*1.6,a:0,kind:5,haze:i,mos:-1,ends:0,balc:0,screen:0,lit:0};if(ti(e,t,s*.4)||ii(l)||!a&&!oi&&ai(l))return;let u=L+o*.72,d=!1;if(rr(e,t,s*1.4+10,n=>{let[r,i,a]=W[n],c=un[n];d||=c===0?a<L+o+en&&Math.hypot(r-e,i-t)<s*1.4+tn:Math.hypot(r-e,i-t,(a-u)*1.15)<s*1.3+c||Math.hypot(r-e,i-t)<c+.4&&a-c<L+o*.62}),!d){if(a){let n=or(e,t,u,12,34),[r,i]=ar(n);Math.hypot(r-e,i-t)<s+6&&J.leaves.push([e,t,u,s,n])}K({u:e,v:t,y0:L,L:.42*r,H:o*.62,W:.42*r,kind:5,haze:i,a:c,keep:!0}),dr.push({u:e,v:t,y:L+o*.72,r:s,h:s*.78,haze:i});for(let r=0;r<3;r++){let r=n()*Math.PI*2,a=s*(.5+n()*.2);dr.push({u:e+Math.cos(r)*s*.6,v:t+Math.sin(r)*s*.6,y:L+o*(.6+n()*.25),r:a,h:a*.8,haze:i})}}},li=(e,t,n,r)=>{let i=r()<.72?0:r()<.5?1:3;K({u:e,v:t,L:1.9,H:.62,W:.92,a:n,kind:9,mos:i})&&K({u:e-Math.cos(n)*.15,v:t-Math.sin(n)*.15,y0:-41.38,L:1,H:.36,W:.82,a:n,kind:9,mos:i+4})},ui=(e,t,n)=>{K({u:e,v:t,L:2.4,H:.5,W:1.8,a:n,kind:9,mos:1})&&K({u:e,v:t,y0:-41.5,L:.9,H:.22,W:.7,a:n,kind:9,mos:2})},di=(e,t,n,r,i,a)=>{for(let o=1;o<a;o++){let s=o/a;K({u:e+(n-e)*s,v:t+(r-t)*s,y0:i-6.4*s*(1-s),L:.24,H:.24,W:.24,kind:6})}},ea=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=(i-2.5)*.62;K({u:e+Math.cos(n)*a,v:t+Math.sin(n)*a,y0:-40.75-r()*.25,L:.48,H:.55+r()*.3,W:.06,a:n,kind:9,mos:r()<.6?0:1})}},ta=nt-1.1,na=Math.max(ue+.3,it-2.8),ra=Math.max(de+5,na+12),ia=na-4.4,aa=Math.max(ct,ra-na+9);K({u:(na+ra)/2,v:ta-1.7,L:ra-na,W:3.4,H:41.7,kind:1,mos:0,ends:1,balc:.45,lit:.55,keep:!0});{let t=[];for(let e=0;e<=160;e++)t.push(A(M(e/160*Math.min(st,tt))));let n=(e,n)=>{let r=1/0;for(let[i,a,o]of t)Math.abs(o-n)<1.6&&Math.abs(i-e)<2.6&&(r=Math.min(r,a));return r},r=m(e.seed*4271+9>>>0);for(let e=8;e<35;e++){let t=1+ +(r()<.55);for(let i=0;i<t;i++){let t=na+1.2+r()*(ra-na-2.4),i=L+e*R,a=n(t,i+.5)-ta-.55,o=r();if(o<.36){let e=Math.min(1.1,a);if(e<.35)continue;if(K({u:t,v:ta+e/2,y0:i,L:2.6,H:.14,W:e,kind:9,mos:3,keep:!0}),K({u:t,v:ta+e-.04,y0:i+.14,L:2.6,H:.62,W:.08,kind:9,mos:3,keep:!0}),r()<.5)for(let n=0;n<3;n++)K({u:t-.8+n*.7,v:ta+e*.5,y0:i+.5,L:.5,H:.5,W:.04,kind:9,mos:r()<.6?0:1,keep:!0})}else if(o<.8){let e=Math.min(.62,a);if(e<.3)continue;K({u:t,v:ta+e/2,y0:i+.25,L:.9,H:.6,W:e,kind:9,mos:8,keep:!0})}else{let e=Math.min(.9,a);if(e<.35)continue;K({u:t,v:ta+e,y0:i+.88,L:2.8,H:.05,W:.05,kind:9,mos:3,keep:!0});for(let n of[-1.4,1.4])K({u:t+n,v:ta+e/2,y0:i+.86,L:.06,H:.08,W:e,kind:9,mos:3,keep:!0});for(let n=0;n<4;n++)K({u:t-.9+n*.6,v:ta+e,y0:i+.88-.5-r()*.25,L:.48,H:.5+r()*.25,W:.04,kind:9,mos:r()<.6?0:1,keep:!0})}}}}let oa=A(M(st)),sa=(e,t)=>[Math.floor((e-ia)/aa),Math.floor((t-z)/B)],ca=(e,t)=>[ia+(e+.5)*aa,z+(t+.5)*B],X=it-37,la=new Map,ua=(e,t)=>`${e},${t}`,da=(e,t)=>{if((e===0||e===-1)&&(t===0||t===-1))return!0;let[n,r]=ca(e,t);return Math.abs(n-X)<aa*.9&&Math.abs(r- -19)<B*.9},eo=sn(1),to=sn(4),no=to[0]-eo[0],ro=to[1]-eo[1],io=Math.hypot(no,ro)||1;no/=io,ro/=io;let ao=(e,t)=>{let n=sn(1),r=Math.atan2(t-n[1],e-n[0])-Math.atan2(ro,no);return Math.atan2(Math.sin(r),Math.cos(r))*180/Math.PI};function oo(e,t,n,r,i,a,o){for(let s of n)for(let n of t){let t=Math.cos(n*Math.PI/180),c=Math.sin(n*Math.PI/180),[l,u]=sa(e[0]+(no*t-ro*c)*s,e[1]+(no*c+ro*t)*s);if(da(l,u)||la.has(ua(l,u)))continue;let[d,f]=ca(l,u);if(!(Math.hypot(d,f)<i||cn(d,f)<r)&&!a.some(([e,t])=>Math.hypot(e-d,t-f)<30)&&!(o&&(Math.abs(ao(d,f))<o[0]||Math.abs(ao(d,f))>o[1])))return[l,u,d,f]}if(o)return null;let[s,c]=ca(-4,-3);return[-4,-3,s,c]}let Z=oo(to,[18,22,14,-18,-22],[115,135,95,160],22,45,[[X,-19]],[16,24])??oo(to,[14,-14,24,-24,40,-40],[115,95,150],22,45,[[X,-19]]);la.set(ua(Z[0],Z[1]),`tower`);let so=Math.sign((Z[2]-to[0])*-ro+(Z[3]-to[1])*no)||1,co=oo(to,[-16*so,-24*so,-10*so,-34*so],[70,85,55,100],16,40,[[X,-19],[Z[2],Z[3]]],[6,16])??oo(to,[-16*so,-30*so,60*so],[70,55,100],16,40,[[X,-19],[Z[2],Z[3]]]);la.set(ua(co[0],co[1]),`dome`),ei.push([Z[2],Z[3],8],[co[2],co[3],9]);let lo=[[X,-19,10],[X+6,-16,12],[Z[2],Z[3],16],[co[2],co[3],18],[0,0,46]],Q=[],uo=[];if(U){let e=U.metro.map(([e,t])=>A([e,0,t])),t=ar(26),n=0;e.forEach((r,i)=>{Math.hypot(r[0]-t[0],r[1]-t[1])<Math.hypot(e[n][0]-t[0],e[n][1]-t[1])&&(n=i)});let r=e=>!lo.some(([t,n,r])=>Math.hypot(e[0]-t,e[1]-n)<r)&&!da(...sa(e[0],e[1])),i=n,a=n;for(;i>0&&r(e[i-1]);)i--;for(;a<e.length-1&&r(e[a+1]);)a++;let o=0,s=e.map((t,n)=>n?o+=Math.hypot(t[0]-e[n-1][0],t[1]-e[n-1][1]):0);Q=e.slice(i,a+1).map(e=>[e[0],e[1]]),uo=s.slice(i,a+1)}let es=1;if(Q.length>1){let[e,t,,n,r]=ar(26),i=Q[0];for(let n of Q)Math.hypot(n[0]-e,n[1]-t)<Math.hypot(i[0]-e,i[1]-t)&&(i=n);es=(i[0]-e)*-r+(i[1]-t)*n>=0?1:-1;let a=uo[0]+4,o=[];for(let e=0;e<Q.length-1;e++){let[t,n]=Q[e],[r,i]=Q[e+1],s=Math.hypot(r-t,i-n),c=Math.atan2(i-n,r-t),l=K({u:(t+r)/2,v:(n+i)/2,y0:L+S-1,L:s+.15,H:1,W:3.4,a:c,kind:8,keep:!0,band:!0});for(l&&o.push({...l,y0:L});a<uo[e+1];){let o=(a-uo[e])/s;K({u:t+(r-t)*o,v:n+(i-n)*o,L:.9,H:S-1,W:1.3,a:c,kind:8,band:!0}),a+=9}}ni.push(...o)}if(U){let t=m(e.seed*733+5>>>0),[n,r]=sn(dt),i=(e,i,a,o,s,c,l=0)=>q(K({u:n+e,v:r+i,L:a,W:o,H:R*s,a:Math.PI/2,kind:l,mos:c,ends:2,balc:.5,lit:.5,band:!0}),t);i(-5.8,30.3,4.6,4.6,16,2,1),i(-12.8,24.8,17.4,2.6,9,0),i(13.3,23.8,10,2.6,9,3),i(20.6,36.6,4.6,4.6,16,1,1)}if(U){let t={q:w,rnd:m(e.seed*6007+31>>>0),ground:L,floor:R,R:ar,add:e=>K({...e,band:!0}),tree:(e,t,n,r)=>Y(e,t,n,r,0,!0),car:(e,t,n,r)=>li(e,t,n,r),tapchan:(e,t,n)=>ui(e,t,n),pass:or,walls:U.walls.map(e=>{let[t,n]=A(e.center);return{...e,lu:t,lv:n,nu:e.normal[0]*_+e.normal[2]*C,nv:(e.normal[0]*k[0]+e.normal[2]*k[1])*u}}),metroSide:es,right:(()=>{H.tangent(18.5,G);let[,,,e,t]=ar(18.5);H.tangent(18.5,G);let n=-G.z*_+G.x*C,r=(-G.z*k[0]+G.x*k[1])*u;return n*-t+r*e>=0?1:-1})()};si=!0;let n=ne(t);si=!1,J.lines.push(...n.lines),J.antennas.push(...n.antennas),J.papers.push(...n.papers),J.cats.push(...n.cats);for(let e=14.6;e<31.5;e+=.7){let[t,n,,r,i]=ar(e);K({u:t,v:n,L:9,H:.04,W:30,a:Math.atan2(i,r),kind:10,mos:0,keep:!0})}}oi=!0;for(let e=-6;e<=9;e++)for(let t of[-1,1]){let n=e*6,r=z+t*3.5;t<0&&Math.abs(n-oa[0])<12||K({u:n,v:r,y0:L,L:.12,H:2.8,W:.12,kind:2})&&K({u:n,v:r-t*.3,y0:-39.25,L:.45,H:.16,W:.75,kind:6})}let ts=w===0?70:w===1?95:120,ns=w===0?38:w===1?52:66,rs=-ts,is=ts,as=-ts,os=ts;for(let e of W)rs=Math.min(rs,e[0]-ns),is=Math.max(is,e[0]+ns),as=Math.min(as,e[1]-ns),os=Math.max(os,e[1]+ns);for(let t=Math.floor((as-z)/B);t<=Math.ceil((os-z)/B);t++)for(let n=Math.floor((rs-ia)/aa);n<=Math.ceil((is-ia)/aa);n++){let r=z+t*B+3.8,i=z+(t+1)*B-3.8,a=ia+n*aa+3.8,o=ia+(n+1)*aa-3.8,s=(a+o)/2,c=(r+i)/2,l=Math.hypot(s,c),u=dn(s,c);if(l>ts&&u>ns)continue;let d=m(e.seed*131+(t+10)*977+(n+10)*61>>>0),f=Math.min(l,u),p=f>95?.3:f>50?.16:0,h=la.get(ua(n,t)),g=cn(s,c,.4,4)<40,_=1/0;if(g&&rr(s,c,40,e=>void(er[e]&&(_=Math.min(_,Math.hypot(W[e][0]-s,W[e][1]-c))))),oi=da(n,t)||!!h||X+9>a-3&&X-3<o+3&&-13>r-3&&-22<i+3||g&&_>35,h===`tower`){for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])Y(s+e*6.8,c+t*8.8,d,.8,p);continue}if(h===`dome`){K({u:s,v:r+1.6,L:o-a-2,W:2.6,H:R*2,lit:.85,haze:p,mos:2,ends:3,keep:!0}),K({u:s,v:i-1.6,L:o-a-2,W:2.6,H:R*2,lit:.85,haze:p,mos:2,ends:3,keep:!0});continue}if(X+9>a-3&&X-3<o+3&&-13>r-3&&-22<i+3){Y(s+4,c+5,d,1.1,p),Y(s-6,c+7,d,1,p);continue}if(n===0&&t===-1){K({u:s,v:r+2,L:o-a-4,W:3,H:R*1.4,lit:.8}),Y(a+3,r+7,d,1),Y(o-4,r+9,d,.9);continue}if(n===0&&t===0){let e=K({u:s,v:i-1.4,L:o-a-1,W:2.6,H:R*5,mos:1,ends:3,balc:.6,lit:.55}),t=K({u:a+1.4,v:c+3,L:i-r-9,W:2.6,H:R*5,a:Math.PI/2,mos:2,ends:1,balc:.6,lit:.55}),n=K({u:o-1.4,v:c+3,L:i-r-9,W:2.6,H:R*5,a:Math.PI/2,mos:0,ends:1,balc:.6,lit:.55});for(let r of[e,t,n])q(r,d);K({u:s-3,v:r+2.2,L:Math.min(9,o-a-8),W:4,H:R*1.6,lit:.9});for(let e=0;e<4;e++)Y(a+6+e/3*(o-a-12),c+1+e%2*5,d,.95+e%2*.1);for(let e of[c+1,c+8])di(a+2.7,e,o-2.7,e+2,-38.04,18);ui(s+1.5,c-3.5,.2),ui(a+5,i-5,1.4);for(let e=0;e<5;e++)li(a+4.5+e*2.6,i-3.6,0,d);for(let e=0;e<3;e++)li(o-3.8,c+6+e*2.4,Math.PI/2,d);ea(a+4.2,c+4,Math.PI/2,d);continue}if(n===-1&&t===0){q(K({u:o-2.5,v:14.8,L:14,W:5,H:33,a:Math.PI/2,kind:0,mos:3,ends:2,balc:.35,lit:.46}),d),Y(o-9,r+3,d,1.05),Y(a+4,r+6,d,.95);continue}if(n===-1&&t===-1){q(K({u:s+1,v:ta-1.9,L:o-a-2,W:3.8,H:R*16,kind:1,mos:2,ends:2,balc:.4,lit:.45,keep:!0}),d),Y(s,r+4,d,1);continue}let v=d()*4|0;if(cn(s,c,.4,4)<40){let e=0,t=1/0;for(let n=Math.round(.4/V);n<=Math.round(4/V);n++){let r=Math.hypot(W[n][0]-s,W[n][1]-c);r<t&&([t,e]=[r,n])}let n=W[e][0]-s,l=W[e][1]-c,u=Math.abs(n)>Math.abs(l),f=(u?n:l)>0?1:2,m=f===1?1:-1,h=[9,12,9,16][d()*4|0];if(u){let e=o-a-2;q(K({u:s+m,v:r+2.2,L:e,W:2.6,H:R*h,mos:v,ends:f,balc:.55,lit:.5,haze:p,screen:+(d()<.3)}),d),q(K({u:s+m*3,v:i-2.2,L:e-6,W:2.6,H:R*9,mos:(v+1)%4,ends:f,balc:.5,lit:.5,haze:p}),d),q(K({u:s-m*(e/2-2.6),v:c,L:4.6,W:4.6,H:R*16,kind:1,mos:(v+2)%4,ends:f,balc:.45,haze:p}),d);for(let e=r+1;e<=i-1;e+=5.4)Y(m>0?o+.9:a-.9,e,d,.85,p)}else{let e=i-r-2;q(K({u:a+2.2,v:c+m,L:e,W:2.6,H:R*h,a:Math.PI/2,mos:v,ends:f,balc:.55,lit:.5,haze:p,screen:+(d()<.3)}),d),q(K({u:o-2.2,v:c+m*3,L:e-6,W:2.6,H:R*9,a:Math.PI/2,mos:(v+1)%4,ends:f,balc:.5,lit:.5,haze:p}),d),q(K({u:s,v:c-m*(e/2-2.6),L:4.6,W:4.6,H:R*16,kind:1,a:Math.PI/2,mos:(v+2)%4,ends:f,balc:.45,haze:p}),d);for(let e=a+1;e<=o-1;e+=5.4)Y(e,m>0?i+.9:r-.9,d,.85,p)}if(Y(s,c-2,d,1,p),Y(s+3,c+4,d,.9,p),ui(s-2.5,c+1.5,d()*3),u){di(a+2,r+3.6,o-2,i-3.6,-37.05,20);for(let e=0;e<4;e++)li(s-5+e*2.6,r+4.3,0,d)}else{di(a+3.6,r+2,o-3.6,i-2,-37.05,20);for(let e=0;e<4;e++)li(a+4.3,c-5+e*2.6,Math.PI/2,d)}continue}let y=d(),b=[5,9,9,12,16][d()*5|0];if(y<.5){let e=o-a-1,t=K({u:s,v:r+1.4,L:e,W:2.6,H:R*b,mos:v,ends:3,haze:p,screen:+(d()<.15)}),n=K({u:s+(d()-.5)*3,v:i-1.4,L:e*(.7+d()*.25),W:2.6,H:R*(b===16?9:b),mos:v,ends:3,haze:p}),l=K({u:a+1.4,v:c,L:i-r-8,W:2.6,H:R*5,a:Math.PI/2,mos:(v+1)%4,ends:3,haze:p});for(let e of[t,n,l])q(e,d);Y(s+2,c-2,d,1,p),d()<.7&&Y(s-4,c+3,d,.9,p)}else if(y<.8){for(let e=0;e<2;e++)q(K({u:a+4+e*(o-a-8),v:r+4+e*(i-r-8),L:4.4,W:4.4,H:R*16,kind:1,mos:v,ends:1+e,haze:p,balc:.5}),d);K({u:s+3,v:c-4,L:7,W:3.5,H:R*1.5,haze:p,lit:.9}),Y(s-3,c+2,d,1,p)}else q(K({u:s,v:c,L:i-r-2,W:2.8,H:R*12,a:Math.PI/2,mos:v,ends:3,haze:p,screen:1}),d),Y(s+5,c,d,1,p),Y(s-5,c+4,d,1,p)}oi=!1;let ss=Q[0]??[0,0],cs=Q[Q.length-1]??[0,0],ls=[j(ss[0],ss[1],L+S),j(cs[0],cs[1],L+S)],us=w===0?70:w===1?170:320;for(let e=0;e<us;e++){let e=E()*Math.PI*2,t=120+E()**.8*200,n=5+E()*E()*26,r=lr[0]+Math.cos(e)*t,i=lr[1]+Math.sin(e)*t,a=4+E()*9,o=3+E()*3,s=E()*Math.PI;Math.hypot(r,i)<ts+6||dn(r,i)<ns+6||K({u:r,v:i,L:a,W:o,H:n,a:s,kind:3,haze:t>230?.6:.4,lit:.3})}let ds=[],ec=[],$=e=>(ds.push(e),e),tc=e=>(ec.push(e),e),nc=new t,rc=new s,ic=new n(0,1,0),ac=new n,oc=new n,sc=$(ae(T)),cc=((t,n)=>{let r=tc(new l(1,1,1)),i=new Float32Array(t.length*4),a=new Float32Array(t.length*4),s=new f(r,sc,t.length);return t.forEach((t,r)=>{ac.set(u*t.v,t.y0+t.H/2,t.u),rc.setFromAxisAngle(ic,Math.atan2(-Math.cos(t.a),u*Math.sin(t.a))),nc.compose(ac,rc,oc.set(t.L,t.H,t.W)),s.setMatrixAt(r,nc),i.set([(e.seed*31+n+r*17)%97,t.kind,t.haze,t.mos],r*4),a.set([t.balc,t.screen,t.lit,t.ends],r*4)}),r.setAttribute(`aInfo`,new o(i,4)),r.setAttribute(`aMore`,new o(a,4)),s.frustumCulled=!1,s})(ur,0);D.add(cc);let lc=null;if(U&&Q.length>1){let e=uo[0],t=uo[uo.length-1];lc={at:(n,r)=>{let i=U.train(n)-r;if(i<e+3||i>t-3)return null;let[a,o,s,c]=g(U.metro,i),[l,d]=A([a,0,o]);return[l,d,s*_+c*C,(s*k[0]+c*k[1])*u]},lane:-es*.78,y:L+S,cars:5,step:y}}let uc=rt(T,u,J,w,lc,L);D.add(uc.group);let dc=e=>{let t=ar(e);return[t[3],t[4]]},el=new n,tl=new n,nl=new n,rl=tc(x(w===0?10:14,w===0?6:9,.16,.07)),il=new Float32Array(dr.length*4),al=new f(rl,$(function(e){return new r({uniforms:O(e),vertexShader:oe,fragmentShader:se})}(T)),dr.length);dr.forEach((e,t)=>{nc.compose(ac.set(u*e.v,e.y,e.u),rc.identity(),oc.set(e.r,e.h,e.r)),al.setMatrixAt(t,nc),il.set([t*1.7,0,e.haze,0],t*4)}),rl.setAttribute(`aInfo`,new o(il,4));let ol=new f(rl,$(ce(T,3.2)),dr.length);ol.instanceMatrix=al.instanceMatrix,al.frustumCulled=ol.frustumCulled=!1,D.add(al,ol);let sl=U?A([U.storm.center[0],0,U.storm.center[1]]):null,cl=(e,t,n)=>!(sl&&Math.hypot(sl[0]-e,sl[1]-t)<U.storm.radius+n+4)&&!W.some(r=>r[2]>10&&r[2]<29&&Math.hypot(r[0]-e,r[1]-t)<n+4),ll=sn(2.6),ul=[];for(let[e,t]of[[95,-40],[110,10],[100,55],[140,-15],[150,40]])ul.push([ll[0]+no*e-ro*t,ll[1]+ro*e+no*t]);let dl=et(T,{rnd:m(e.seed*3301+77>>>0),quality:w,side:u,center:lr,banks:ul,free:cl});ec.push(dl.geometry),ds.push(dl.material),D.add(dl);let eu=new d(tc(b([430,0,0,0],64)),$(function(e,t,n,i){return new r({uniforms:{...O(e),uAv:{value:t},uPitch:{value:new a(...n)},uCross:{value:i}},vertexShader:`
      varying vec2 vL;
      varying vec3 vW;
      void main() { vL = position.xz; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${re}
      uniform float uAv, uCross;
      uniform vec2 uPitch;
      varying vec2 vL;
      varying vec3 vW;
      void main() {
        if (outside(vW)) discard;
        // местные оси: u вперёд по пути, v вбок к стороне погони
        float u = vL.y, v = vL.x * uSide;
        float sv = v - uAv;
        float iv = floor(sv / uPitch.x + 0.5);
        float dv = sv - iv * uPitch.x;                 // поперёк продольной улицы
        float su = u - uCross;
        float iu = floor(su / uPitch.y + 0.5);
        float du = su - iu * uPitch.y;                 // поперёк поперечной улицы
        float hwV = iv == 0.0 ? 3.0 : 2.2, hwU = 2.2;
        // фонари и фары не мельче ~1.3 px: издалека улицы читаются цепочками огней
        float pxg = length(fwidth(vW));
        float lr = max(0.16, min(pxg * 0.55, 0.45));
        vec3 col = cNight;
        // дворы: дорожки и газоны чуть светлее
        float yard = step(0.55, vnoise(vec2(u, v) * 0.18));
        col = mix(col, mix(cNight, cHi, 0.28), yard * 0.6);
        float roadV = fillSd(abs(dv) - hwV), roadU = fillSd(abs(du) - hwU);
        float road = max(roadV, roadU);
        vec3 asphalt = mix(cNight, cInk, 0.55);
        col = mix(col, mix(cHi, cNight, 0.3), max(fillSd(abs(dv) - hwV - 0.9), fillSd(abs(du) - hwU - 0.9)));
        col = mix(col, asphalt, road);
        // разметка
        float dash = step(0.5, fract(u * 0.35)) * fillSd(abs(dv) - 0.06) * (1.0 - roadU);
        col = mix(col, cMosW, dash * 0.8);
        // фонари вдоль улиц: чёткие круги света и сам фонарь
        float glow = 0.0;
        for (int s = -1; s <= 1; s += 2) {
          vec2 lp = vec2(fract(u / 6.0 + 0.5) - 0.5, (dv - float(s) * (hwV + 0.5)) / 6.0) * 6.0;
          float pool = fillSd(length(lp * vec2(1.0, 1.25)) - 1.6) * (1.0 - roadU);
          col = mix(col, mix(col, cHi, 0.75), pool);
          float lamp = fillSd(length(lp) - lr) * (1.0 - roadU);
          col = mix(col, cWin, lamp);
          vec2 lq = vec2((du - float(s) * (hwU + 0.5)) / 6.0, fract(v / 6.0 + 0.5) - 0.5) * 6.0;
          float pool2 = fillSd(length(lq * vec2(1.25, 1.0)) - 1.4) * (1.0 - roadV);
          col = mix(col, mix(col, cHi, 0.75), pool2);
          col = mix(col, cWin, fillSd(length(lq) - lr) * (1.0 - roadV));
          glow = max(glow, lamp);
        }
        // машины: фары и кузов, едут по позе 12 к/с
        float pt = floor(uPose * 12.0) / 12.0;
        for (int s = -1; s <= 1; s += 2) {
          float lane = dv - float(s) * hwV * 0.45;
          float x = u * 0.11 + float(s) * pt * 0.9 + iv * 0.37;
          float k = floor(x);
          float on = step(0.55, hash12(vec2(k, iv * 3.0 + float(s))));
          float fx = (fract(x) - 0.5) / 0.11;
          float car = fillSd(rectSd(vec2(fx, lane), vec2(0.0), vec2(0.9, 0.42))) * on * roadV;
          // белые машины (собирательный Ташкент), сверху читаются вместе с фарами
          col = mix(col, mix(cMosW, cHi, 0.3), car);
          // кабина: тёмное стекло посередине, иначе вблизи белый прямоугольник читается листом бумаги
          col = mix(col, mix(cInk, cHi, 0.25), fillSd(rectSd(vec2(fx, lane), vec2(-0.05, 0.0), vec2(0.4, 0.3))) * on * roadV);
          float fr = float(s) > 0.0 ? 0.0 : 1.0;
          float lights = fillSd(length(vec2(abs(fx - (fr - 0.5) * 1.7), abs(lane) - 0.25)) - max(0.13, min(pxg * 0.45, 0.3))) * on * roadV;
          col = mix(col, cWin, lights);
        }
        ${ie}
      }
    `})}(T,z,[B,aa],ia)));eu.position.y=L;let tu=new d(tc(ee(32,16)),$(function(e,t){return new r({side:1,depthWrite:!1,uniforms:{...O(e),uStars:{value:+!!t}},vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${re}
      uniform float uStars;
      varying vec3 vW;
      void main() {
        if (outside(vW)) discard;
        vec3 d = normalize(vW - cameraPosition);
        float e = d.y;
        // полосы, а не градиент: зарево города у горизонта
        vec3 col = cNight;
        col = mix(col, mix(cNight, cHi, 0.5), step(e, 0.11));
        col = mix(col, cHi, step(e, 0.045) * step(-0.02, e));
        // зарево города: тёплая полоса по самому горизонту (над дальними крышами)
        col = mix(col, mix(cHi, cWin, 0.16), step(e, 0.016) * step(-0.006, e));
        col = mix(col, mix(cHi, cWin, 0.3), step(e, 0.006) * step(-0.006, e));
        vec2 sp = vec2(atan(d.z, d.x) * 60.0, e * 60.0);
        vec2 cell = floor(sp);
        float h = hash12(cell);
        float tw = step(0.3, hash12(cell + floor(uPose * 12.0 / 4.0)));
        float star = step(0.985, h) * fillSd(length(fract(sp) - 0.5) - 0.08 - 0.06 * tw) * step(0.18, e) * uStars;
        col = mix(col, cMosW, star);
        // луна: большой диск с пятнами и два кольца ореола полосами, без градиента
        vec3 M = moonDir();
        float ang = sqrt(max(0.0, 2.0 - 2.0 * dot(d, M)));
        const float MR = 0.072;
        col = mix(col, mix(cNight, cHi, 0.42), fillSd(ang - MR * 3.3));
        col = mix(col, mix(cNight, cHi, 0.78), fillSd(ang - MR * 1.75));
        vec3 tu = normalize(cross(M, vec3(0.0, 1.0, 0.0)));
        vec2 mp = vec2(dot(d, tu), dot(d, cross(tu, M))) / MR;
        float cr = vnoise(mp * 2.2 + 7.0);
        vec3 mc = mix(cMosW, mix(cMosW, cHi, 0.25), step(0.62, cr) * step(length(mp), 0.86));
        col = mix(col, mc, fillSd(ang - MR));
        ${ie}
      }
    `})}(T,w>0)));tu.scale.setScalar(370),tu.renderOrder=-10,tu.frustumCulled=!1;let nu=new n;tu.onBeforeRender=(e,t,n)=>{nu.setFromMatrixPosition(n.matrixWorld),D.worldToLocal(nu),tu.position.copy(nu),tu.updateMatrixWorld(),tu.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,tu.matrixWorld)},D.add(eu,tu);let ru=(e,t,n,r,i=2)=>{let a=new c;a.position.set(u*n,L,t),a.add(new d(e,r)),i>0&&a.add(new d(e,$(ce(T,i)))),D.add(a)},iu=(e,t,r=0)=>new n(u*t,r,e).applyMatrix4(D.matrix);D.updateMatrix();{let[,,e,t]=Z,r=2.1,i=[0,0,.75,0,.6,9,.55,12.2,2.5,12.6,2.5,13.4,1.9,14.2,2,14.8,.5,15.6,.42,24,1,24.4,.9,25.3,.32,25.8,.25,31,.08,31.5,.06,40,0,40].map((e,t)=>t%2?e*r:e*1.495),a=$(le(T,{haze:.12,center:iu(e,t),bands:[-14.7,-11.549999999999997,10.080000000000005],top:42}));ru(tc(b(i,16)),e,t,a,2.4);let o=tc(b([.45*r,0,.22*r,1],6)),s=new n(u*t,-18.9,e),c=8.2225;for(let r=0;r<3;r++){let i=r/3*Math.PI*2+.4,l=new n(u*(t+Math.sin(i)*c),L,e+Math.cos(i)*c),f=s.clone().sub(l),p=new d(o,a);p.position.copy(l),p.quaternion.setFromUnitVectors(ic,f.clone().normalize()),p.scale.set(1,f.length(),1),D.add(p)}}{let e=iu(X,-19);ru(tc(b([0,0,1.5,0,1.5,2,1.15,2.2,.85,19,1.35,19.4,1.35,20.1,.95,20.3,.95,22.6,1.1,22.9,.8,23.3,0,25.6],8)),X,-19,$(le(T,{haze:.1,center:e,bands:[-20.6]})),2);let t=iu(X+6,-16);ru(tc(b([0,0,4,0,4,3.2,3.4,3.4],16)),X+6,-16,$(le(T,{haze:.1,center:t})),2);let n=[];for(let e=0;e<=10;e++){let t=e/10;n.push(3.6*Math.sin(Math.PI*.62*t+.25)*(1-t*t*.35)*(1-t)+.001,3.3+t*5.4)}n.push(0,9.6);let r=new d(tc(b(n,20)),$(le(T,{haze:.1,center:t,tile:!0})));r.position.set(u*-16,L,X+6),D.add(r)}{let[,,e,t]=co,n=iu(e,t);ru(tc(b([0,0,8.6,0,8.6,2.6,8.2,2.8],24)),e,t,$(le(T,{haze:.08,center:n,bands:[-40.6]})),2.2);let r=[];for(let e=0;e<=8;e++){let t=e/8;r.push(8.3*Math.cos(t*Math.PI/2)+.001,2.8+5.2*Math.sin(t*Math.PI/2))}ru(tc(b(r,32)),e,t,$(le(T,{haze:.08,center:n,tile:!0})),2.2)}let au=e=>{let t=e.timeline.cues.find(e=>e.type===`fx.hole`||e.type===`dragon.strike`);return t?t.at:-1/0},ou=ca(0,0),su={name:`city`,group:D,marks:{tower:j(Z[2],Z[3],L),towerTop:j(Z[2],Z[3],42),minaret:j(X,-19,L),dome:j(co[2],co[3],L),yard:j(ou[0],ou[1],L),metro:ls,clouds:[14,27],...J.cats[0]?{cat:{at:j(J.cats[0][0],J.cats[0][1],J.cats[0][2]),t:J.cats[0][4]}}:{}},route:H,hero:null,debug:{boxes:()=>ur.map(e=>{let t=Math.cos(e.a),n=Math.sin(e.a);return{corners:[[1,1],[-1,1],[-1,-1],[1,-1]].map(([r,i])=>{let a=j(e.u+(t*e.L*r-n*e.W*i)/2,e.v+(n*e.L*r+t*e.W*i)/2,0);return[a[0],a[2]]}),y0:e.y0,y1:e.y0+e.H,kind:e.kind}}),crowns:()=>dr.map(e=>{let t=j(e.u,e.v,e.y);return[t[0],t[1],t[2],e.r,e.h]})},update:e=>{T.uPose.value=e.poseT;let t=e.timeline.last(`dragon.dive`,e.poseT),n=0;if(t&&t.local<Math.min(st,2.9583333333333335)){let e=t.local,r=M(e),i=M(e+1/120),a=Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])*120;n=Math.min(1,Math.max(0,(a-5)/25))}T.uStreak.value=n,T.uHole.value.z=t&&t.local>1?-1:te;let r=e.timeline.last(`world.flash`,e.poseT);if(r?(T.uFlash.value.set(r.cue.p.at[0],r.cue.p.at[1],r.cue.p.at[2],r.local),T.uFlashDur.value=r.cue.dur>0?r.cue.dur:.5):T.uFlash.value.w=-1,e.t>8.5){su.hero&&su.hero(tl)||H.at(e.t,tl),D.updateMatrixWorld(),nl.copy(tl).sub(H.at(e.t,ln)).add(H.at(e.t-.3,ln));for(let e of[nl,el.copy(tl)])D.worldToLocal(e),e.set(e.z,u*e.x,e.y);uc.update(e,el,dc,nl),uc.group.visible=!0}else uc.group.visible=!1;D.visible=e.t>=au(e)-1e-6},warm:async(e,t,n)=>{let r=D.visible,i=e.getRenderTarget();D.visible=!0,n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(D,t)}finally{e.setRenderTarget(i),D.visible=r}on?.dispose(),on=null},probe:()=>({visible:+!!D.visible,streak:T.uStreak.value,flash:T.uFlash.value.w}),dispose:()=>{for(let e of ec)e.dispose();for(let e of ds)e.dispose();cc.dispose(),al.dispose(),dl.dispose(),uc.dispose()}};return su}var on=null;async function sn(e,t,n){if(on)return;on=an({head:[0,0,0],dir:[0,1],seed:1,quality:0});let r=on,i=e.getRenderTarget();n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(r.group,t)}finally{e.setRenderTarget(i)}}function cn(e,t){if(!t)return 1;let n=Math.hypot(t[0],t[2]);return n<.001||(t[0]*e[1]-t[2]*e[0])/n>=0?1:-1}export{F as CITY_GROUND,ue as CLOUD_BASE,de as CLOUD_TOP,I as FLOOR,nn as ROUTE_MARGIN,cn as chaseSide,an as createCityChunk,N as n,it as t,sn as warmCityMaterials};