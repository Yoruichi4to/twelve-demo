import{a as e,h as t,i as n,o as r,s as i}from"./index-Bhwk4VUR.js";import{A as a,C as o,H as s,L as c,O as l,_ as u,j as d,m as f,u as p,y as m}from"./three-DWVm4f4n.js";import{s as h}from"./ease-DeQYeYsc.js";import{i as g,n as _,r as v,t as y}from"./shared-BHBO_ctz.js";import{n as b}from"./rng-BmyCmsIb.js";import{n as x}from"./cuesheet-a-xTuYLN.js";var S=.5,C=40,w=1e-6,T=6,E=4,D=12,O=class c{name=`title`;group=new f;camera;puffs=[];land=[];letterXs=[];letterM=[];fill;outline;letters;contour;puffMat;letterMat;contourMat;cap;m=new o;zero=new o().makeScale(0,0,0);up=new s(0,1,0);refCam=new l;nowCam=new l;static async create(e,t){return await r(),new c(e,t)}constructor(t,r){this.camera=t;let c=i.title.studio.toUpperCase(),l=n(c,240),{placed:f,width:h}=e(l,c),g=b(r*3301+29);this.cap=l.capPx/h;let _=e=>e/h,v=e=>.045*(1-4*e*e),y=e=>Math.atan(-.36*e);f.forEach((e,t)=>this.puffsFor(e,t,f.length,h,l.capPx,g,v)),f.forEach((e,t)=>{let n=0;for(let e of this.puffs)e.li===t&&(n=Math.max(n,e.start+e.fly));this.land.push(n-1),this.letterXs.push(t/Math.max(1,f.length-1))});let x=new a(1,1),S=this.puffs.length,C=new Float32Array(S);this.puffs.forEach((e,t)=>C[t]=e.seed),x.setAttribute(`aSeed`,new u(C,1)),this.puffMat=A(!1),this.fill=new m(x,this.puffMat,S),this.outline=new m(x,A(!0),S);let w=new a(1,1),T=new Float32Array(f.length*4),E=new Float32Array(f.length*3);f.forEach((e,t)=>{T.set(e.glyph.uv,t*4),E.set([e.glyph.w,e.glyph.h,g()*10],t*3)}),w.setAttribute(`aRect`,new u(T,4)),w.setAttribute(`aCell`,new u(E,3)),this.letterMat=j(l),this.contourMat=M(l),this.letters=new m(w,this.letterMat,f.length),this.contour=new m(w,this.contourMat,f.length),f.forEach((e,t)=>{let n=e.glyph,r=_(e.pen+n.x0+n.w/2)-.5,i=_(n.y0+n.h/2-l.capPx/2)+v(r),a=new d().setFromAxisAngle(new s(0,0,1),y(r)),c=new o().compose(new s(r,i,.01),a,new s(_(n.w),_(n.h),1));this.letterM.push(c),this.contour.setMatrixAt(t,this.m.copy(c).setPosition(r,i,.02))});for(let e of[this.outline,this.fill,this.letters,this.contour])e.frustumCulled=!1,this.group.add(e);for(let e of[this.fill,this.outline,this.letters])e.instanceMatrix.setUsage(p);this.group.visible=!1}puffsFor(e,t,n,r,i,a,o){let s=e.glyph,c=i*.13,l=[];for(let t=c/2;t<s.h;t+=c)for(let n=c/2;n<s.w;n+=c){let r=Math.min(s.w-1,Math.max(0,Math.round(n+(a()-.5)*c*.7))),o=Math.min(s.h-1,Math.max(0,Math.round(t+(a()-.5)*c*.7))),u=s.dist[o*s.w+r];u<i*.04||l.push({x:e.pen+s.x0+r+.5,y:s.y0+o+.5,r:u+i*.02})}l.sort((e,t)=>t.r-e.r);let u=[];for(let e of l){if(u.length>=C)break;u.some(t=>Math.hypot(t.x-e.x,t.y-e.y)+e.r<t.r*1.02)||u.push(e)}for(let e of u){let s=e.x/r-.5,c=a()*Math.PI*2,l=.12+a()*.16;this.puffs.push({li:t,x:s,y:(e.y-i/2)/r+o(s),r:e.r/r,sx:-.18-a()*.22+Math.cos(c)*l*.5,sy:-.04+Math.sin(c)*l*.4,start:Math.round(t*.75+a()*3),fly:4+Math.floor(a()*3),z:.004*(.5-(e.y-i/2)/i)+a()*.001,seed:a()*100,xs:t/Math.max(1,n-1)})}}update(e){let t=e.timeline.last(`ui.title`,e.t),n=t?.cue.dur??0;if(!t||n>0&&t.local>n+1.2){this.group.visible=!1;return}this.group.visible=!0;let r=t.cue.at+S,i=e.timeline.cues.find(e=>e.type===`fx.lightning`&&e.at>=t.cue.at-w&&e.at<=t.cue.at+Math.max(n,1)+w);i&&(r=i.at);let a=i?Math.round((i.at-t.cue.at)*24):-1,o=Math.floor(t.local*24+w);this.place(e,t.cue,r);let s=Math.floor((e.t-r)*24+w);if(!e.calm&&s>=0&&s<3){let e=[1.07,.965,1.012][s],t=[-.012,.007,0][s];this.group.scale.multiplyScalar(e),this.group.translateY(t*this.group.scale.x)}let c=Math.floor(t.local*12+w)/12,l=Math.max(...this.land)+1,u=a>=4?a:i?0:l,d=i?u>0?c*24*l/u:1/0:c*24,f=n>0?c-n:-1,p=e=>f>0?Math.max(0,f-e*.35):0,m=this.cap*.07;for(let e=0;e<this.land.length;e++){let t=(i?o>=a:d>=this.land[e])&&p(this.letterXs[e])<=0;this.letters.setMatrixAt(e,t?this.letterM[e]:this.zero)}this.letters.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.puffs.length;e++){let t=this.puffs[e],n=(d-t.start)/t.fly,r=p(t.xs),s=r>0?Math.max(0,r-t.seed%1*.08):0;if(!(i?u>0&&n>=0&&o<a:n>=0&&d<=this.land[t.li]+1)&&r<=0){this.fill.setMatrixAt(e,this.zero),this.outline.setMatrixAt(e,this.zero);continue}let l=h(Math.min(1,Math.max(0,r>0?1:n))),f=t.x+t.sx*(1-l),g=t.y+t.sy*(1-l),_=1+.06*Math.sin(t.seed+Math.floor(c*12)*2.39),v=t.r*(.3+.7*l)*_;s>0&&(f+=.35*s+.9*s*s,g+=.06*s+t.y*.4*s,v*=Math.max(0,1-s/.75)),v<=1e-5?(this.fill.setMatrixAt(e,this.zero),this.outline.setMatrixAt(e,this.zero)):(this.m.makeScale(2*v,2*v,1).setPosition(f,g,.004+t.z),this.fill.setMatrixAt(e,this.m),this.m.makeScale(2*(v+m),2*(v+m),1).setPosition(f,g,0),this.outline.setMatrixAt(e,this.m))}this.fill.instanceMatrix.needsUpdate=!0,this.outline.instanceMatrix.needsUpdate=!0;let g=Math.floor((e.t-r)*24+w),_=e.calm,v=+(!_&&g>=0&&g<2);this.puffMat.uniforms.uFlash.value=v,this.letterMat.uniforms.uFlash.value=v,this.letterMat.uniforms.uBoil.value=Math.floor(c*12+w);let y=this.contourMat.uniforms;y.uMode.value=_||g<0||g>7||f>0?0:g<2?1:2,y.uBoil.value=Math.floor((e.t-r)*12+w),this.contour.visible=y.uMode.value>0}place(e,n,r){let{at:i,scale:a}=n.p,o=this.group,s=this.lockTime(e.timeline,n,r),c=(n,r)=>{let i=t(e.timeline,n,x,e.calm);return r.position.set(i.pos[0],i.pos[1],i.pos[2]),r.up.set(i.up[0],i.up[1],i.up[2]).normalize(),r.lookAt(i.look[0],i.look[1],i.look[2]),r.rotateZ(i.roll*Math.PI/180),r.updateMatrixWorld(!0),r},l=e=>{o.position.set(i[0],i[1],i[2]),o.up.copy(this.up),o.lookAt(e),o.scale.setScalar(a)};if(e.t<s-w){l(this.camera.position);return}let u=c(s,this.refCam);l(u.position),o.updateMatrix(),this.m.copy(u.matrixWorld).invert().multiply(o.matrix);let d=c(e.t,this.nowCam);this.m.premultiply(d.matrixWorld),this.m.decompose(o.position,o.quaternion,o.scale)}lockTime(e,t,n){if(!e.cues.some(e=>e.type.startsWith(`camera.`)))return 1/0;let r=t.dur>0?t.at+t.dur:1/0;for(let t of e.cues)t.type.startsWith(`camera.`)&&t.type!==`camera.shake`&&t.at>n+w&&t.at<r&&(r=t.at);return r}dispose(){this.fill.geometry.dispose(),this.letters.geometry.dispose(),this.puffMat.dispose(),this.outline.material.dispose(),this.letterMat.dispose(),this.contourMat.dispose()}},k=`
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
`;function A(e){return new c({uniforms:{uLit:_(g.mosaicWhite),uShade:_(g.nightHi),uInk:_(g.ink),uFlashCol:_(g.lightning),uFlash:{value:0},uOutline:{value:+!!e}},vertexShader:`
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
      ${y}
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
    `})}function j(e){return new c({alphaToCoverage:!0,uniforms:{tAtlas:{value:e.texture},uLit:_(g.mosaicWhite),uShade:_(g.nightHi),uInk:_(g.ink),uFlashCol:_(g.lightning),uFlash:{value:0},uBoil:{value:0},uSpread:{value:e.spread},uK:{value:e.fontPx/120}},vertexShader:k,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform vec3 uLit, uShade, uInk, uFlashCol;
      uniform float uFlash, uBoil, uSpread, uK;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      ${y}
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
    `})}function M(e){return new c({alphaToCoverage:!0,uniforms:{tAtlas:{value:e.texture},uCol:_(g.lightning),uMode:{value:0},uBoil:{value:0},uOff:{value:.5-D*e.fontPx/120/(2*e.spread)},uK:{value:e.fontPx/120},uResolution:v.uResolution},vertexShader:k,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform vec3 uCol;
      uniform float uMode, uBoil, uOff, uK;
      uniform vec2 uResolution;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      ${y}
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