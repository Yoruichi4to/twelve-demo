import{C as e,H as t,L as n,j as r,m as i,o as a,w as o,y as s}from"./three-DWVm4f4n.js";import{n as c}from"./rng-BmyCmsIb.js";import{C as l,_ as u,g as d,u as f,v as p,y as m}from"./cuesheet-BxFp6Pxq.js";var h=9,g=.26,_=61;function v(e){let n=new t,r=1/0;for(let t=l.above[0];t<=l.above[1];t+=.25)r=Math.min(r,e.at(t,n).y);return r-h}function y(e){let n=e.tangent(66,new t),r=Math.hypot(n.x,n.z)||1,i=n.x/r,a=n.z/r,o=-a*4.4+i*.45,s=i*4.4+a*.45,c=Math.hypot(o,s),l=Math.cos(g);return[o/c*l,Math.sin(g),s/c*l]}function b(e){let n=e.at(73,new t),r=e.tangent(73,new t);return[n.x+r.x*9,n.y+1.2,n.z+r.z*9]}var x=`
uniform vec3 uMoon;
`,S=`if (cameraPosition.y < uSea + 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }`,C=`
uniform float uSea, uRad;
varying vec3 vW, vN;
void main() {
  ${S}
  vec4 w = vec4(cameraPosition.x + position.x * uRad, uSea - 0.4, cameraPosition.z + position.z * uRad, 1.0);
  vW = w.xyz;
  vN = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,w=`
