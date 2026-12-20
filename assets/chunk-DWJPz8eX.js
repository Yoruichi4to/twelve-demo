import{A as e,B as t,C as n,F as r,S as i,V as a,_ as o,a as s,i as c,m as l,r as u,v as d,z as f}from"./three-1ZEkNP9n.js";import{s as p}from"./ease-DeQYeYsc.js";import{n as ee}from"./rng-BmyCmsIb.js";import{i as m,n as h,r as g,t as _}from"./shared-qpGu8x6o.js";var v=e=>({cNight:h(m.night),cHi:h(m.nightHi),cInk:h(m.ink),cMos:h(m.mosaic),cMosW:h(m.mosaicWhite),cWin:h(m.window),uKey:g.uKeyDir,uRes:g.uResolution,uPose:e.uPose,uSide:e.uSide,uStreak:e.uStreak,uHole:e.uHole}),y=`
uniform vec3 cNight, cHi, cInk, cMos, cMosW, cWin, uKey;
uniform vec2 uRes;
uniform float uPose, uSide, uStreak;
uniform vec3 uHole;
// Пока камера над листом, город виден только сквозь пробоину: луч к точке должен пройти
// плоскость листа внутри радиуса. Иначе у края листа торчали бы дома.
bool outside(vec3 w) {
  // камера у самого листа (сбоку от пробоины, чуть ниже/выше) видит город целиком
  if (cameraPosition.y <= 0.25) return false;
  if (w.y >= 0.0) return true;
  vec2 xz = mix(cameraPosition.xz, w.xz, cameraPosition.y / (cameraPosition.y - w.y));
  return length(xz - uHole.xy) > uHole.z;
}
${_}
float boil() { return floor(uPose * 12.0); }
// Линия тушью: d расстояние в мировых единицах, w толщина в пикселях кадра высотой 1920.
float inkLine(float d, float w) {
  float fw = max(fwidth(d), 1e-6);
  float px = w * uRes.y / 1920.0 * fw;
  return 1.0 - smoothstep(px * 0.5, px * 0.5 + fw, d);
}
float fillSd(float d) { float fw = max(fwidth(d), 1e-6); return 1.0 - smoothstep(-fw * 0.5, fw * 0.5, d); }
float rectSd(vec2 p, vec2 c, vec2 h) { vec2 d = abs(p - c) - h; return max(d.x, d.y); }
float starSd(vec2 p, float r) { vec2 a = abs(p); return min(max(a.x, a.y) - r, (a.x + a.y) * 0.70710678 - r); }
`,b=`
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
`,te=`
attribute vec4 aInfo;   // зерно, вид, дымка, мозаика (-1 нет)
attribute vec4 aMore;   // доля балконов, решётка-панджара, доля горящих окон, торцы с мозаикой (1 +x, 2 −x, 3 оба)
varying vec3 vO, vS, vNo, vNw, vW;
varying vec4 vInfo, vMore;
void main() {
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
`,ne=`
${y}
varying vec3 vO, vS, vNo, vNw, vW;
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

  if (kind > 5.5) {
    // плафон фонаря: светится
    col = cWin; glow = 1.0;
  } else if (kind > 4.5) {
    // ствол чинары: пятнистая светлая кора
    float b = vnoise(vec2(p.x * 7.0, p.y * 3.0) + seed);
    col = mix(mix(cHi, cMosW, 0.55 * lit + 0.2), cNight, step(0.55, b) * 0.7);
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
    // мелкая плитка вдали: узор гаснет в средний тон, без «штрихкода»
    float v = mix(0.38, mosaic(m, mosId), smoothstep(2.5, 6.0, tilePx));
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
    vec2 wh = far > 0.5 ? vec2(0.28, 0.25) : vec2(0.33, 0.3);
    // чем быстрее, тем уже и длиннее полоса (ступенями по скорости, без плавного перехода)
    float thin = floor(clamp((stk - 0.22) / 0.5, 0.0, 1.0) * 3.0) / 3.0;
    wh = vec2(wh.x * (1.0 - bar * (0.3 + 0.45 * thin)), mix(wh.y, 0.56, bar));
    float wsd = rectSd(q, vec2(0.5, 0.52), wh) * K;
    vec2 wq = (q - vec2(0.5, 0.52) + wh) / (2.0 * wh);
    float wk = K * 2.0 * (wh.x + wh.y) * 0.5;
    vec3 lc = mix(cWin, cMos, step(h2, 0.12));
    vec3 lwc = (far > 0.5 || lod2 < 0.5 || bar > 0.01) ? lc : story(wq, h3, lc, lod3, wk);
    lwc = mix(lwc, cNight, lw(min(abs(wq.x - 0.5) * wh.x * 2.0 * C, abs(wq.y - 0.62) * wh.y * 2.0 * F), 1.3) * (1.0 - far) * lod1 * (1.0 - bar));
    vec3 dwc = mix(cNight, cInk, 0.45);
    dwc = mix(dwc, cHi, fw((abs(wq.x + wq.y * 0.7 - 0.55 - h2 * 0.5) - 0.045) * wk) * step(0.45, h3) * (1.0 - far) * lod2 * (1.0 - bar));
    vec3 wc = mix(dwc, lwc, on);
    float inW = fw(wsd) * upper;
    col = mix(col, wc, inW);
    glow = max(glow, inW * on);
    col = mix(col, cInk, lw(abs(wsd), 1.4) * (1.0 - far) * lod1 * upper);
    // балкон: бортик с прутьями, иногда бельё
    float bal = step(hash12(vec2(floor(id.x * 0.5), seed + 1.0)), vMore.x) * (1.0 - far) * upper * (1.0 - bar);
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
    float scr = lw(dd * 0.8, 2.6 + 1.2 * lit) * step(0.5, vMore.y) * step(0.5, id.y);
    col = mix(col, mix(cMosW, cHi, 0.35 + 0.4 * (1.0 - lit)), scr);
    glow *= 1.0 - scr;
  }

  // контур по рёбрам: толщина гуляет вдоль ребра, кипит с позой
  vec2 e2 = min(p, sz - p);
  float ed = min(e2.x, e2.y);
  float wob = 0.65 + 0.7 * vnoise(vec2((p.x + p.y) * 0.9 + seed, boil() * 0.37));
  float w = (kind > 2.5 && kind < 3.5 ? 1.6 : kind > 4.5 ? 1.5 : 3.4) * wob;
  col = mix(col, cInk, lw(ed, w) * (1.0 - step(5.5, kind)));

  col = mix(col, cHi, haze * (1.0 - glow * 0.75));
  ${b}
}
`,re=`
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
`,ie=`
${y}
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
  ${b}
}
`,x=`
uniform float uWidth;
uniform vec2 uRes;
uniform float uPose;
varying vec3 vW;
${_}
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
`;function ae(e,t){return new r({side:1,uniforms:{...v(e),uWidth:{value:t}},vertexShader:x,fragmentShader:`${y}
varying vec3 vW;
void main() { if (outside(vW)) discard; vec3 col = cInk; ${b} }`})}var S=`
varying vec3 vN, vV, vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vV = mv.xyz;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;function C(e,t){let n=(t.bands??[]).concat([1e4,1e4,1e4,1e4]).slice(0,4);return new r({uniforms:{...v(e),uCenter:{value:t.center},uHaze:{value:t.haze},uTile:{value:+!!t.tile},uBands:{value:new a(...n)},uTop:{value:t.top??1e4}},vertexShader:S,fragmentShader:`
      ${y}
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
        ${b}
      }
    `})}var w=-42,T=1.1,E=-42,D=T,oe=.5,se=.875,O=3.2,k=4,ce=30,le=26;function A(a){let s=a.side??1,[c,m]=a.dir,h=a.quality,g={uPose:{value:0},uSide:{value:s},uStreak:{value:0},uHole:{value:new t(a.head[0],a.head[2],a.portal??3)}},_=ee(a.seed*7919+1013>>>0),x=new l;x.name=`city`,x.position.set(a.head[0],0,a.head[2]),x.rotation.y=Math.atan2(c,m);let S=[m,-c],w=e=>{let t=e[0]-a.head[0],n=e[2]-a.head[2];return[t*c+n*m,(t*S[0]+n*S[1])*s,e[1]]},T=a.diveHead??(e=>{let t=12*p(e/oe),n=Math.sin(t*.9)*.45*Math.min(1,t*.5),r=t*.28;return[a.head[0]+c*r-S[0]*n,-.3-t*.96,a.head[2]+m*r-S[1]*n]}),A=0,N=0,P=0,de=0;for(let e=0;e<=96;e++){let[t,n]=w(T(e/96*O));A=Math.min(A,t),N=Math.max(N,t),P=Math.min(P,n),de=Math.max(de,n)}let F=w(T(se))[0],I=[],L=[],R=e=>{let t={y0:E,a:0,kind:0,haze:0,mos:-1,ends:0,balc:.3,screen:0,lit:.42,...e};return I.push(t),t},z=(e,t)=>{let n=e.y0+e.H,r=e.L>8?2:1,i=Math.cos(e.a),a=Math.sin(e.a);for(let o=0;o<r;o++){let s=(r===1?0:(o/(r-1)-.5)*.6)*e.L+(t()-.5)*.8;R({u:e.u+i*s,v:e.v+a*s,y0:n,L:1.6,H:1.1,W:1.4,a:e.a,kind:2,haze:e.haze})}if(t()<.6){let r=(t()-.5)*e.L*.7;R({u:e.u+i*r+.4,v:e.v+a*r,y0:n,L:.09,H:1.6+t()*2.2,W:.09,kind:2,haze:e.haze})}},B=(e,t,n,r=1,i=0)=>{let a=(6.5+n()*2.5)*r;R({u:e,v:t,y0:E,L:.42*r,H:a*.62,W:.42*r,kind:5,haze:i,a:n()*3});let o=(2.4+n()*1)*r;L.push({u:e,v:t,y:E+a*.72,r:o,h:o*.78,haze:i});for(let r=0;r<3;r++){let r=n()*Math.PI*2,s=o*(.5+n()*.2);L.push({u:e+Math.cos(r)*o*.6,v:t+Math.sin(r)*o*.6,y:E+a*(.6+n()*.25),r:s,h:s*.8,haze:i})}},et=P-1.1,V=Math.max(A+.3,F-2.8),H=Math.max(N+5,V+12),U=V-4.4,W=Math.max(le,H-V+9);R({u:(V+H)/2,v:et-1.7,L:H-V,W:3.4,H:41.7,kind:1,mos:0,ends:1,balc:.45,lit:.55});let tt=w(T(O)),nt=F-70,G=F-37;for(let e=-6;e<=9;e++)for(let t of[-1,1]){let n=e*6,r=k+t*3.5;t<0&&Math.abs(n-tt[0])<12||(R({u:n,v:r,y0:E,L:.12,H:2.8,W:.12,kind:2}),R({u:n,v:r-t*.3,y0:-39.25,L:.45,H:.16,W:.75,kind:6}))}let rt=h===0?55:78;for(let e=-3;e<=2;e++)for(let t=-3;t<=3;t++){let n=k+e*ce+3.8,r=k+(e+1)*ce-3.8,i=U+t*W+3.8,o=U+(t+1)*W-3.8,s=(i+o)/2,c=(n+r)/2;if(Math.hypot(s,c)>rt)continue;let l=ee(a.seed*131+(e+10)*977+(t+10)*61>>>0),u=Math.hypot(s,c)>50?.22:0;if(G+9>i-3&&G-3<o+3&&-18>n-3&&-27<r+3){B(s+4,c+5,l,1.1,u),B(s-6,c+7,l,1,u);continue}if(t===0&&e===-1){R({u:s,v:n+2,L:o-i-4,W:3,H:D*1.4,lit:.8}),B(i+3,n+7,l,1),B(o-4,n+9,l,.9);continue}if(t===0&&e===0){let e=R({u:s,v:r-1.4,L:o-i-1,W:2.6,H:D*5,mos:1,ends:3,balc:.6,lit:.55}),t=R({u:i+1.4,v:c+3,L:r-n-9,W:2.6,H:D*5,a:Math.PI/2,mos:2,ends:1,balc:.6,lit:.55}),a=R({u:o-1.4,v:c+3,L:r-n-9,W:2.6,H:D*5,a:Math.PI/2,mos:0,ends:1,balc:.6,lit:.55});for(let n of[e,t,a])z(n,l);R({u:s-3,v:n+2.2,L:Math.min(9,o-i-8),W:4,H:D*1.6,lit:.9});for(let e=0;e<4;e++)B(i+6+e/3*(o-i-12),c+1+e%2*5,l,.95+e%2*.1);continue}if(t===-1&&e===0){z(R({u:o-2.5,v:14.8,L:14,W:5,H:33,a:Math.PI/2,kind:0,mos:3,ends:2,balc:.35,lit:.46}),l),B(o-9,n+3,l,1.05),B(i+4,n+6,l,.95);continue}if(t===-1&&e===-1){z(R({u:s+1,v:et-1.9,L:o-i-2,W:3.8,H:D*16,kind:1,mos:2,ends:2,balc:.4,lit:.45}),l),B(s,n+4,l,1);continue}let d=l(),f=l()*4|0,p=[5,9,9,12,16][l()*5|0];if(d<.5){let e=o-i-1,t=R({u:s,v:n+1.4,L:e,W:2.6,H:D*p,mos:f,ends:3,haze:u,screen:+(l()<.15)}),a=R({u:s+(l()-.5)*3,v:r-1.4,L:e*(.7+l()*.25),W:2.6,H:D*(p===16?9:p),mos:f,ends:3,haze:u}),d=R({u:i+1.4,v:c,L:r-n-8,W:2.6,H:D*5,a:Math.PI/2,mos:(f+1)%4,ends:3,haze:u});for(let e of[t,a,d])z(e,l);B(s+2,c-2,l,1,u),l()<.7&&B(s-4,c+3,l,.9,u)}else if(d<.8){for(let e=0;e<2;e++)z(R({u:i+4+e*(o-i-8),v:n+4+e*(r-n-8),L:4.4,W:4.4,H:D*16,kind:1,mos:f,ends:1+e,haze:u,balc:.5}),l);R({u:s+3,v:c-4,L:7,W:3.5,H:D*1.5,haze:u,lit:.9}),B(s-3,c+2,l,1,u)}else z(R({u:s,v:c,L:r-n-2,W:2.8,H:D*12,a:Math.PI/2,mos:f,ends:3,haze:u,screen:1}),l),B(s+5,c,l,1,u),B(s-5,c+4,l,1,u)}let it=h===0?0:h===1?170:280;for(let e=0;e<it;e++){let e=_()*Math.PI*2,t=86+_()**.8*95,n=5+_()*_()*26;R({u:Math.cos(e)*t,v:Math.sin(e)*t,L:4+_()*9,W:3+_()*3,H:n,a:_()*Math.PI,kind:3,haze:t>125?.6:.4,lit:.3})}let at=[],ot=[],K=e=>(at.push(e),e),q=e=>(ot.push(e),e),st=q(new u(1,1,1)),ct=new Float32Array(I.length*4),lt=new Float32Array(I.length*4),J=new d(st,K(function(e){return new r({uniforms:v(e),vertexShader:te,fragmentShader:ne})}(g)),I.length),Y=new i,ut=new e,dt=new t(0,1,0),en=new t,tn=new t;I.forEach((e,t)=>{en.set(s*e.v,e.y0+e.H/2,e.u),ut.setFromAxisAngle(dt,Math.atan2(-Math.cos(e.a),s*Math.sin(e.a))),Y.compose(en,ut,tn.set(e.L,e.H,e.W)),J.setMatrixAt(t,Y),ct.set([(a.seed*31+t*17)%97,e.kind,e.haze,e.mos],t*4),lt.set([e.balc,e.screen,e.lit,e.ends],t*4)}),st.setAttribute(`aInfo`,new o(ct,4)),st.setAttribute(`aMore`,new o(lt,4)),J.frustumCulled=!1,x.add(J);let X=q(ue(h===0?12:20,h===0?7:12));{let e=X.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=Math.atan2(i,n),o=1+.16*Math.sin(5*a+2.1*r)*Math.cos(3.2*r+a)+.07*Math.sin(9*a-4*r);e.setXYZ(t,n*o,r*(.92+.12*Math.max(0,r))*o,i*o)}}let nn=new Float32Array(L.length*4),Z=new d(X,K(function(e){return new r({uniforms:v(e),vertexShader:re,fragmentShader:ie})}(g)),L.length);L.forEach((e,t)=>{Y.compose(en.set(s*e.v,e.y,e.u),ut.identity(),tn.set(e.r,e.h,e.r)),Z.setMatrixAt(t,Y),nn.set([t*1.7,0,e.haze,0],t*4)}),X.setAttribute(`aInfo`,new o(nn,4));let rn=new d(X,K(ae(g,3.2)),L.length);rn.instanceMatrix=Z.instanceMatrix,Z.frustumCulled=rn.frustumCulled=!1,x.add(Z,rn);let an=new n(q(j([210,0,0,0],48)),K(function(e,t,n,i){return new r({uniforms:{...v(e),uAv:{value:t},uPitch:{value:new f(...n)},uCross:{value:i}},vertexShader:`
      varying vec2 vL;
      varying vec3 vW;
      void main() { vL = position.xz; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${y}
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
          col = mix(col, cInk, car);
          float fr = float(s) > 0.0 ? 0.0 : 1.0;
          float lights = fillSd(length(vec2(abs(fx - (fr - 0.5) * 1.7), abs(lane) - 0.25)) - max(0.13, min(pxg * 0.45, 0.3))) * on * roadV;
          col = mix(col, cWin, lights);
        }
        ${b}
      }
    `})}(g,k,[ce,W],U)));an.position.y=E;let on=q(ue(32,16)),Q=new n(on,K(function(e,t){return new r({side:1,depthWrite:!1,uniforms:{...v(e),uStars:{value:+!!t}},vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      ${y}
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
        vec2 sp = vec2(atan(d.z, d.x) * 60.0, e * 60.0);
        vec2 cell = floor(sp);
        float h = hash12(cell);
        float tw = step(0.3, hash12(cell + floor(uPose * 12.0 / 4.0)));
        float star = step(0.985, h) * fillSd(length(fract(sp) - 0.5) - 0.08 - 0.06 * tw) * step(0.18, e) * uStars;
        col = mix(col, cMosW, star);
        ${b}
      }
    `})}(g,h>0)));Q.scale.setScalar(240),Q.position.y=-22,Q.renderOrder=-10,Q.frustumCulled=!1,x.add(an,Q);let $=(e,t,r,i,a=2)=>{let o=new l;o.position.set(s*r,E,t),o.add(new n(e,i)),a>0&&o.add(new n(e,K(ae(g,a)))),x.add(o)},sn=(e,n,r=0)=>new t(s*n,r,e).applyMatrix4(x.matrix);x.updateMatrix();{let e=nt,r=[0,0,.75,0,.6,9,.55,12.2,2.5,12.6,2.5,13.4,1.9,14.2,2,14.8,.5,15.6,.42,24,1,24.4,.9,25.3,.32,25.8,.25,31,.08,31.5,.06,40,0,40],i=K(C(g,{haze:.12,center:sn(e,-46),bands:[-29,-27.5,-17.2],top:-2}));$(q(j(r,16)),e,-46,i,2.4);let a=q(j([.45,0,.22,1],6)),o=new t(s*-46,-31,e);for(let r=0;r<3;r++){let c=r/3*Math.PI*2+.4,l=new t(s*(-46+Math.sin(c)*5.5),E,e+Math.cos(c)*5.5),u=o.clone().sub(l),d=new n(a,i);d.position.copy(l),d.quaternion.setFromUnitVectors(dt,u.clone().normalize()),d.scale.set(1,u.length(),1),x.add(d)}}{let e=G,t=sn(e,-24);$(q(j([0,0,1.5,0,1.5,2,1.15,2.2,.85,19,1.35,19.4,1.35,20.1,.95,20.3,.95,22.6,1.1,22.9,.8,23.3,0,25.6],8)),e,-24,K(C(g,{haze:.1,center:t,bands:[-20.6]})),2);let r=sn(e+6,-21);$(q(j([0,0,4,0,4,3.2,3.4,3.4],16)),e+6,-21,K(C(g,{haze:.1,center:r})),2);let i=[];for(let e=0;e<=10;e++){let t=e/10;i.push(3.6*Math.sin(Math.PI*.62*t+.25)*(1-t*t*.35)*(1-t)+.001,3.3+t*5.4)}i.push(0,9.6);let a=new n(q(j(i,20)),K(C(g,{haze:.1,center:r,tile:!0})));a.position.set(s*-21,E,e+6),x.add(a)}let cn=e=>{let t=e.timeline.cues.find(e=>e.type===`fx.hole`||e.type===`dragon.strike`);return t?t.at:-1/0};return{name:`city`,group:x,update:e=>{g.uPose.value=e.poseT;let t=e.timeline.last(`dragon.dive`,e.poseT),n=0;if(t&&t.local<O){let e=t.local,r=T(e),i=T(e+1/120),a=Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])*120;n=Math.min(1,Math.max(0,(a-5)/25))}g.uStreak.value=n,x.visible=e.t>=cn(e)-1e-6},warm:async(e,t,n)=>{let r=x.visible,i=e.getRenderTarget();x.visible=!0,n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(x,t)}finally{e.setRenderTarget(i),x.visible=r}M?.dispose(),M=null},probe:()=>({visible:+!!x.visible,streak:g.uStreak.value}),dispose:()=>{for(let e of ot)e.dispose();for(let e of at)e.dispose();J.dispose(),Z.dispose()}}}function j(e,t){let n=e.length/2,r=new Float32Array((t+1)*n*3),i=new Float32Array((t+1)*n*3),a=[];for(let t=0;t<n;t++){let r=0,i=0;for(let a of[t-1,t]){if(a<0||a>=n-1)continue;let t=e[a*2+2]-e[a*2],o=e[a*2+3]-e[a*2+1],s=Math.hypot(t,o)||1;r+=o/s,i-=t/s}let o=Math.hypot(r,i)||1;a.push(r/o,i/o)}for(let o=0;o<=t;o++){let s=o/t*Math.PI*2,c=Math.sin(s),l=Math.cos(s);for(let t=0;t<n;t++){let s=(o*n+t)*3;r.set([e[t*2]*c,e[t*2+1],e[t*2]*l],s),i.set([a[t*2]*c,a[t*2+1],a[t*2]*l],s)}}let o=[];for(let e=0;e<t;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+n;o.push(r,i,r+1,i+1,r+1,i)}let l=new s;return l.setAttribute(`position`,new c(r,3)),l.setAttribute(`normal`,new c(i,3)),l.setIndex(o),l}function ue(e,t){let n=[];for(let e=0;e<=t;e++){let r=e/t*Math.PI;n.push(Math.sin(r),-Math.cos(r))}return j(n,e)}var M=null;async function N(e,t,n){if(M)return;M=A({head:[0,0,0],dir:[0,1],seed:1,quality:0});let r=M,i=e.getRenderTarget();n!==void 0&&e.setRenderTarget(n);try{await e.compileAsync(r.group,t)}finally{e.setRenderTarget(i)}}function P(e,t){if(!t)return 1;let n=Math.hypot(t[0],t[2]);return n<.001||(t[0]*e[1]-t[2]*e[0])/n>=0?1:-1}export{w as CITY_GROUND,T as FLOOR,P as chaseSide,A as createCityChunk,N as warmCityMaterials};