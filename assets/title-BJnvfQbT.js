import{a as e,i as t,l as n,o as r}from"./index-BFpLM6Nl.js";import{A as i,C as a,H as o,L as s,O as c,_ as l,j as u,m as d,u as f,y as p}from"./three-DWVm4f4n.js";import{s as m}from"./ease-DeQYeYsc.js";import{t as h}from"./palette-D_KySBiw.js";import{n as g}from"./rng-BmyCmsIb.js";import{n as _}from"./cuesheet-BxFp6Pxq.js";import{n as v}from"./rig-qQEnoNRB.js";import{n as y,r as b,t as x}from"./shared-XHG3OZIP.js";var S=.5,C=40,w=1e-6,T=6,E=4,D=12,O=class s{name=`title`;group=new d;camera;puffs=[];land=[];letterXs=[];letterM=[];fill;outline;letters;contour;puffMat;letterMat;contourMat;cap;m=new a;zero=new a().makeScale(0,0,0);up=new o(0,1,0);refCam=new c;nowCam=new c;static async create(e,t){return await r(),new s(e,t)}constructor(r,s){this.camera=r;let c=n.title.studio.toUpperCase(),d=t(c,240),{placed:m,width:h}=e(d,c),_=g(s*3301+29);this.cap=d.capPx/h;let v=e=>e/h,y=e=>.045*(1-4*e*e),b=e=>Math.atan(-.36*e);m.forEach((e,t)=>this.puffsFor(e,t,m.length,h,d.capPx,_,y)),m.forEach((e,t)=>{let n=0;for(let e of this.puffs)e.li===t&&(n=Math.max(n,e.start+e.fly));this.land.push(n-1),this.letterXs.push(t/Math.max(1,m.length-1))});let x=new i(1,1),S=this.puffs.length,C=new Float32Array(S);this.puffs.forEach((e,t)=>C[t]=e.seed),x.setAttribute(`aSeed`,new l(C,1)),this.puffMat=A(!1),this.fill=new p(x,this.puffMat,S),this.outline=new p(x,A(!0),S);let w=new i(1,1),T=new Float32Array(m.length*4),E=new Float32Array(m.length*3);m.forEach((e,t)=>{T.set(e.glyph.uv,t*4),E.set([e.glyph.w,e.glyph.h,_()*10],t*3)}),w.setAttribute(`aRect`,new l(T,4)),w.setAttribute(`aCell`,new l(E,3)),this.letterMat=j(d),this.contourMat=M(d),this.letters=new p(w,this.letterMat,m.length),this.contour=new p(w,this.contourMat,m.length),m.forEach((e,t)=>{let n=e.glyph,r=v(e.pen+n.x0+n.w/2)-.5,i=v(n.y0+n.h/2-d.capPx/2)+y(r),s=new u().setFromAxisAngle(new o(0,0,1),b(r)),c=new a().compose(new o(r,i,.01),s,new o(v(n.w),v(n.h),1));this.letterM.push(c),this.contour.setMatrixAt(t,this.m.copy(c).setPosition(r,i,.02))});for(let e of[this.outline,this.fill,this.letters,this.contour])e.frustumCulled=!1,this.group.add(e);for(let e of[this.fill,this.outline,this.letters])e.instanceMatrix.setUsage(f);this.group.visible=!1}puffsFor(e,t,n,r,i,a,o){let s=e.glyph,c=i*.13,l=[];for(let t=c/2;t<s.h;t+=c)for(let n=c/2;n<s.w;n+=c){let r=Math.min(s.w-1,Math.max(0,Math.round(n+(a()-.5)*c*.7))),o=Math.min(s.h-1,Math.max(0,Math.round(t+(a()-.5)*c*.7))),u=s.dist[o*s.w+r];u<i*.04||l.push({x:e.pen+s.x0+r+.5,y:s.y0+o+.5,r:u+i*.02})}l.sort((e,t)=>t.r-e.r);let u=[];for(let e of l){if(u.length>=C)break;u.some(t=>Math.hypot(t.x-e.x,t.y-e.y)+e.r<t.r*1.02)||u.push(e)}for(let e of u){let s=e.x/r-.5,c=a()*Math.PI*2,l=.12+a()*.16;this.puffs.push({li:t,x:s,y:(e.y-i/2)/r+o(s),r:e.r/r,sx:-.18-a()*.22+Math.cos(c)*l*.5,sy:-.04+Math.sin(c)*l*.4,start:Math.round(t*.75+a()*3),fly:4+Math.floor(a()*3),z:.004*(.5-(e.y-i/2)/i)+a()*.001,seed:a()*100,xs:t/Math.max(1,n-1)})}}update(e){let t=e.timeline.last(`ui.title`,e.t),n=t?.cue.dur??0;if(!t||n>0&&t.local>n+1.2){this.group.visible=!1;return}this.group.visible=!0;let r=t.cue.at+S,i=e.timeline.cues.find(e=>e.type===`fx.lightning`&&e.at>=t.cue.at-w&&e.at<=t.cue.at+Math.max(n,1)+w);i&&(r=i.at);let a=i?Math.round((i.at-t.cue.at)*24):-1,o=Math.floor(t.local*24+w);this.place(e,t.cue,r);let s=Math.floor((e.t-r)*24+w);if(!e.calm&&s>=0&&s<3){let e=[1.07,.965,1.012][s],t=[-.012,.007,0][s];this.group.scale.multiplyScalar(e),this.group.translateY(t*this.group.scale.x)}let c=Math.floor(t.local*12+w)/12,l=Math.max(...this.land)+1,u=a>=4?a:i?0:l,d=i?u>0?c*24*l/u:1/0:c*24,f=n>0?c-n:-1,p=e=>f>0?Math.max(0,f-e*.35):0,h=this.cap*.07;for(let e=0;e<this.land.length;e++){let t=(i?o>=a:d>=this.land[e])&&p(this.letterXs[e])<=0;this.letters.setMatrixAt(e,t?this.letterM[e]:this.zero)}this.letters.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.puffs.length;e++){let t=this.puffs[e],n=(d-t.start)/t.fly,r=p(t.xs),s=r>0?Math.max(0,r-t.seed%1*.08):0;if(!(i?u>0&&n>=0&&o<a:n>=0&&d<=this.land[t.li]+1)&&r<=0){this.fill.setMatrixAt(e,this.zero),this.outline.setMatrixAt(e,this.zero);continue}let l=m(Math.min(1,Math.max(0,r>0?1:n))),f=t.x+t.sx*(1-l),g=t.y+t.sy*(1-l),_=1+.06*Math.sin(t.seed+Math.floor(c*12)*2.39),v=t.r*(.3+.7*l)*_;s>0&&(f+=.35*s+.9*s*s,g+=.06*s+t.y*.4*s,v*=Math.max(0,1-s/.75)),v<=1e-5?(this.fill.setMatrixAt(e,this.zero),this.outline.setMatrixAt(e,this.zero)):(this.m.makeScale(2*v,2*v,1).setPosition(f,g,.004+t.z),this.fill.setMatrixAt(e,this.m),this.m.makeScale(2*(v+h),2*(v+h),1).setPosition(f,g,0),this.outline.setMatrixAt(e,this.m))}this.fill.instanceMatrix.needsUpdate=!0,this.outline.instanceMatrix.needsUpdate=!0;let g=Math.floor((e.t-r)*24+w),_=e.calm,v=+(!_&&g>=0&&g<2);this.puffMat.uniforms.uFlash.value=v,this.letterMat.uniforms.uFlash.value=v,this.letterMat.uniforms.uBoil.value=Math.floor(c*12+w);let y=this.contourMat.uniforms;y.uMode.value=_||g<0||g>7||f>0?0:g<2?1:2,y.uBoil.value=Math.floor((e.t-r)*12+w),this.contour.visible=y.uMode.value>0}place(e,t,n){let{at:r,scale:i}=t.p,a=this.group,o=this.lockTime(e.timeline,t,n),s=(t,n)=>{let r=v(e.timeline,t,_,e.calm);return n.position.set(r.pos[0],r.pos[1],r.pos[2]),n.up.set(r.up[0],r.up[1],r.up[2]).normalize(),n.lookAt(r.look[0],r.look[1],r.look[2]),n.rotateZ(r.roll*Math.PI/180),n.updateMatrixWorld(!0),n},c=e=>{a.position.set(r[0],r[1],r[2]),a.up.copy(this.up),a.lookAt(e),a.scale.setScalar(i)};if(e.t<o-w){c(this.camera.position);return}let l=s(o,this.refCam);c(l.position),a.updateMatrix(),this.m.copy(l.matrixWorld).invert().multiply(a.matrix);let u=s(e.t,this.nowCam);this.m.premultiply(u.matrixWorld),this.m.decompose(a.position,a.quaternion,a.scale)}lockTime(e,t,n){if(!e.cues.some(e=>e.type.startsWith(`camera.`)))return 1/0;let r=t.dur>0?t.at+t.dur:1/0;for(let t of e.cues)t.type.startsWith(`camera.`)&&t.type!==`camera.shake`&&t.at>n+w&&t.at<r&&(r=t.at);return r}dispose(){this.fill.geometry.dispose(),this.letters.geometry.dispose(),this.puffMat.dispose(),this.outline.material.dispose(),this.letterMat.dispose(),this.contourMat.dispose()}},k=`
  attribute vec4 aRect;
  attribute vec3 aCell;
  varying vec2 vUv;
  varying vec2 vCell;
  varying float vSeed;
  void main() {
    vUv = mix(aRect.xy, aRect.zw, uv);
    vCell = uv * aCell.xy;
    vSeed = aCell.z;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;function A(e){return new s({uniforms:{uLit:y(h.mosaicWhite),uShade:y(h.nightHi),uInk:y(h.ink),uFlashCol:y(h.lightning),uFlash:{value:0},uOutline:{value:+!!e}},vertexShader:`
      attribute float aSeed;
      varying vec2 vP;
      varying float vSeed;
      void main() {
        vP = uv * 2.0 - 1.0;
        vSeed = aSeed;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uLit, uShade, uInk, uFlashCol;
      uniform float uFlash, uOutline;
      varying vec2 vP;
      varying float vSeed;
      ${x}
      void main() {
        float a = atan(vP.y, vP.x);
        float edge = 1.0 - 0.06 * vnoise(vec2(a * 2.2 + vSeed, vSeed));
        if (length(vP) > edge) discard;
        if (uOutline > 0.5) {
          gl_FragColor = vec4(uInk, 1.0);
        } else {
          float lit = step(length(vP - vec2(-0.2, 0.26)), 1.0);
          vec3 c = mix(uShade, uLit, lit);
          c = mix(c, mix(uLit, uFlashCol, lit), uFlash);
          gl_FragColor = vec4(c, 1.0);
        }
        #include <colorspace_fragment>
      }
    `})}function j(e){return new s({alphaToCoverage:!0,uniforms:{tAtlas:{value:e.texture},uLit:y(h.mosaicWhite),uShade:y(h.nightHi),uInk:y(h.ink),uFlashCol:y(h.lightning),uFlash:{value:0},uBoil:{value:0},uSpread:{value:e.spread},uK:{value:e.fontPx/120}},vertexShader:k,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform vec3 uLit, uShade, uInk, uFlashCol;
      uniform float uFlash, uBoil, uSpread, uK;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      ${x}
      void main() {
        float sd = texture2D(tAtlas, vUv).r;
        float d = (sd - 0.5) * 2.0 * uSpread / uK;         // px (кегль 120), больше 0 внутри буквы
        vec2 g = vec2(dFdx(sd), dFdy(sd));                  // до ветвлений: нормаль края для тени
        vec2 cell = vCell / uK;
        // бугры облака по кромке: круглые, крупные, кипят 12 к/с
        float b = vnoise(cell * 0.06 + vSeed + uBoil * 0.9);
        float bulge = ${T.toFixed(1)} * (0.35 + 0.65 * sqrt(b));
        float e = d + bulge;                                 // 0 на кромке облака
        float aa = max(fwidth(e), 1e-4) * 0.75;
        float cover = smoothstep(-${E.toFixed(1)} - aa, -${E.toFixed(1)} + aa, e);
        if (cover < 0.01) discard;
        vec2 nOut = -g / max(length(g), 1e-6);              // наружу, экран
        float toLight = dot(nOut, normalize(vec2(-0.6, 0.8)));
        float band = 1.0 - smoothstep(7.0 + 3.0 * b - aa, 7.0 + 3.0 * b + aa, e);
        float shade = band * (1.0 - smoothstep(-0.25, -0.05, toLight));
        vec3 c = mix(uLit, uShade, shade);
        c = mix(c, mix(uFlashCol, uLit, shade), uFlash);
        c = mix(c, uInk, 1.0 - smoothstep(-aa, aa, e));
        gl_FragColor = vec4(c, cover);
        #include <colorspace_fragment>
      }
    `})}function M(e){return new s({alphaToCoverage:!0,uniforms:{tAtlas:{value:e.texture},uCol:y(h.lightning),uMode:{value:0},uBoil:{value:0},uOff:{value:.5-D*e.fontPx/120/(2*e.spread)},uK:{value:e.fontPx/120},uResolution:b.uResolution},vertexShader:k,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform vec3 uCol;
      uniform float uMode, uBoil, uOff, uK;
      uniform vec2 uResolution;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      ${x}
      void main() {
        float sd = texture2D(tAtlas, vUv).r;
        float fw = max(fwidth(sd), 1e-5);
        vec2 cell = vCell / uK;
        // ломаная: линия гуляет вокруг уровня, изломы меняются с кадром
        float j = (vnoise(cell * 0.09 + vSeed + uBoil * 4.7) - 0.5) * 0.12;
        // толщина в пикселях экрана (кадр высотой 1920): 3.2 вспышка, 2 треск
        float w = max((uMode > 1.5 ? 2.0 : 3.2) * uResolution.y / 1920.0, 1.2) * fw;
        float dist = abs(sd - (uOff + j));
        float cover = 1.0 - smoothstep(w - fw * 0.75, w + fw * 0.75, dist);
        if (cover < 0.01) discard;
        // обрывки: в фазе треска остаются куски
        if (uMode > 1.5 && vnoise(cell * 0.05 + vSeed * 3.0 + uBoil * 2.3) < 0.55) discard;
        gl_FragColor = vec4(uCol, cover);
        #include <colorspace_fragment>
      }
    `})}export{O as TitleSky};