${u}
${x}
uniform float uPose;
varying vec3 vW, vN;
void main() {
  float boil = floor(uPose * 12.0);
  vec2 xz = vW.xz * 0.06;
  const float e = 0.6;
  float n0 = vnoise(xz), nx = vnoise(xz + vec2(e, 0.0)), nz = vnoise(xz + vec2(0.0, e));
  vec3 N = normalize(vec3(-(nx - n0) * 2.6, 1.0, -(nz - n0) * 2.6));
  vec3 V = normalize(cameraPosition - vW);
  float dist = length(vW.xz - cameraPosition.xz);
  PXS = max(length(dFdx(vW)), length(dFdy(vW)));
  float ndl = dot(N, uMoon) + (vnoise(vW.xz * 0.32 + boil * 0.03) - 0.5) * 0.3;
  float aa = fwidth(ndl) * 0.75;
  float lit = smoothstep(0.42 - aa, 0.42 + aa, ndl);
  C = mix(mix(cNight, cHi, 0.55), mix(cHi, cMosW, 0.2), lit);
  float cr = smoothstep(0.45 - aa, 0.45 + aa, N.y);
  C = mix(mix(cNight, cHi, 0.35), C, cr);
  // лунная дорожка: отражение луны на вершинах
  float sp = dot(reflect(-V, N), uMoon);
  float sw = fwidth(sp);
  C = mix(C, cMosW, smoothstep(0.975 - sw, 0.975 + sw, sp) * lit * step(60.0, dist));
  // даль полосами к горизонту (не градиентом)
  C = mix(C, mix(cNight, cHi, 0.55), step(170.0, dist) * 0.5 + step(280.0, dist) * 0.5);
  ${d}
}`,T=`
uniform float uSea;
varying vec3 vW, vN, vO;
void main() {
  ${S}
  vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * (normal / (sc * sc))));
  vW = w.xyz;
  vO = position * 1.5 + instanceMatrix[3].xyz * 0.13;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,E=`
${u}
${x}
varying vec3 vW, vN, vO;
void main() {
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
  // луна низко: верхушки в тени, светятся бока к луне (как на просвет), граница круглыми клубами
  float dist = length(vW - cameraPosition);
  // вблизи тень рваная по нижнему краю клуба, как у рисованного облака; вдали граница гладкая
  float near = 1.0 - smoothstep(14.0, 30.0, dist);
  float cut = 0.42 + near * (0.12 * sin(vO.x * 9.0 + sin(vO.z * 7.0)) + 0.14);
  float ndl = dot(N, uMoon) + (vnoise(vO.xy * 0.7 + vO.z * 0.5) - 0.5) * 0.25 * (1.0 - near) * (1.0 - smoothstep(90.0, 150.0, dist));
  float aa = fwidth(ndl) * 0.75;
  C = mix(mix(cNight, cHi, 0.55), mix(cHi, cMosW, 0.2), smoothstep(cut - aa, cut + aa, ndl));
  // кромка постоянной толщины в пикселях по освещённой стороне: клубы отделяются друг от друга
  float g = max(dot(N, V), 0.0);
  float px = g / max(fwidth(g), 1e-5);
  C = mix(C, cMosW, (1.0 - smoothstep(2.0, 3.0, px)) * step(-0.25, dot(N, uMoon)));
  C = mix(C, mix(cNight, cHi, 0.55), step(150.0, length(vW.xz - cameraPosition.xz)) * 0.35);
  ${d}
}`,D=`
varying vec3 vD;
void main() { vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * 360.0, 1.0); }`,O=`
${u}
${x}
uniform float uPose;
varying vec3 vD;
void main() {
  vec3 d = normalize(vD);
  float ang = sqrt(max(0.0, 2.0 - 2.0 * dot(d, uMoon)));
  const float MR = 0.16;
  vec2 sp = vec2(atan(d.z, d.x) * 46.0, d.y * 46.0);
  PXS = max(length(dFdx(sp)), length(dFdy(sp)));
  vec2 cell = floor(sp);
  float h = hash12(cell);
  vec2 f = fract(sp) - 0.5;
  float tw = step(0.5, hash12(cell + floor(uPose * 3.0)));
  float big = step(0.996, h);
  float star = step(0.975, h) * step(0.05, d.y) * fillD(length(f) - 0.05 - 0.05 * big);
  star = max(star, big * tw * step(0.05, d.y) * fillD(min(abs(f.x), abs(f.y)) - 0.025) * fillD(length(f) - 0.42));
  float halo = step(ang, MR * 3.4);
  // малая луна города с ореолом (shaders.ts: 0.072 · 3.3): поверх неё ночь
  vec3 od = d - moonDir();
  float old = step(length(od), 0.245);
  if (star < 0.5 && halo < 0.5 && old < 0.5) discard;
  C = mix(cNight, cMosW, max(star, 1.0 - old));
  if (halo > 0.5) {
    C = mix(cNight, cHi, 0.42);
    C = mix(C, mix(cNight, cHi, 0.62), step(ang, MR * 2.3));
    C = mix(C, mix(cNight, cHi, 0.85), step(ang, MR * 1.45));
    vec3 tu = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
    vec2 mp = vec2(dot(d, tu), dot(d, cross(tu, uMoon))) / MR;
    float cr = vnoise(mp * 2.4 + 7.0);
    float disc = step(ang, MR);
    C = mix(C, mix(cMosW, mix(cMosW, cHi, 0.28), step(0.6, cr) * step(length(mp), 0.85)), disc);
    C = mix(C, cMosW, star * (1.0 - step(ang, MR * 1.45)));
  }
  ${d}
}`;function k(u,d){let h=new i;h.name=`above`;let g=d.quality,b=v(u),x={value:new t(...y(u))},S={value:0},k={...p(),uMoon:x,uPose:S,uSea:{value:b}},A=c(d.seed*6113+17>>>0),j=[];for(let e=l.above[0]-.5;e<=l.above[0]+64;e+=.5)j.push(u.at(e,new t));let M=(e,t,n=20)=>{let r=1/0,i=1/0;for(let a of j){let o=Math.hypot(a.x-e,a.z-t);r=Math.min(r,o),o<n&&(i=Math.min(i,a.y))}return[r,i]},N=1/0,P=-1/0,F=1/0,I=-1/0;for(let e of j)N=Math.min(N,e.x),P=Math.max(P,e.x),F=Math.min(F,e.z),I=Math.max(I,e.z);let L=g===2?11:g===1?13:17,R=[],z=(e,n,r,i)=>{let[a,o]=M(e,n);if(a>72)return;let s=Math.min(o-3.5,b+6)-b;if(s<.8)return;let c=.58+A()*.14,l=Math.min(r,s/(c-.25));R.push([new t(e,b-l*.25,n),new t(l*1.2,l*c,l*1.15)]);let u=l*(c*.8-.25);for(let r=0;r<i;r++){let r=A()*Math.PI*2,i=l*(.2+A()*.5),a=Math.min(l*(.36+A()*.2),(s-u)/.7);a>.6&&R.push([new t(e+Math.cos(r)*i,b+u-a*.2,n+Math.sin(r)*i),new t(a*1.1,a*.85,a)])}};for(let e=N-62;e<P+62;e+=L)for(let t=F-62;t<I+62;t+=L){let n=M(e+L/2,t+L/2)[0]<20,r=n?g===2?3:2:1;for(let i=0;i<r;i++)for(let a=0;a<r;a++)z(e+(i+A())*L/r,t+(a+A())*L/r,L/r*(n?.6+A()*.75:.75+A()*.4),n?0:g===0?1:2)}let B=f(g===0?12:18,g===0?6:9),V=new s(B,new n({uniforms:k,vertexShader:T,fragmentShader:E}),R.length),H=new e,U=new r;R.forEach(([e,n],r)=>V.setMatrixAt(r,H.compose(e,U.setFromAxisAngle(new t(0,1,0),A()*6.28),n))),V.frustumCulled=!1;let W=new n({uniforms:{...k,uRad:{value:380}},vertexShader:C,fragmentShader:w}),G=new a(1,48).rotateX(-Math.PI/2),K=new o(G,W);K.frustumCulled=!1;let q=j[Math.floor(j.length/2)],J=[],Y=g===0?9:16;for(let e=0;e<Y;e++){let n=(e+A()*.7)/Y*Math.PI*2,r=190+A()*90,i=16+A()*12;for(let e=-2;e<=2;e++){let a=n+e*i*.62/r,o=i*.34*(1-Math.abs(e)*.27)*(.8+A()*.3);J.push([new t(q.x+Math.cos(a)*r,b-1,q.z+Math.sin(a)*r),new t(i*.6,o,i*.6)])}}let X=new s(B,new n({uniforms:k,vertexShader:T,fragmentShader:E}),J.length);J.forEach(([e,t],n)=>X.setMatrixAt(n,H.compose(e,U,t))),X.frustumCulled=!1;let Z=f(48,24),Q=new o(Z,new n({side:1,depthWrite:!1,uniforms:k,vertexShader:D,fragmentShader:O}));Q.renderOrder=-9,Q.frustumCulled=!1,h.add(Q,K,V,X);let $=[V.material,K.material,X.material,Q.material];return{name:`above`,group:h,update:e=>{if(h.visible=e.t>=_,h.visible){let t=e.timeline.last(`world.storm`,e.t),n=!t||t.cue.p.amount<.01&&t.local>=t.cue.dur;V.visible=K.visible=X.visible=n}S.value=e.poseT},warm:(e,t,n)=>m(h,e,t,n),probe:()=>({visible:+!!h.visible}),dispose:()=>{for(let e of[B,G,Z])e.dispose();for(let e of $)e.dispose();X.dispose(),V.dispose()}}}export{y as aboveMoonDir,k as createAbove,b as formSpot,v as seaLevel};