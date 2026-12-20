import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{C as t,H as n,L as r,U as i,V as a,_ as o,a as s,i as c,j as l,m as u,r as d,w as f,y as p}from"./three-DWVm4f4n.js";import{s as m}from"./ease-DeQYeYsc.js";import{n as h}from"./rng-BmyCmsIb.js";import{i as g,n as _,r as v,t as ee}from"./shared-BHBO_ctz.js";function y(e,t){let n=e.length/2,r=new Float32Array((t+1)*n*3),i=new Float32Array((t+1)*n*3),a=[];for(let t=0;t<n;t++){let r=0,i=0;for(let a of[t-1,t]){if(a<0||a>=n-1)continue;let t=e[a*2+2]-e[a*2],o=e[a*2+3]-e[a*2+1],s=Math.hypot(t,o)||1;r+=o/s,i-=t/s}let o=Math.hypot(r,i)||1;a.push(r/o,i/o)}for(let o=0;o<=t;o++){let s=o/t*Math.PI*2,c=Math.sin(s),l=Math.cos(s);for(let t=0;t<n;t++){let s=(o*n+t)*3;r.set([e[t*2]*c,e[t*2+1],e[t*2]*l],s),i.set([a[t*2]*c,a[t*2+1],a[t*2]*l],s)}}let o=[];for(let e=0;e<t;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+n;o.push(r,i,r+1,i+1,r+1,i)}let l=new s;return l.setAttribute(`position`,new c(r,3)),l.setAttribute(`normal`,new c(i,3)),l.setIndex(o),l}function te(e,t){let n=[];for(let e=0;e<=t;e++){let r=e/t*Math.PI;n.push(Math.sin(r),-Math.cos(r))}return y(n,e)}function ne(e,t,n,r){let i=te(e,t),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=a.getX(e),i=a.getY(e),o=a.getZ(e),s=Math.atan2(o,t),c=1+n*Math.sin(5*s+2.1*i)*Math.cos(3.2*i+s)+r*Math.sin(9*s-4*i);a.setXYZ(e,t*c,i*(.92+.12*Math.max(0,i))*c,o*c)}return i}var b=e=>({cNight:_(g.night),cHi:_(g.nightHi),cInk:_(g.ink),cMos:_(g.mosaic),cMosW:_(g.mosaicWhite),cWin:_(g.window),uKey:v.uKeyDir,uRes:v.uResolution,uPose:e.uPose,uSide:e.uSide,uStreak:e.uStreak,uHole:e.uHole,uFlash:e.uFlash,uFlashDur:e.uFlashDur,uLite:e.uLite}),x=`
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
${ee}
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
`,S=`
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
`,re=`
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
`,ie=`
${x}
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

  if (kind > 5.5 && kind < 6.5) {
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
      float who = step(0.42, hash12(vec2(cx, seed + face)));
      vec3 wc = (lod2 > 0.5 && uLite < 0.5) ? story(q2, mix(0.7, 0.1, who), cWin, lod3, cw) : cWin;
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
  ${S}
}
`,ae=`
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
`,oe=`
${x}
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
  ${S}
}
`,C=`
uniform float uWidth;
uniform vec2 uRes;
uniform float uPose;
varying vec3 vW;
${ee}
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
`;function se(e,t){return new r({side:1,uniforms:{...b(e),uWidth:{value:t}},vertexShader:C,fragmentShader:`${x}
varying vec3 vW;
void main() { if (outside(vW)) discard; vec3 col = cInk; ${S} }`})}var w=`
varying vec3 vN, vV, vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vV = mv.xyz;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;function ce(e,t){let n=(t.bands??[]).concat([1e4,1e4,1e4,1e4]).slice(0,4);return new r({uniforms:{...b(e),uCenter:{value:t.center},uHaze:{value:t.haze},uTile:{value:+!!t.tile},uBands:{value:new i(...n)},uTop:{value:t.top??1e4}},vertexShader:w,fragmentShader:`
      ${x}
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
        ${S}
      }
    `})}var T=14,le=27;function ue(e,i){let{rnd:a,quality:s}=i,c=[],u=(e,t,n,r)=>{if(!i.free(e,t,n*2.2))return;let o=14+a()*3,l=s===2?6+(a()*4|0):s===1?5:3,u=a()*Math.PI,d=Math.cos(u),f=Math.sin(u),p=n*2.8;for(let i=0;i<l;i++){let s=(i/(l-1)-.5)*p+(a()-.5)*n*.5,u=(a()-.5)*n*.9,m=Math.max(0,1-Math.abs(s)/(p*.62)),h=n*(.42+.58*m)*(.85+a()*.3);c.push({u:e+d*s-f*u,v:t+f*s+d*u,y:o+h*(.15+.45*m),r:h,base:o,haze:r})}c.push({u:e+(a()-.5)*n*.4,v:t+(a()-.5)*n*.4,y:o+n*.95,r:n*.72,base:o,haze:r})},[d,f]=i.center,m=s===2?58:s===1?40:22;for(let e=0;e<m;e++){let e=a()*Math.PI*2,t=70+a()**.55*260,n=(4.5+a()*4.5)*(1+t/260);u(d+Math.cos(e)*t,f+Math.sin(e)*t,n,t>210?.4:t>130?.2:0)}for(let[e,t]of i.banks)u(e+(a()-.5)*8,t+(a()-.5)*8,8+a()*3,0);let h=ne(s===0?10:14,s===0?7:9,.13,.06),g=new Float32Array(c.length*4),_=new p(h,function(e){return new r({uniforms:b(e),vertexShader:`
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
      ${x}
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
        ${S}
      }
    `})}(e),c.length),v=new t,ee=new l,y=new n,te=new n;return c.forEach((e,t)=>{v.compose(y.set(i.side*e.v,e.y,e.u),ee.identity(),te.set(e.r*1.2,e.r*.92,e.r*1.05)),_.setMatrixAt(t,v),g.set([e.base,t*7.3%61,e.haze,0],t*4)}),h.setAttribute(`aCloud`,new o(g,4)),_.frustumCulled=!1,_.name=`clouds`,_}var de=6.5-85/24;function E(e){let[t,n]=e.dir,r=n*e.side,i=-t*e.side;return{toLocal:a=>{let o=a[0]-e.head[0],s=a[2]-e.head[2];return[o*t+s*n,o*r+s*i,a[1]]},toWorld:(a,o,s)=>[e.head[0]+t*a+r*o,s,e.head[2]+n*a+i*o]}}function et(e){let{toLocal:t,toWorld:n}=E(e),r=t(e.dive(de)),i=t(e.dive(de-1/60)),a=r[0],o=[[0,r[0],r[1],r[2]],[.3,a+.5,6.5,-39.8],[.55,a-.5,16,-39.2],[.85,a+1.5,22.5,-33],[1.35,a+10,29,-23],[2,a+26,39,-13],[2.6,a+44,47,-8]],s=o.length,c=[];for(let e=0;e<s;e++){if(e===0){c.push([(r[0]-i[0])*60,(r[1]-i[1])*60,(r[2]-i[2])*60]);continue}let t=o[Math.max(0,e-1)],n=o[Math.min(s-1,e+1)],a=n[0]-t[0];c.push([(n[1]-t[1])/a,(n[2]-t[2])/a,e===s-1?0:(n[3]-t[3])/a])}let l=o[s-1],u=c[s-1],d=Math.hypot(u[0],u[1]),f=u[0]/d,p=u[1]/d,m=p*l[1]-f*l[2]>=0?1:-1,h=-p*m,g=f*m,_=l[1]+h*78,v=l[2]+g*78,ee=Math.atan2(l[2]-v,l[1]-_),y=d/78*m;return e=>{if(e>=l[0]){let t=e-l[0],r=ee+y*t,i=l[3]+3*(1-Math.cos(t*.45))-1.5*Math.sin(t*.17)*Math.min(1,t*.3);return n(_+Math.cos(r)*78,v+Math.sin(r)*78,i)}let t=0;for(;t<s-2&&e>o[t+1][0];)t++;let r=o[t],i=o[t+1],a=i[0]-r[0],u=Math.max(0,Math.min(1,(e-r[0])/a)),d=u*u,f=d*u,p=2*f-3*d+1,m=f-2*d+u,h=-2*f+3*d,g=f-d,te=c[t],ne=c[t+1],b=e=>p*r[e+1]+m*a*te[e]+h*i[e+1]+g*a*ne[e];return n(b(0),b(1),b(2))}}var D=e({CITY_GROUND:()=>-42,CLOUD_BASE:()=>14,CLOUD_TOP:()=>27,FLOOR:()=>nt,chaseSide:()=>nn,createCityChunk:()=>N,warmCityMaterials:()=>tn}),tt=-42,nt=1.1,O=-42,k=nt,rt=.5,it=.875,at=3.2,A=4,j=30,ot=26,st=36,M=.04,ct=2.4,lt=2.2,ut=-9,dt=8;function N(e){let s=e.side??1,[c,g]=e.dir,_=e.quality,v={uPose:{value:0},uSide:{value:s},uStreak:{value:0},uHole:{value:new n(e.head[0],e.head[2],e.portal??3)},uFlash:{value:new i(0,0,0,-1)},uFlashDur:{value:.5},uLite:{value:+(_<2)}},ee=e.portal??3,C=h(e.seed*7919+1013>>>0),w=new u;w.name=`city`,w.position.set(e.head[0],0,e.head[2]),w.rotation.y=Math.atan2(c,g);let T=[g,-c],le=t=>{let n=t[0]-e.head[0],r=t[2]-e.head[2];return[n*c+r*g,(n*T[0]+r*T[1])*s,t[1]]},E=(t,n,r)=>[e.head[0]+c*t+T[0]*s*n,r,e.head[2]+g*t+T[1]*s*n],D=e.diveHead??(t=>{let n=12*m(t/rt),r=Math.sin(n*.9)*.45*Math.min(1,n*.5),i=n*.28;return[e.head[0]+c*i-T[0]*r,-.3-n*.96,e.head[2]+g*i-T[1]*r]}),tt=0,nt=0,N=0,tn=0;for(let e=0;e<=96;e++){let[t,n]=le(D(e/96*at));tt=Math.min(tt,t),nt=Math.max(nt,t),N=Math.min(N,n),tn=Math.max(tn,n)}let nn=le(D(it))[0],rn=e.diveHead!==void 0&&Math.hypot(...[0,1,2].map(e=>D(3.9583333333333335)[e]-D(2.9583333333333335)[e]))>1,an=e.flightHead??(rn?e=>D(2.9583333333333335+e):et({head:e.head,dir:e.dir,side:s,dive:D})),P=[];for(let e=0;e*M<=st;e++)P.push(le(an(e*M)));let on=e=>P[Math.min(P.length-1,Math.round(e/M))],sn=(e,t,n=0,r=st)=>{let i=1/0;for(let a=Math.round(n/M);a<=Math.min(P.length-1,Math.round(r/M));a++)i=Math.min(i,Math.hypot(P[a][0]-e,P[a][1]-t));return i},cn=0,ln=0;for(let e of P)cn+=e[0]/P.length,ln+=e[1]/P.length;let un=[cn*.5,ln*.5],dn=[],er=[],tr=[],F=null,nr=(e,t,n)=>{if(!F)return!1;let r=e-F.u,i=t-F.v,a=r*F.du+i*F.dv;return Math.abs(a)<F.half+n&&Math.abs(-r*F.dv+i*F.du)<2.4+n},rr=(e,t,n)=>tr.some(([r,i,a])=>Math.hypot(e-r,t-i)<a+n),ir=e=>{if(e.keep)return e;let t=Math.cos(e.a),n=Math.sin(e.a),r=e.y0+e.H,i=r;for(let r=0;r<P.length;r++){let[a,o,s]=P[r],c=r*M>8,l=c?Math.min(s-ct,ut):s-ct;if(l>=i)continue;let u=a-e.u,d=o-e.v,f=Math.max(0,Math.abs(u*t+d*n)-e.L/2),p=Math.max(0,Math.abs(-u*n+d*t)-e.W/2);Math.hypot(f,p)>(c?dt:lt)||(i=l)}if(i>=r)return e;let a=e.kind<=1,o=a?Math.floor((i-e.y0)/k)*k:i-e.y0;return o<(a?k*2:.5)?null:(e.H=o,e)},I=e=>{let t={y0:O,a:0,kind:0,haze:0,mos:-1,ends:0,balc:.3,screen:0,lit:.42,...e};if(!t.keep&&t.kind!==8){let e=Math.max(t.L,t.W)*.5;if(rr(t.u,t.v,e)||nr(t.u,t.v,Math.min(t.L,t.W)*.5))return null}let n=ir(t);return n&&dn.push(n),n},L=(e,t)=>{if(!e)return;let n=e.y0+e.H,r=e.L>8?2:1,i=Math.cos(e.a),a=Math.sin(e.a);for(let o=0;o<r;o++){let s=(r===1?0:(o/(r-1)-.5)*.6)*e.L+(t()-.5)*.8;I({u:e.u+i*s,v:e.v+a*s,y0:n,L:1.6,H:1.1,W:1.4,a:e.a,kind:2,haze:e.haze})}if(t()<.6){let r=(t()-.5)*e.L*.7;I({u:e.u+i*r+.4,v:e.v+a*r,y0:n,L:.09,H:1.6+t()*2.2,W:.09,kind:2,haze:e.haze})}},R=(e,t,n,r=1,i=0)=>{let a=(6.5+n()*2.5)*r,o=(2.4+n()*1)*r,s=n()*3;if(!(rr(e,t,o*.4)||nr(e,t,o*.8))){for(let[n,r,i]of P)if(i<O+a+ct&&Math.hypot(n-e,r-t)<o*1.4+lt)return;I({u:e,v:t,y0:O,L:.42*r,H:a*.62,W:.42*r,kind:5,haze:i,a:s}),er.push({u:e,v:t,y:O+a*.72,r:o,h:o*.78,haze:i});for(let r=0;r<3;r++){let r=n()*Math.PI*2,s=o*(.5+n()*.2);er.push({u:e+Math.cos(r)*o*.6,v:t+Math.sin(r)*o*.6,y:O+a*(.6+n()*.25),r:s,h:s*.8,haze:i})}}},ar=(e,t,n,r)=>{let i=r()<.72?0:r()<.5?1:3;I({u:e,v:t,L:1.9,H:.62,W:.92,a:n,kind:9,mos:i})&&I({u:e-Math.cos(n)*.15,v:t-Math.sin(n)*.15,y0:-41.38,L:1,H:.36,W:.82,a:n,kind:9,mos:i+4})},or=(e,t,n)=>{I({u:e,v:t,L:2.4,H:.5,W:1.8,a:n,kind:9,mos:1})&&I({u:e,v:t,y0:-41.5,L:.9,H:.22,W:.7,a:n,kind:9,mos:2})},sr=(e,t,n,r,i,a)=>{for(let o=1;o<a;o++){let s=o/a;I({u:e+(n-e)*s,v:t+(r-t)*s,y0:i-6.4*s*(1-s),L:.24,H:.24,W:.24,kind:6})}},cr=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=(i-2.5)*.62;I({u:e+Math.cos(n)*a,v:t+Math.sin(n)*a,y0:-40.75-r()*.25,L:.48,H:.55+r()*.3,W:.06,a:n,kind:9,mos:r()<.6?0:1})}},z=N-1.1,B=Math.max(tt+.3,nn-2.8),lr=Math.max(nt+5,B+12),V=B-4.4,H=Math.max(ot,lr-B+9);I({u:(B+lr)/2,v:z-1.7,L:lr-B,W:3.4,H:41.7,kind:1,mos:0,ends:1,balc:.45,lit:.55,keep:!0});{let t=[];for(let e=0;e<=160;e++)t.push(le(D(e/160*Math.min(at,de))));let n=(e,n)=>{let r=1/0;for(let[i,a,o]of t)Math.abs(o-n)<1.6&&Math.abs(i-e)<2.6&&(r=Math.min(r,a));return r},r=h(e.seed*4271+9>>>0);for(let e=8;e<35;e++){let t=1+ +(r()<.55);for(let i=0;i<t;i++){let t=B+1.2+r()*(lr-B-2.4),i=O+e*k,a=n(t,i+.5)-z-.55,o=r();if(o<.36){let e=Math.min(1.1,a);if(e<.35)continue;if(I({u:t,v:z+e/2,y0:i,L:2.6,H:.14,W:e,kind:9,mos:3,keep:!0}),I({u:t,v:z+e-.04,y0:i+.14,L:2.6,H:.62,W:.08,kind:9,mos:3,keep:!0}),r()<.5)for(let n=0;n<3;n++)I({u:t-.8+n*.7,v:z+e*.5,y0:i+.5,L:.5,H:.5,W:.04,kind:9,mos:r()<.6?0:1,keep:!0})}else if(o<.8){let e=Math.min(.62,a);if(e<.3)continue;I({u:t,v:z+e/2,y0:i+.25,L:.9,H:.6,W:e,kind:9,mos:8,keep:!0})}else{let e=Math.min(.9,a);if(e<.35)continue;I({u:t,v:z+e,y0:i+.88,L:2.8,H:.05,W:.05,kind:9,mos:3,keep:!0});for(let n of[-1.4,1.4])I({u:t+n,v:z+e/2,y0:i+.86,L:.06,H:.08,W:e,kind:9,mos:3,keep:!0});for(let n=0;n<4;n++)I({u:t-.9+n*.6,v:z+e,y0:i+.88-.5-r()*.25,L:.48,H:.5+r()*.25,W:.04,kind:9,mos:r()<.6?0:1,keep:!0})}}}}let ur=le(D(at)),dr=(e,t)=>[Math.floor((e-V)/H),Math.floor((t-A)/j)],ei=(e,t)=>[V+(e+.5)*H,A+(t+.5)*j],U=nn-37,ti=new Map,ni=(e,t)=>`${e},${t}`,ri=(e,t)=>{if((e===0||e===-1)&&(t===0||t===-1))return!0;let[n,r]=ei(e,t);return Math.abs(n-U)<H*.9&&Math.abs(r- -19)<j*.9},ii=on(1),W=on(4),G=W[0]-ii[0],K=W[1]-ii[1],ai=Math.hypot(G,K)||1;G/=ai,K/=ai;let oi=(e,t)=>{let n=on(1),r=Math.atan2(t-n[1],e-n[0])-Math.atan2(K,G);return Math.atan2(Math.sin(r),Math.cos(r))*180/Math.PI};function si(e,t,n,r,i,a,o){for(let s of n)for(let n of t){let t=Math.cos(n*Math.PI/180),c=Math.sin(n*Math.PI/180),[l,u]=dr(e[0]+(G*t-K*c)*s,e[1]+(G*c+K*t)*s);if(ri(l,u)||ti.has(ni(l,u)))continue;let[d,f]=ei(l,u);if(!(Math.hypot(d,f)<i||sn(d,f)<r)&&!a.some(([e,t])=>Math.hypot(e-d,t-f)<30)&&!(o&&(Math.abs(oi(d,f))<o[0]||Math.abs(oi(d,f))>o[1])))return[l,u,d,f]}if(o)return null;let[s,c]=ei(-4,-3);return[-4,-3,s,c]}let q=si(W,[18,22,14,-18,-22],[115,135,95,160],22,45,[[U,-19]],[16,24])??si(W,[14,-14,24,-24,40,-40],[115,95,150],22,45,[[U,-19]]);ti.set(ni(q[0],q[1]),`tower`);let J=Math.sign((q[2]-W[0])*-K+(q[3]-W[1])*G)||1,Y=si(W,[-16*J,-24*J,-10*J,-34*J],[70,85,55,100],16,40,[[U,-19],[q[2],q[3]]],[6,16])??si(W,[-16*J,-30*J,60*J],[70,55,100],16,40,[[U,-19],[q[2],q[3]]]);ti.set(ni(Y[0],Y[1]),`dome`),tr.push([q[2],q[3],8],[Y[2],Y[3],9]);{let e=-1/0,t=[];for(let e=-5;e<=5;e++)e!==0&&t.push({u:0,v:A+e*j,du:1,dv:0});for(let e=-6;e<=6;e++)t.push({u:V+e*H,v:0,du:0,dv:1});for(let n of t){let t=e=>Math.abs(-(e[0]-n.u)*n.dv+(e[1]-n.v)*n.du);if(P.some(e=>e[2]<-32.5&&t(e)<4)||[[U,-19,4],[U+6,-16,6.5],[q[2],q[3],11],[Y[2],Y[3],11]].some(([e,n,r])=>t([e,n])<r)||n.dv===1&&n.u>B-6&&n.u<lr+6)continue;let r=on(3.5),i=Math.abs(G*n.dv-K*n.du),a=i>.3?((n.u-r[0])*n.dv-(n.v-r[1])*n.du)/(G*n.dv-K*n.du):-1,o=i*2-(a<0?9:Math.abs(a-Math.min(70,Math.max(25,a)))/10);if(o>e){e=o;let t=on(3.5),r=(t[0]-n.u)*n.du+(t[1]-n.v)*n.dv;F={u:n.u+n.du*r,v:n.v+n.dv*r,du:n.du,dv:n.dv,half:150}}}}for(let e=-6;e<=9;e++)for(let t of[-1,1]){let n=e*6,r=A+t*3.5;t<0&&Math.abs(n-ur[0])<12||I({u:n,v:r,y0:O,L:.12,H:2.8,W:.12,kind:2})&&I({u:n,v:r-t*.3,y0:-39.25,L:.45,H:.16,W:.75,kind:6})}let ci=_===0?70:_===1?95:120,li=_===0?38:_===1?52:66,ui=-ci,di=ci,ea=-ci,ta=ci;for(let e of P)ui=Math.min(ui,e[0]-li),di=Math.max(di,e[0]+li),ea=Math.min(ea,e[1]-li),ta=Math.max(ta,e[1]+li);for(let t=Math.floor((ea-A)/j);t<=Math.ceil((ta-A)/j);t++)for(let n=Math.floor((ui-V)/H);n<=Math.ceil((di-V)/H);n++){let r=A+t*j+3.8,i=A+(t+1)*j-3.8,a=V+n*H+3.8,o=V+(n+1)*H-3.8,s=(a+o)/2,c=(r+i)/2,l=Math.hypot(s,c),u=sn(s,c);if(l>ci&&u>li)continue;let d=h(e.seed*131+(t+10)*977+(n+10)*61>>>0),f=Math.min(l,u),p=f>95?.3:f>50?.16:0,m=ti.get(ni(n,t));if(m===`tower`){for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])R(s+e*6.8,c+t*8.8,d,.8,p);continue}if(m===`dome`){I({u:s,v:r+1.6,L:o-a-2,W:2.6,H:k*2,lit:.85,haze:p,mos:2,ends:3,keep:!0}),I({u:s,v:i-1.6,L:o-a-2,W:2.6,H:k*2,lit:.85,haze:p,mos:2,ends:3,keep:!0});continue}if(U+9>a-3&&U-3<o+3&&-13>r-3&&-22<i+3){R(s+4,c+5,d,1.1,p),R(s-6,c+7,d,1,p);continue}if(n===0&&t===-1){I({u:s,v:r+2,L:o-a-4,W:3,H:k*1.4,lit:.8}),R(a+3,r+7,d,1),R(o-4,r+9,d,.9);continue}if(n===0&&t===0){let e=I({u:s,v:i-1.4,L:o-a-1,W:2.6,H:k*5,mos:1,ends:3,balc:.6,lit:.55}),t=I({u:a+1.4,v:c+3,L:i-r-9,W:2.6,H:k*5,a:Math.PI/2,mos:2,ends:1,balc:.6,lit:.55}),n=I({u:o-1.4,v:c+3,L:i-r-9,W:2.6,H:k*5,a:Math.PI/2,mos:0,ends:1,balc:.6,lit:.55});for(let r of[e,t,n])L(r,d);I({u:s-3,v:r+2.2,L:Math.min(9,o-a-8),W:4,H:k*1.6,lit:.9});for(let e=0;e<4;e++)R(a+6+e/3*(o-a-12),c+1+e%2*5,d,.95+e%2*.1);for(let e of[c+1,c+8])sr(a+2.7,e,o-2.7,e+2,-38.04,18);or(s+1.5,c-3.5,.2),or(a+5,i-5,1.4);for(let e=0;e<5;e++)ar(a+4.5+e*2.6,i-3.6,0,d);for(let e=0;e<3;e++)ar(o-3.8,c+6+e*2.4,Math.PI/2,d);cr(a+4.2,c+4,Math.PI/2,d);continue}if(n===-1&&t===0){L(I({u:o-2.5,v:14.8,L:14,W:5,H:33,a:Math.PI/2,kind:0,mos:3,ends:2,balc:.35,lit:.46}),d),R(o-9,r+3,d,1.05),R(a+4,r+6,d,.95);continue}if(n===-1&&t===-1){L(I({u:s+1,v:z-1.9,L:o-a-2,W:3.8,H:k*16,kind:1,mos:2,ends:2,balc:.4,lit:.45,keep:!0}),d),R(s,r+4,d,1);continue}let g=d()*4|0;if(sn(s,c,.4,4)<40){let e=0,t=1/0;for(let n=Math.round(.4/M);n<=Math.round(4/M);n++){let r=Math.hypot(P[n][0]-s,P[n][1]-c);r<t&&([t,e]=[r,n])}let n=P[e][0]-s,l=P[e][1]-c,u=Math.abs(n)>Math.abs(l),f=(u?n:l)>0?1:2,m=f===1?1:-1,h=[9,12,9,16][d()*4|0];if(u){let e=o-a-2;L(I({u:s+m,v:r+2.2,L:e,W:2.6,H:k*h,mos:g,ends:f,balc:.55,lit:.5,haze:p,screen:+(d()<.3)}),d),L(I({u:s+m*3,v:i-2.2,L:e-6,W:2.6,H:k*9,mos:(g+1)%4,ends:f,balc:.5,lit:.5,haze:p}),d),L(I({u:s-m*(e/2-2.6),v:c,L:4.6,W:4.6,H:k*16,kind:1,mos:(g+2)%4,ends:f,balc:.45,haze:p}),d);for(let e=r+1;e<=i-1;e+=5.4)R(m>0?o+.9:a-.9,e,d,.85,p)}else{let e=i-r-2;L(I({u:a+2.2,v:c+m,L:e,W:2.6,H:k*h,a:Math.PI/2,mos:g,ends:f,balc:.55,lit:.5,haze:p,screen:+(d()<.3)}),d),L(I({u:o-2.2,v:c+m*3,L:e-6,W:2.6,H:k*9,a:Math.PI/2,mos:(g+1)%4,ends:f,balc:.5,lit:.5,haze:p}),d),L(I({u:s,v:c-m*(e/2-2.6),L:4.6,W:4.6,H:k*16,kind:1,a:Math.PI/2,mos:(g+2)%4,ends:f,balc:.45,haze:p}),d);for(let e=a+1;e<=o-1;e+=5.4)R(e,m>0?i+.9:r-.9,d,.85,p)}if(R(s,c-2,d,1,p),R(s+3,c+4,d,.9,p),or(s-2.5,c+1.5,d()*3),u){sr(a+2,r+3.6,o-2,i-3.6,-37.05,20);for(let e=0;e<4;e++)ar(s-5+e*2.6,r+4.3,0,d)}else{sr(a+3.6,r+2,o-3.6,i-2,-37.05,20);for(let e=0;e<4;e++)ar(a+4.3,c-5+e*2.6,Math.PI/2,d)}continue}let _=d(),v=[5,9,9,12,16][d()*5|0];if(_<.5){let e=o-a-1,t=I({u:s,v:r+1.4,L:e,W:2.6,H:k*v,mos:g,ends:3,haze:p,screen:+(d()<.15)}),n=I({u:s+(d()-.5)*3,v:i-1.4,L:e*(.7+d()*.25),W:2.6,H:k*(v===16?9:v),mos:g,ends:3,haze:p}),l=I({u:a+1.4,v:c,L:i-r-8,W:2.6,H:k*5,a:Math.PI/2,mos:(g+1)%4,ends:3,haze:p});for(let e of[t,n,l])L(e,d);R(s+2,c-2,d,1,p),d()<.7&&R(s-4,c+3,d,.9,p)}else if(_<.8){for(let e=0;e<2;e++)L(I({u:a+4+e*(o-a-8),v:r+4+e*(i-r-8),L:4.4,W:4.4,H:k*16,kind:1,mos:g,ends:1+e,haze:p,balc:.5}),d);I({u:s+3,v:c-4,L:7,W:3.5,H:k*1.5,haze:p,lit:.9}),R(s-3,c+2,d,1,p)}else L(I({u:s,v:c,L:i-r-2,W:2.8,H:k*12,a:Math.PI/2,mos:g,ends:3,haze:p,screen:1}),d),R(s+5,c,d,1,p),R(s-5,c+4,d,1,p)}let na=[E(0,0,O),E(0,0,O)],ra=0;if(F){let e=F;ra=Math.atan2(e.dv,e.du),I({u:e.u,v:e.v,y0:-36.5,L:e.half*2,H:1,W:3.4,a:ra,kind:8,keep:!0});for(let t=-e.half+4;t<e.half;t+=9)I({u:e.u+e.du*t,v:e.v+e.dv*t,L:.9,H:5.5,W:1.3,a:ra,kind:8,keep:!0});I({u:e.u,v:e.v,y0:-37.1,L:15,H:k*3,W:5,a:ra,kind:0,mos:1,ends:3,lit:.92,screen:1,keep:!0}),na=[E(e.u-e.du*e.half,e.v-e.dv*e.half,-35.5),E(e.u+e.du*e.half,e.v+e.dv*e.half,-35.5)]}let ia=_===0?70:_===1?170:320;for(let e=0;e<ia;e++){let e=C()*Math.PI*2,t=120+C()**.8*200,n=5+C()*C()*26,r=un[0]+Math.cos(e)*t,i=un[1]+Math.sin(e)*t,a=4+C()*9,o=3+C()*3,s=C()*Math.PI;Math.hypot(r,i)<ci+6||sn(r,i)<li+6||I({u:r,v:i,L:a,W:o,H:n,a:s,kind:3,haze:t>230?.6:.4,lit:.3})}let aa=[],oa=[],X=e=>(aa.push(e),e),Z=e=>(oa.push(e),e),sa=new t,ca=new l,la=new n(0,1,0),ua=new n,da=new n,eo=X(function(e){return new r({uniforms:b(e),vertexShader:re,fragmentShader:ie})}(v)),to=(t,n)=>{let r=Z(new d(1,1,1)),i=new Float32Array(t.length*4),a=new Float32Array(t.length*4),c=new p(r,eo,t.length);return t.forEach((t,r)=>{ua.set(s*t.v,t.y0+t.H/2,t.u),ca.setFromAxisAngle(la,Math.atan2(-Math.cos(t.a),s*Math.sin(t.a))),sa.compose(ua,ca,da.set(t.L,t.H,t.W)),c.setMatrixAt(r,sa),i.set([(e.seed*31+n+r*17)%97,t.kind,t.haze,t.mos],r*4),a.set([t.balc,t.screen,t.lit,t.ends],r*4)}),r.setAttribute(`aInfo`,new o(i,4)),r.setAttribute(`aMore`,new o(a,4)),c.frustumCulled=!1,c},no=to(dn,0);w.add(no);let ro=[],io=5.6;if(F){let e=[];for(let t=0;t<5;t++)e.push({u:(t-2)*io,v:0,y0:.05,L:5.3,H:1.7,W:1.45,a:0,kind:7,haze:0,mos:-1,ends:0,balc:0,screen:0,lit:1});for(let t of[-1,1]){let n=new u,r=to(e,t>0?40:0);r.position.x=t*.78,n.add(r),n.rotation.y=Math.atan2(s*Math.sin(ra),Math.cos(ra)),w.add(n),ro.push(n)}}let ao=Z(ne(_===0?10:14,_===0?6:9,.16,.07)),oo=new Float32Array(er.length*4),so=new p(ao,X(function(e){return new r({uniforms:b(e),vertexShader:ae,fragmentShader:oe})}(v)),er.length);er.forEach((e,t)=>{sa.compose(ua.set(s*e.v,e.y,e.u),ca.identity(),da.set(e.r,e.h,e.r)),so.setMatrixAt(t,sa),oo.set([t*1.7,0,e.haze,0],t*4)}),ao.setAttribute(`aInfo`,new o(oo,4));let co=new p(ao,X(se(v,3.2)),er.length);co.instanceMatrix=so.instanceMatrix,so.frustumCulled=co.frustumCulled=!1,w.add(so,co);let lo=(e,t,n)=>!P.some(r=>r[2]>10&&r[2]<29&&Math.hypot(r[0]-e,r[1]-t)<n+4),uo=on(2.6),es=[];for(let[e,t]of[[95,-40],[110,10],[100,55],[140,-15],[150,40]])es.push([uo[0]+G*e-K*t,uo[1]+K*e+G*t]);let ts=ue(v,{rnd:h(e.seed*3301+77>>>0),quality:_,side:s,center:un,banks:es,free:lo});oa.push(ts.geometry),aa.push(ts.material),w.add(ts);let ns=new f(Z(y([430,0,0,0],64)),X(function(e,t,n,i){return new r({uniforms:{...b(e),uAv:{value:t},uPitch:{value:new a(...n)},uCross:{value:i}},vertexShader:`
      varying vec2 vL;
      varying vec3 vW;
      void main() { vL = position.xz; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${x}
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
        ${S}
      }
    `})}(v,A,[j,H],V)));ns.position.y=O;let Q=new f(Z(te(32,16)),X(function(e,t){return new r({side:1,depthWrite:!1,uniforms:{...b(e),uStars:{value:+!!t}},vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${x}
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
        ${S}
      }
    `})}(v,_>0)));Q.scale.setScalar(370),Q.renderOrder=-10,Q.frustumCulled=!1;let rs=new n;Q.onBeforeRender=(e,t,n)=>{rs.setFromMatrixPosition(n.matrixWorld),w.worldToLocal(rs),Q.position.copy(rs),Q.updateMatrixWorld(),Q.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,Q.matrixWorld)},w.add(ns,Q);let is=(e,t,n,r,i=2)=>{let a=new u;a.position.set(s*n,O,t),a.add(new f(e,r)),i>0&&a.add(new f(e,X(se(v,i)))),w.add(a)},as=(e,t,r=0)=>new n(s*t,r,e).applyMatrix4(w.matrix);w.updateMatrix();{let[,,e,t]=q,r=2.1,i=[0,0,.75,0,.6,9,.55,12.2,2.5,12.6,2.5,13.4,1.9,14.2,2,14.8,.5,15.6,.42,24,1,24.4,.9,25.3,.32,25.8,.25,31,.08,31.5,.06,40,0,40].map((e,t)=>t%2?e*r:e*1.495),a=X(ce(v,{haze:.12,center:as(e,t),bands:[-14.7,-11.549999999999997,10.080000000000005],top:42}));is(Z(y(i,16)),e,t,a,2.4);let o=Z(y([.45*r,0,.22*r,1],6)),c=new n(s*t,-18.9,e),l=8.2225;for(let r=0;r<3;r++){let i=r/3*Math.PI*2+.4,u=new n(s*(t+Math.sin(i)*l),O,e+Math.cos(i)*l),d=c.clone().sub(u),p=new f(o,a);p.position.copy(u),p.quaternion.setFromUnitVectors(la,d.clone().normalize()),p.scale.set(1,d.length(),1),w.add(p)}}{let e=as(U,-19);is(Z(y([0,0,1.5,0,1.5,2,1.15,2.2,.85,19,1.35,19.4,1.35,20.1,.95,20.3,.95,22.6,1.1,22.9,.8,23.3,0,25.6],8)),U,-19,X(ce(v,{haze:.1,center:e,bands:[-20.6]})),2);let t=as(U+6,-16);is(Z(y([0,0,4,0,4,3.2,3.4,3.4],16)),U+6,-16,X(ce(v,{haze:.1,center:t})),2);let n=[];for(let e=0;e<=10;e++){let t=e/10;n.push(3.6*Math.sin(Math.PI*.62*t+.25)*(1-t*t*.35)*(1-t)+.001,3.3+t*5.4)}n.push(0,9.6);let r=new f(Z(y(n,20)),X(ce(v,{haze:.1,center:t,tile:!0})));r.position.set(s*-16,O,U+6),w.add(r)}{let[,,e,t]=Y,n=as(e,t);is(Z(y([0,0,8.6,0,8.6,2.6,8.2,2.8],24)),e,t,X(ce(v,{haze:.08,center:n,bands:[-40.6]})),2.2);let r=[];for(let e=0;e<=8;e++){let t=e/8;r.push(8.3*Math.cos(t*Math.PI/2)+.001,2.8+5.2*Math.sin(t*Math.PI/2))}is(Z(y(r,32)),e,t,X(ce(v,{haze:.08,center:n,tile:!0})),2.2)}let os=e=>{let t=e.timeline.cues.find(e=>e.type===`fx.hole`||e.type===`dragon.strike`);return t?t.at:-1/0},ss=ei(0,0),cs={tower:E(q[2],q[3],O),towerTop:E(q[2],q[3],42),minaret:E(U,-19,O),dome:E(Y[2],Y[3],O),yard:E(ss[0],ss[1],O),metro:na,clouds:[14,27]},$=F;return{name:`city`,group:w,marks:cs,update:e=>{v.uPose.value=e.poseT;let t=e.timeline.last(`dragon.dive`,e.poseT),n=0;if(t&&t.local<Math.min(at,2.9583333333333335)){let e=t.local,r=D(e),i=D(e+1/120),a=Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])*120;n=Math.min(1,Math.max(0,(a-5)/25))}v.uStreak.value=n,v.uHole.value.z=t&&t.local>1?-1:ee;let r=e.timeline.last(`world.flash`,e.poseT);r?(v.uFlash.value.set(r.cue.p.at[0],r.cue.p.at[1],r.cue.p.at[2],r.local),v.uFlashDur.value=r.cue.dur>0?r.cue.dur:.5):v.uFlash.value.w=-1,$&&ro.forEach((t,n)=>{let r=$.half*2-5*io,i=((e.poseT*15+(n?46:38))%r+r)%r-r/2,a=n===0?i:-i;t.position.set(s*($.v+$.dv*a),-35.5,$.u+$.du*a)}),w.visible=e.t>=os(e)-1e-6},warm:async(e,t,n)=>{let r=w.visible,i=e.getRenderTarget();w.visible=!0,n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(w,t)}finally{e.setRenderTarget(i),w.visible=r}en?.dispose(),en=null},probe:()=>({visible:+!!w.visible,streak:v.uStreak.value,flash:v.uFlash.value.w}),dispose:()=>{for(let e of oa)e.dispose();for(let e of aa)e.dispose();no.dispose(),so.dispose(),ts.dispose()}}}var en=null;async function tn(e,t,n){if(en)return;en=N({head:[0,0,0],dir:[0,1],seed:1,quality:0});let r=en,i=e.getRenderTarget();n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(r.group,t)}finally{e.setRenderTarget(i)}}function nn(e,t){if(!t)return 1;let n=Math.hypot(t[0],t[2]);return n<.001||(t[0]*e[1]-t[2]*e[0])/n>=0?1:-1}export{tt as CITY_GROUND,T as CLOUD_BASE,le as CLOUD_TOP,nt as FLOOR,nn as chaseSide,N as createCityChunk,et as n,D as t,tn as warmCityMaterials};