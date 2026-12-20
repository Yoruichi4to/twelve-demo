const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./audio-Bq-hDe6G.js","./rng-BmyCmsIb.js","./ease-DeQYeYsc.js","./scene-Osj-WMn4.js","./cuesheet-bBG5zTx6.js","./dragon-CeGWsU8X.js","./three-1ZEkNP9n.js","./character-BEhmAYai.js","./process-BTrcYsVj.js","./shared-qpGu8x6o.js","./head-h5UUeF3t.js","./paper-DzVDfaN1.js","./testLines-DK60AaH7.js","./cube-CFazE-a6.js","./lab-BD1Tw4xK.js","./headLab-DmLU4vWp.js","./lab-BqnBolkW.js","./lab-DhYa-kMW.js","./chunk-DWJPz8eX.js","./lab-B8uYFkbc.js"])))=>i.map(i=>d[i]);
import{B as e,C as t,D as n,E as r,F as i,H as a,L as o,M as s,N as c,O as l,P as u,S as d,V as f,a as p,c as m,h,i as g,k as ee,m as _,o as v,t as y,u as b,v as x,z as S}from"./three-1ZEkNP9n.js";import{a as C,n as te}from"./cuesheet-bBG5zTx6.js";import{n as ne,r as w,t as T}from"./ease-DeQYeYsc.js";import{n as re,r as E}from"./rng-BmyCmsIb.js";import{i as D,n as O,r as k,t as A}from"./shared-qpGu8x6o.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var ie=1e-6;function j(e,t){return Math.floor(e*t+ie)/t}function M(e,t){let n=t.active(`time.fps`,e)[0],r=n?n.cue.p.fps:12,i=t.active(`time.freeze`,e)[0];return i?{poseT:i.cue.at,fps:r,frozen:!0}:{poseT:j(e,r),fps:r,frozen:!1}}var ae=class{t;last=-1;paused=!1;maxStep=.05;constructor(e){this.t=e,typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{this.paused=document.hidden,this.last=-1})}tick(e){if(this.paused)return 0;if(this.last<0)return this.last=e,0;let t=Math.min((e-this.last)/1e3,this.maxStep);return this.last=e,this.t+=t,t}seek(e){this.t=e,this.last=-1}},oe={0:{tier:0,maxPixelRatio:1,farCity:!1},1:{tier:1,maxPixelRatio:1.5,farCity:!0},2:{tier:2,maxPixelRatio:2,farCity:!0}};function se(e){if(e!==null)return e;let t=typeof navigator<`u`&&navigator.hardwareConcurrency||4;return t>=8?2:+(t>=4)}var N=1/120,ce=class{renderer;scene=new u;camera=new n(45,9/16,.05,400);size={width:1,height:1};params;timeline;quality;calm;present;directPresent;warmTarget=null;systems=[];simT=0;lastT=NaN;raf=0;clock;constructor(e,t,n){this.params=e,this.timeline=t,this.quality=se(e.quality),this.calm=e.calm,this.renderer=new y({canvas:n,antialias:!0,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:e.harness}),this.renderer.outputColorSpace=c,this.present=this.directPresent=()=>this.renderer.render(this.scene,this.camera),this.clock=new ae(e.t??0)}add(e,t){let n=t?this.systems.indexOf(t):-1;return n>=0?this.systems.splice(n,0,e):this.systems.push(e),e}remove(e){let t=this.systems.indexOf(e);t>=0&&this.systems.splice(t,1)}compileTarget(){return this.present===this.directPresent?null:this.offscreenTarget()}offscreenTarget(){return this.warmTarget??=new a(1,1,{type:h})}upload(e){let t=this.renderer,n=t.getRenderTarget(),r=[];t.setRenderTarget(this.offscreenTarget());for(let n of e)n.traverse(e=>{r.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),t.render(n,this.camera);t.setRenderTarget(n);for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n}async warmUp(e,t=this.present!==this.directPresent){let n=this.renderer,r=n.getRenderTarget(),i=t?this.offscreenTarget():null,a=new Set,o=[];for(let t of e)t.traverse(e=>{let t=e.material;for(let e of t===void 0?[]:Array.isArray(t)?t:[t])le(e,a)}),n.setRenderTarget(i),o.push(n.compileAsync(t,this.camera)),n.setRenderTarget(r);for(let e of a)e.isRenderTargetTexture||n.initTexture(e);await Promise.all(o)}setSize(e,t,n){let r=n??Math.min(window.devicePixelRatio||1,oe[this.quality].maxPixelRatio);this.size.width=e,this.size.height=t,this.renderer.setPixelRatio(r),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}context(e,t){let n=M(e,this.timeline);return{t:e,dt:t,poseT:n.poseT,fps:n.fps,frozen:n.frozen,timeline:this.timeline,params:this.params,calm:this.calm,quality:this.quality}}renderAt(e,t=0){let n=this.systems.filter(e=>e.reset);if(n.length>0){if(Number.isNaN(this.lastT)||e<this.simT-1e-9){for(let e of n)e.reset?.();this.simT=0}for(;this.simT+N<=e+1e-9;){this.simT+=N;let e=this.context(this.simT,N);for(let t of n)t.update(e)}}let r=this.context(e,t);for(let e of this.systems)e.reset||e.update(r);return this.present(r),this.lastT=e,r}readProbes(){let e={};for(let t of this.systems)if(t.probe)for(let[n,r]of Object.entries(t.probe()))e[`${t.name}.${n}`]=Array.isArray(r)?[...r]:r;return e}start(){let e=t=>{this.raf=requestAnimationFrame(e);let n=this.clock.tick(t);this.params.t!==null&&(this.clock.t=this.params.t),this.renderAt(this.clock.t,n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf)}dispose(){this.stop();for(let e of this.systems)e.dispose?.();this.warmTarget?.dispose(),this.renderer.dispose()}};function le(e,t){for(let n of Object.values(e))n instanceof o&&t.add(n);let n=e.uniforms;if(n)for(let{value:e}of Object.values(n))e instanceof o&&t.add(e)}function P(e){return{pos:[...e.pos],look:[...e.look],up:[...e.up??[0,1,0]],fov:e.fov,roll:e.roll??0}}function ue(e,t){R(e.pos,t.pos),R(e.look,t.look),t.up?R(e.up,t.up):R(e.up,F),e.fov=t.fov,e.roll=t.roll??0}var F=[0,1,0],I=1e-6,L=Math.PI/180;function R(e,t){e[0]=t[0],e[1]=t[1],e[2]=t[2]}function z(e,t,n){e[0]=w(e[0],t[0],n),e[1]=w(e[1],t[1],n),e[2]=w(e[2],t[2],n)}var B={"camera.pose":0,"camera.track":0,"camera.follow":0,"camera.punch":1,"camera.fov":1,"camera.roll":1},de=e=>e.type in B,V=new WeakMap;function et(e){let t=V.get(e.cues);return t||((t=e.cues.filter(de)).sort((e,t)=>Math.abs(e.at-t.at)>I?e.at-t.at:B[e.type]-B[t.type]),V.set(e.cues,t)),t}function H(e,t,n,r,i){let a=i??P(n);i&&ue(a,n);for(let n of et(e)){if(n.at>t+I)break;let e=Math.max(0,t-n.at),i=n.dur>0?Math.min(1,e/n.dur):1;switch(n.type){case`camera.pose`:U(a,n.p.to,n.dur>0?T[r?`cut`:n.p.ease](i):1);break;case`camera.track`:U(a,n.p.to,n.dur>0?T[n.p.ease](i):1);break;case`camera.follow`:tt(a,n.p,e,r);break;case`camera.punch`:r||nt(a,n.p,n.dur>0?T[n.p.ease](i):1);break;case`camera.fov`:a.fov=w(a.fov,n.p.fov,n.dur>0?T[r?`cut`:n.p.ease](i):1);break;case`camera.roll`:r||(a.roll=w(a.roll,n.p.roll,n.dur>0?T[n.p.ease](i):1))}}return a}function U(e,t,n){z(e.pos,t.pos,n),z(e.look,t.look,n),z(e.up,t.up??F,n),e.fov=w(e.fov,t.fov,n),e.roll=w(e.roll,t.roll??0,n)}function tt(e,t,n,r){let i=t.path,a=Math.min(n*t.rate,i.length-1),o=Math.min(Math.floor(a),i.length-2),s=i[Math.max(0,o)],c=i[Math.max(0,o)+1]??s,l=Math.max(0,a-o),u=t.blend&&t.blend>0&&!r?T[t.ease??`snap`](n/t.blend):1;for(let n=0;n<3;n++){let r=w(s[n],c[n],l);e.pos[n]=w(e.pos[n],r+t.offset[n],u),e.look[n]=w(e.look[n],r+t.look[n],u)}z(e.up,F,u),e.fov=w(e.fov,t.fov,u),e.roll=w(e.roll,t.roll,u)}function nt(e,t,n){let r=t.orbit*L*n,i=1-t.dolly*n,a=e.pos[0]-e.look[0],o=e.pos[2]-e.look[2],s=Math.cos(r),c=Math.sin(r);e.pos[0]=e.look[0]+(a*s+o*c)*i,e.pos[1]=e.look[1]+(e.pos[1]-e.look[1])*i,e.pos[2]=e.look[2]+(-a*c+o*s)*i}function rt(e,t){let n=0;for(let r of e.cues){if(r.at>t+I)break;r.type===`camera.shake`&&(n+=r.p.strength*ne(Math.max(0,t-r.at),r.p.decay))}return n}var W=class{name=`camera`;state;shake=0;dir=new e;camera;initial;seed;constructor(e,t,n){this.camera=e,this.initial=t,this.seed=n,this.state=P(t)}update(e){let t=H(e.timeline,e.t,this.initial,e.calm,this.state),n=this.camera;if(n.position.set(t.pos[0],t.pos[1],t.pos[2]),n.up.set(t.up[0],t.up[1],t.up[2]).normalize(),n.lookAt(t.look[0],t.look[1],t.look[2]),n.rotateZ(t.roll*L),this.shake=e.calm?0:rt(e.timeline,e.t),this.shake>1e-4){let t=this.shake*2.2*L;n.rotateX(t*E(e.t*19,this.seed+1)),n.rotateY(t*E(e.t*17,this.seed+2)),n.rotateZ(t*1.4*E(e.t*13,this.seed+3))}n.fov!==t.fov&&(n.fov=t.fov,n.updateProjectionMatrix())}probe=()=>{let e=this.state;return this.dir.set(e.look[0]-e.pos[0],e.look[1]-e.pos[1],e.look[2]-e.pos[2]).normalize(),{position:e.pos,direction:[this.dir.x,this.dir.y,this.dir.z],fov:e.fov,roll:e.roll,shake:this.shake}}};function G(){return new i({uniforms:{uPaper:O(D.paper),uInk:O(D.ink),uShadowTint:O(D.nightHi),uShadowPos:{value:new S},uShadowRadius:{value:new S(.3,.3)},uShadowStrength:{value:0},uHolePos:{value:new S},uHoleRadius:{value:0},uHoleSeed:{value:1}},vertexShader:`
      varying vec2 vP;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vP = w.xz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform vec3 uPaper, uInk, uShadowTint;
      uniform vec2 uShadowPos, uShadowRadius, uHolePos;
      uniform float uShadowStrength, uHoleRadius, uHoleSeed;
      varying vec2 vP;
      ${A}
      void main() {
        // Пробоина: радиус рвётся шумом по углу, по краю тёмная кромка надрыва.
        vec2 dh = vP - uHolePos;
        float ang = atan(dh.y, dh.x);
        float torn = uHoleRadius * (0.78 + 0.32 * vnoise(vec2(ang * 2.2 + uHoleSeed, uHoleSeed)) + 0.12 * vnoise(vec2(ang * 9.0, 3.0)));
        float dist = length(dh);
        if (uHoleRadius > 0.0 && dist < torn) discard;

        // Волокно: очень тихое, чтобы лист не был пластиком.
        float fiber = vnoise(vP * vec2(40.0, 6.0)) * 0.5 + vnoise(vP * 90.0) * 0.5;
        vec3 col = uPaper * (0.985 + 0.03 * fiber);

        // Тень: эллипс с чётким краем (аниме), не размытое пятно.
        vec2 ds = (vP - uShadowPos) / uShadowRadius;
        float sd = length(ds);
        float aa = fwidth(sd);
        float sh = (1.0 - smoothstep(1.0 - aa, 1.0 + aa, sd)) * uShadowStrength;
        col = mix(col, mix(uPaper, uShadowTint, 0.35), sh);

        float rimW = 0.06 * uHoleRadius;
        float rim = uHoleRadius > 0.0 ? 1.0 - smoothstep(torn, torn + rimW, dist) : 0.0;
        col = mix(col, uInk, rim * 0.85);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function it(){let e=[],t=[];for(let n=0;n<24;n++)e.push(new f),t.push(new f);return new i({side:2,uniforms:{uPaper:O(D.paper),uInk:O(D.ink),uTint:O(D.nightHi),uKeyDir:k.uKeyDir,uResolution:k.uResolution,uPoseTime:k.uPoseTime,uShards:{value:null},uImpact:{value:new S},uCrumple:{value:0},uSeed:{value:1},uStep:{value:.52},uPrint:{value:null},uPrintRect:{value:new f(-1.8,-3.2,3.6,6.4)},uPrintOn:{value:0},uPrintFront:{value:0},uShadow:{value:e},uShadowCore:{value:t},uShadowHead:{value:new f},uShadowHeadCore:{value:new f},uShadowN:{value:0},uShadowOn:{value:0}},vertexShader:`
      uniform sampler2D uShards;
      uniform vec2 uImpact;
      uniform float uCrumple, uSeed;
      attribute vec2 aPivot;
      attribute float aCell, aE, aNb;
      varying vec2 vRest;
      varying vec3 vWorld;
      varying float vE, vTorn, vRim, vSelf;
      ${A}

      // Смятие: лист стягивается к точке удара, встаёт шатром под пружиной и ломается
      // радиальными складками (треугольная волна по углу: острые гребни, плоские грани).
      vec3 crumple(vec2 p) {
        if (uCrumple <= 0.0) return vec3(p.x, 0.0, p.y);
        vec2 d = p - uImpact;
        float r = length(d);
        vec2 u = r > 1e-4 ? d / r : vec2(0.0);
        float a = atan(d.y, d.x);
        float ph = a / 6.2831853 * 9.0 + (vnoise(vec2(r * 2.3, uSeed)) - 0.5) * 2.2;
        float ridge = abs(fract(ph) - 0.5) * 2.0;
        float pull = 0.5 * r * exp(-r * 0.9);
        float tent = 0.15 * exp(-r * r * 3.2);
        float fold = (ridge - 0.5) * 0.2 * exp(-r * 0.55) * smoothstep(0.04, 0.3, r);
        float wrinkle = (vnoise(p * 3.1 + uSeed * 7.0) - 0.5) * 0.1 * exp(-r * 0.4);
        vec2 q = p - u * pull * uCrumple;
        return vec3(q.x, (tent + fold + wrinkle) * uCrumple, q.y);
      }
      vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }

      void main() {
        vec2 p = position.xz;
        int ci = int(aCell + 0.5);
        vec4 q = texelFetch(uShards, ivec2(0, ci), 0);
        vec4 tr = texelFetch(uShards, ivec2(1, ci), 0);
        float nbFlag = aNb > -0.5 ? texelFetch(uShards, ivec2(1, int(aNb + 0.5)), 0).w : 0.0;
        vec3 pc = crumple(p);
        vec3 pv = crumple(aPivot);
        vec3 w = pv + qrot(q, pc - pv) + tr.xyz;
        vRest = p;
        vWorld = w;
        vE = aE;
        vTorn = max(tr.w, nbFlag);
        // край пробоины: сам держится, сосед оторван — кромка толще
        vRim = step(1.5, nbFlag) * step(tr.w, 1.5);
        vSelf = tr.w;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }
    `,fragmentShader:`
      #define SHADOW_N 24
      uniform vec3 uPaper, uInk, uTint, uKeyDir;
      uniform vec2 uResolution;
      uniform float uStep, uSeed, uPrintOn, uPrintFront, uShadowOn, uCrumple;
      uniform vec2 uImpact;
      uniform sampler2D uPrint;
      uniform vec4 uPrintRect;
      uniform vec4 uShadow[SHADOW_N];
      uniform vec4 uShadowCore[SHADOW_N];
      uniform vec4 uShadowHead, uShadowHeadCore;
      uniform int uShadowN;
      varying vec2 vRest;
      varying vec3 vWorld;
      varying float vE, vTorn, vRim, vSelf;
      ${A}

      void main() {
        // Грань: нормаль по производным, свет один на мир. Плоский лист целиком в свету,
        // смятый ломается на светлые и теневые грани с чёткой границей по рёбрам.
        vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        if (dot(N, cameraPosition - vWorld) < 0.0) N = -N;
        float lit = step(uStep, dot(N, normalize(uKeyDir)));
        vec3 shade = mix(uPaper, uTint, 0.35);
        vec3 core = mix(uPaper, uTint, 0.62);
        // Изнанка темнее: снизу, на ночи, лист и осколки читаются тёмной бумагой, лицо осколка светлым.
        vec3 col = gl_FrontFacing ? mix(shade, uPaper, lit) : mix(core, shade, lit);

        // Волокно: очень тихое, чтобы лист не был пластиком.
        float fiber = vnoise(vRest * vec2(40.0, 6.0)) * 0.5 + vnoise(vRest * 90.0) * 0.5;
        col *= 0.985 + 0.03 * fiber;

        {
          // Тень: проекция хребта на лист капсулами, край чёткий. Два тона: падающая и у касания.
          if (uShadowOn > 0.5 && gl_FrontFacing) {
            float dc = 1e3;
            float dk = 1e3;
            for (int k = 0; k < SHADOW_N - 1; k++) {
              if (k >= uShadowN - 1) break;
              vec4 a = uShadow[k];
              vec4 b = uShadow[k + 1];
              vec2 pa = vRest - a.xy;
              vec2 ba = b.xy - a.xy;
              float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
              float dd = length(pa - ba * h);
              dc = min(dc, dd - mix(a.z, b.z, h));
              vec4 ca = uShadowCore[k];
              vec4 cb = uShadowCore[k + 1];
              vec2 qa = vRest - ca.xy;
              vec2 qb = cb.xy - ca.xy;
              float hk = clamp(dot(qa, qb) / max(dot(qb, qb), 1e-8), 0.0, 1.0);
              dk = min(dk, length(qa - qb * hk) - mix(ca.z, cb.z, hk));
            }
            float dh = length(vRest - uShadowHead.xy);
            dc = min(dc, dh - uShadowHead.z);
            dk = min(dk, length(vRest - uShadowHeadCore.xy) - uShadowHeadCore.z);
            float ac = fwidth(dc) * 0.75;
            float ak = fwidth(dk) * 0.75;
            col = mix(col, shade, 1.0 - smoothstep(-ac, ac, dc));
            col = mix(col, core, 1.0 - smoothstep(-ak, ak, dk));
          }

          // Куски нарисованной линии на оторванных осколках: тушь с сухой кромкой. На целом листе
          // отпечатка нет (читался вторым серым змеем). Тушь пропитала лист: с изнанки тот же рисунок.
          vec2 puv = (vRest - uPrintRect.xy) / uPrintRect.zw;
          if (puv.x > 0.0 && puv.x < 1.0 && puv.y > 0.0 && puv.y < 1.0) {
            vec4 pr = texture2D(uPrint, puv);
            float n = vnoise(vRest * 16.0 + 3.1) - 0.5 + (vnoise(vRest * 61.0) - 0.5) * 0.4;
            float wv = pr.r + n * 0.26;
            float wa = fwidth(wv);
            float on = uPrintOn * step(pr.b, uPrintFront + 0.004) * step(1.5, vSelf);
            float wash = smoothstep(0.5 - wa, 0.5 + wa, wv) * on;
            col = mix(col, mix(col, uInk, 0.62), wash);
            // Сухая кромка размыва: тонкая линия туши, рвётся кистью.
            float rim = 1.0 - smoothstep(wa * 0.9, wa * 2.2, abs(wv - 0.5));
            rim *= step(0.3, vnoise(vRest * 7.0 + 9.0)) * on;
            col = mix(col, uInk, rim);
            float dg = pr.g;
            float da = fwidth(dg);
            col = mix(col, uInk, smoothstep(0.5 - da, 0.5 + da, dg));
          }
        }

        // Сгибы смятия тушью: те же радиальные гребни, что гнут сетку, рисованной линией.
        // Толщина по пикселям: производная угла считается через радиус, без шва atan.
        if (uCrumple > 0.02) {
          vec2 d = vRest - uImpact;
          float r = max(length(d), 1e-3);
          float ph = atan(d.y, d.x) / 6.2831853 * 9.0 + (vnoise(vec2(r * 2.3, uSeed)) - 0.5) * 2.2;
          float fph = 9.0 / 6.2831853 * length(fwidth(vRest)) / r + 1e-5;
          float amp = uCrumple * exp(-r * 0.55) * smoothstep(0.08, 0.35, r);
          float k = abs(fract(ph + 0.5) - 0.5) / fph;
          float wln = (0.6 + 1.4 * amp) * max(1.0, uResolution.y / 1920.0 * 2.5);
          float crease = (1.0 - smoothstep(wln - 0.7, wln + 0.7, k)) * step(0.3, amp);
          crease *= step(0.42, vnoise(vec2(r * 5.0, floor(ph + 0.5) * 3.7 + uSeed)));
          col = mix(col, uInk, crease * 0.85);
        }

        // Кромка надрыва тушью: постоянная толщина в пикселях, гуляет как рука.
        float fe = fwidth(vE);
        float wpx = max(1.0, (2.0 + 3.0 * vnoise(vRest * 47.0 + uSeed)) * (1.0 + 1.2 * vRim) * uResolution.y / 1920.0 * 1.6);
        float tear = (1.0 - smoothstep(max(0.0, wpx - 1.0) * fe, wpx * fe, vE)) * step(0.35, vTorn);
        col = mix(col, uInk, tear);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}var at={negative:1,outline:2,lines:3},ot=.7,K=class{name=`post`;target;heroTarget;material;quad;orthoScene=new u;orthoCam=new r(-1,1,1,-1,0,1);stage;buf=new S;tmp=new e;clear=new m;impactPoint=[0,0,0];focus=null;hero=null;vignette=0;impact=0;speed=0;smear=0;needHero=!1;constructor(e){this.stage=e,this.target=new a(1,1,{type:h,samples:4}),this.heroTarget=new a(1,1,{type:h,samples:4}),this.material=new i({depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:this.target.texture},tHero:{value:this.heroTarget.texture},uHero:{value:0},uMode:{value:0},uSmear:{value:0},uVignette:{value:0},uCenter:{value:new S(.5,.5)},uHoleR:{value:.2},uResolution:k.uResolution,uPaper:O(D.paper),uInk:O(D.ink),uMosaic:O(D.mosaic),uNight:O(D.night),uSeed:{value:0},uSpeed:{value:0},uSpeedSeed:{value:0},uPulse:{value:1},uFocus:{value:new S(.5,.5)}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
      `,fragmentShader:`
        uniform sampler2D tScene, tHero;
        uniform float uMode, uSmear, uHero, uVignette, uSeed, uSpeed, uSpeedSeed, uPulse, uHoleR;
        uniform vec2 uCenter, uResolution, uFocus;
        uniform vec3 uPaper, uInk, uMosaic, uNight;
        varying vec2 vUv;
        ${A}
        float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        float heroAt(vec2 uv) { return uHero * smoothstep(0.35, 0.65, texture2D(tHero, uv).a); }

        // Рисованные штрихи к точке: клинья, тонкий кончик у центра, толще к краю.
        // Большинство короткие (только у края кадра), редкие длинные почти до точки, редкие толстые.
        // d в долях высоты кадра. Ширина сглаживания считается по радиусу, а не fwidth: на шве угла
        // atan даёт скачок, и fwidth нарисовал бы лишнюю линию. Возвращает покрытие и случайное число штриха.
        vec2 strokes(vec2 d, float seed, float density, float inner, float bins) {
          float r = max(length(d), 1e-4);
          float x = (atan(d.y, d.x) / 6.2831853 + 0.5) * bins;
          float id = floor(x);
          float f = fract(x) - 0.5;
          float h1 = hash12(vec2(id, seed));
          float h2 = hash12(vec2(id, seed + 17.0));
          float h3 = hash12(vec2(id, seed + 5.0));
          float h4 = hash12(vec2(id, seed + 29.0));
          float on = step(1.0 - density, h1);
          float r0 = h3 < 0.14 ? inner * 0.75 : inner * (1.25 + 1.3 * h3);
          float grow = clamp((r - r0) / (0.3 + 0.3 * h2), 0.0, 1.0);
          float toBins = bins / (6.2831853 * r);
          float thick = h4 > 0.9 ? 2.6 : 0.5 + 0.7 * h2;
          // толщина не больше ~1.4% высоты кадра (толстые до 3.6%): у далёкой точки клинья не становятся полосами
          float w = min((0.05 + 0.3 * h2 * h2) * thick * grow, 0.014 * toBins * thick);
          float aa = toBins / uResolution.y;
          // кончик штриха не тает в полупрозрачность: не тоньше полутора пикселей
          w = max(w, aa * 0.75);
          float off = (h3 - 0.5) * 0.4;
          float cov = on * (1.0 - smoothstep(w - aa, w + aa, abs(f - off))) * step(r0, r);
          return vec2(cov, h2);
        }

        // Перепад яркости сцены с шагом o (пиксели кадра).
        float sceneEdge(vec2 o) {
          float gx = luma(texture2D(tScene, vUv + vec2(o.x, 0.0)).rgb) - luma(texture2D(tScene, vUv - vec2(o.x, 0.0)).rgb);
          float gy = luma(texture2D(tScene, vUv + vec2(0.0, o.y)).rgb) - luma(texture2D(tScene, vUv - vec2(0.0, o.y)).rgb);
          return length(vec2(gx, gy));
        }
        // Край силуэта героя шириной o: где рядом есть и герой, и не герой.
        float heroEdge(vec2 o) {
          float a = heroAt(vUv + vec2(o.x, 0.0));
          float b = heroAt(vUv - vec2(o.x, 0.0));
          float c = heroAt(vUv + vec2(0.0, o.y));
          float d = heroAt(vUv - vec2(0.0, o.y));
          float e = heroAt(vUv + o * 0.7071);
          float f = heroAt(vUv - o * 0.7071);
          float hi = max(max(max(a, b), max(c, d)), max(e, f));
          float lo = min(min(min(a, b), min(c, d)), min(e, f));
          return step(0.5, hi - lo);
        }

        // Силуэт героя, раздутый на o: вокруг силуэта полоса туши отделяет его от лучей.
        float heroNear(vec2 o) {
          float m = heroAt(vUv);
          for (int k = 0; k < 8; k++) {
            float a = float(k) * 0.7853982;
            m = max(m, heroAt(vUv + o * vec2(cos(a), sin(a))));
          }
          return m;
        }

        void main() {
          vec3 c = texture2D(tScene, vUv).rgb;
          vec2 px = 1.0 / uResolution;
          float s = uResolution.y / 1920.0;
          vec2 asp = vec2(uResolution.x / uResolution.y, 1.0);
          // круг трещин вокруг пробоины (рваный)
          vec2 dh = (vUv - uCenter) * asp;
          float ha = atan(dh.y, dh.x);
          float inHole = 1.0 - step(uHoleR * (0.8 + 0.45 * vnoise(vec2(ha * 2.6 + uSeed, uSeed))), length(dh));
          // голова: туда сходятся лучи
          vec2 fd = (vUv - uFocus) * asp;
          float fr = length(fd);
          float fa = atan(fd.y, fd.x);
          float M = heroAt(vUv);

          if (uMode > 0.5 && uMode < 1.5) {
            // Негатив: тушь, у пробоины лист и трещины наоборот, лучи бумагой в голову,
            // дракон сплошным бумажным силуэтом — копьё, которое пробивает лист.
            // трещины белыми линиями только у пробоины, без заливки: белое пятно спорило с копьём
            vec3 o = mix(uInk, uPaper, step(0.1, sceneEdge(px * max(1.0, 2.5 * s))) * inHole);
            vec2 st = strokes(fd, uSeed + 11.0, 0.36, 0.12, 84.0);
            o = mix(o, uPaper, st.x);
            // копьё жирнее настоящего силуэта и отделено от лучей широкой полосой туши
            float gap = max(5.0, 26.0 * s);
            o = mix(o, uInk, heroNear(px * gap));
            c = mix(o, uPaper, heroNear(px * max(1.5, 6.0 * s)));
          } else if (uMode > 2.5) {
            // Линии: тушь, тонкие бумажные штрихи в голову, дракон тушью с толстым рваным
            // бумажным контуром, у пробоины рваные края листа.
            float rough = (2.0 + 4.5 * vnoise(vUv * vec2(28.0, 50.0) + uSeed)) * max(s, 0.35);
            float e = step(0.09 + 0.08 * vnoise(vUv * 90.0 + uSeed), sceneEdge(px * rough)) * inHole;
            vec2 st = strokes(fd, uSeed + 3.0, 0.55, 0.14, 120.0);
            float hw = max(2.0, (7.0 + 9.0 * vnoise(vUv * vec2(18.0, 31.0) + uSeed * 1.7)) * s);
            float he = heroEdge(px * hw);
            vec3 o = mix(uInk, uPaper, max(e, st.x * (1.0 - M)));
            o = mix(o, uInk, M);
            c = mix(o, uPaper, he);
          } else if (uMode > 1.5) {
            // Контур: на туши бирюзой края дракона (с чертами морды) и листа у пробоины.
            // трещины тонкие и только у самой пробоины, контур дракона толстый: главный — дракон
            float near = 1.0 - step(uHoleR * 0.55 * (0.7 + 0.6 * vnoise(vec2(ha * 3.3 + uSeed, length(dh) * 9.0))), length(dh));
            float e = smoothstep(0.06, 0.14, sceneEdge(px)) * max(near, M);
            float he = heroEdge(px * max(2.0, 9.0 * s));
            c = mix(uInk, uMosaic, max(e, he));
          } else if (uSmear > 0.5 && uHero > 0.5) {
            // Смаз: одна форма дракона на ночи, без листа и мусора вокруг.
            vec4 h = texture2D(tHero, vUv);
            c = mix(uNight, h.rgb / max(h.a, 1e-3), M);
          }

          // Линии скорости к точке движения. На светлом (лист) тушью, на тёмном (ночь) бумагой и бирюзой.
          if (uSpeed > 0.001 && uMode < 0.5) {
            vec2 st = strokes(fd, uSpeedSeed, 0.42 * uSpeed, mix(0.62, 0.3, uSpeed) * uPulse, 150.0);
            // середина кадра чистая, даже если точка у края: штрихи обрамляют кадр, а не режут героя;
            // обрыв резкий, у каждого штриха на своём радиусе: без полупрозрачного хвоста
            st.x *= step((0.22 + 0.16 * fract(st.y * 7.31)) * uPulse, length((vUv - 0.5) * asp));
            st.x *= 1.0 - M;
            vec3 onDark = st.y > 0.72 ? uMosaic : uPaper;
            vec3 lc = luma(c) > 0.45 ? uInk : onDark;
            c = mix(c, lc, st.x);
          }

          // Затемнение краёв к туши (замах), не к прозрачности.
          vec2 v = (vUv - 0.5) * asp;
          float vig = smoothstep(0.25, 0.75, length(v) + 0.08 * vnoise(vUv * 6.0));
          // на ударных кадрах только два цвета: без затемнения
          c = mix(c, uInk, vig * uVignette * step(uMode, 0.5));

          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }
      `});let n=new p;n.setAttribute(`position`,new g(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new t(n,this.material),this.quad.frustumCulled=!1,this.orthoScene.add(this.quad)}heroRoot(){return this.hero??this.focus?.root??null}toScreen(e,t){return e.project(this.stage.camera),e.z>=1?!1:(t.set(Math.min(1.15,Math.max(-.15,e.x*.5+.5)),Math.min(1.15,Math.max(-.15,e.y*.5+.5))),!0)}update(e){this.stage.renderer.getDrawingBufferSize(this.buf),(this.target.width!==this.buf.x||this.target.height!==this.buf.y)&&(this.target.setSize(this.buf.x,this.buf.y),this.heroTarget.setSize(this.buf.x,this.buf.y)),k.uResolution.value.copy(this.buf),k.uTime.value=e.t,k.uPoseTime.value=e.poseT;let t=this.material.uniforms,n=this.stage.camera,r=e.calm?void 0:e.timeline.active(`fx.impact`,e.t)[0];r&&r.cue.p.mode===`negative`&&r.local>=.124999&&(r=void 0),this.impact=r?at[r.cue.p.mode]:0,t.uMode.value=this.impact,t.uSeed.value=r?Math.floor(r.cue.at*24):0,this.smear=+(e.timeline.active(`dragon.smear`,e.t).length>0),t.uSmear.value=this.smear;let i=this.heroRoot();this.needHero=!!i&&(this.impact>0||this.smear>0),t.uHero.value=+!!this.needHero;let a=0;for(let t of e.timeline.started(`fx.vignette`,e.t)){let e=t.cue.dur>0?T[t.cue.p.ease](t.progress):1;a=w(a,t.cue.p.amount,e)}this.vignette=a,t.uVignette.value=a;let o=t.uCenter.value;this.tmp.set(...this.impactPoint);let s=Math.max(.05,this.tmp.distanceTo(n.position));this.toScreen(this.tmp,o)||o.set(.5,.5),t.uHoleR.value=ot/(2*s*Math.tan(n.fov/2*Math.PI/180));let c=0;for(let t of e.timeline.started(`fx.speedlines`,e.t)){let e=t.cue.dur>0?T[t.cue.p.ease](t.progress):1;c=w(c,t.cue.p.amount,e)}this.speed=c,t.uSpeed.value=c;let l=Math.floor(e.poseT*24+1e-6);t.uSpeedSeed.value=e.calm?7:l%997+7,t.uPulse.value=e.calm?1:[1,.82,1.12,.9,1.2,.86][Math.floor(e.poseT*12+1e-6)%6];let u=t.uFocus.value;this.impact>0?u.copy(o):u.set(.5,.5),(c>.001||this.impact>0)&&this.focus&&this.focus(this.tmp)&&this.toScreen(this.tmp,u)}renderHero(){let e=this.heroRoot();if(!e)return;e.traverse(e=>e.layers.enable(7));let{renderer:t,scene:n,camera:r}=this.stage,i=r.layers.mask,a=n.background,o=n.fog,s=t.getClearAlpha();t.getClearColor(this.clear),r.layers.set(7),n.background=null,n.fog=null,t.setClearColor(0,0),t.setRenderTarget(this.heroTarget),t.clear(),t.render(n,r),r.layers.mask=i,n.background=a,n.fog=o,t.setClearColor(this.clear,s)}render=()=>{let e=this.stage.renderer;this.needHero&&this.renderHero(),e.setRenderTarget(this.target),e.render(this.stage.scene,this.stage.camera),e.setRenderTarget(null),e.render(this.orthoScene,this.orthoCam)};probe=()=>({impact:this.impact,vignette:this.vignette,speedlines:this.speed,smear:this.smear});dispose(){this.target.dispose(),this.heroTarget.dispose(),this.material.dispose()}};function st(e,t){let n=Math.min(1.35,Math.max(.55,1.45-e/8));return .036*(.45+t)*n}var ct=.04,q=.06,lt=1.15,ut=2.2,J=class{half=[];drops=[];arc=[];speed=0;scan=1;lastSplashArc=-1e9;seed;constructor(e){this.seed=e}push(e){for(let t=this.half.length;t<e.length;t++){let n=e[t];if(t===0)this.arc.push(0),this.speed=0;else{let r=e[t-1],i=Math.hypot(n.x-r.x,n.y-r.y);this.arc.push(this.arc[t-1]+i);let a=Math.max(.001,n.t-r.t),o=1-Math.exp(-a/ct);this.speed+=(i/a-this.speed)*o}this.half.push(st(this.speed,n.pressure))}this.scanSplashes(e)}scanSplashes(e){let t=e.length,n=this.arc[t-1]??0;for(;this.scan<t-1&&this.arc[this.scan]+q<=n;){let n=this.scan++,r=this.arc[n];if(r<q)continue;let i=n;for(;i>0&&r-this.arc[i]<q;)i--;let a=n;for(;a<t-1&&this.arc[a]-r<q;)a++;let o=e[n],s=e[i],c=e[a],l=o.x-s.x,u=o.y-s.y,d=c.x-o.x,f=c.y-o.y,p=Math.hypot(l,u),m=Math.hypot(d,f);if(p<1e-5||m<1e-5)continue;let h=(l*d+u*f)/(p*m),g=Math.acos(Math.max(-1,Math.min(1,h))),ee=Math.max(.001,c.t-s.t),_=(p+m)/ee;if(g<lt||_<ut||r-this.lastSplashArc<.3)continue;this.lastSplashArc=r;let v=re(this.seed*977+n*131+7),y=l/p,b=u/p,x=3+Math.floor(v()*3),S=this.half[n];for(let e=0;e<x;e++){let e=S*1.6+.03+v()*(.06+_*.012),t=(v()-.5)*.9,n=y*Math.cos(t)-b*Math.sin(t),r=y*Math.sin(t)+b*Math.cos(t);this.drops.push({x:o.x+n*e,y:o.y+r*e,r:S*(.25+v()*.55)})}}}};function dt(e=D.ink){return new i({uniforms:{uColor:O(e),uPoseTime:k.uPoseTime},vertexShader:`
      varying vec2 vP;
      void main() {
        vec4 p = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        vec4 w = modelMatrix * p;
        vP = w.xz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }
    `})}var Y=.0015,en=class{group=new _;ribbon;drops;caps;pos;geo;cap;tracker;built=0;dropsBuilt=0;seed;m=new d;constructor(e,n=4096){this.seed=e,this.cap=n,this.tracker=new J(e),this.pos=new Float32Array(n*2*3);let r=new Uint32Array((n-1)*6);for(let e=0;e<n-1;e++){let t=e*2;r.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}this.geo=new p,this.geo.setAttribute(`position`,new g(this.pos,3).setUsage(b)),this.geo.setIndex(new g(r,1)),this.geo.setDrawRange(0,0);let i=dt();this.ribbon=new t(this.geo,i),this.ribbon.frustumCulled=!1;let a=new v(1,18);a.rotateX(-Math.PI/2),this.drops=new x(a,i,256),this.drops.count=0,this.drops.frustumCulled=!1,this.caps=new x(a,i,2),this.caps.count=0,this.caps.frustumCulled=!1,this.group.add(this.ribbon,this.caps,this.drops)}clear(){this.tracker=new J(this.seed),this.built=0,this.dropsBuilt=0,this.geo.setDrawRange(0,0),this.drops.count=0,this.caps.count=0,this.ribbon.visible=!0,this.caps.visible=!0}update(e){let t=Math.min(e.length,this.cap);if(t===0)return;this.tracker.push(e.length>this.cap?e.slice(0,this.cap):e);let n=Math.max(0,this.built-1);for(let r=n;r<t;r++)this.writeVertex(e,r,t);this.built=t,this.geo.getAttribute(`position`).needsUpdate=!0,this.geo.setDrawRange(0,Math.max(0,t-1)*6);let r=this.tracker.half,i=e[0],a=e[t-1],o=t<8;this.setCircle(this.caps,0,i,Math.max(r[0],o?.07:0)),this.setCircle(this.caps,1,a,Math.max(r[t-1],o?.07:0)),this.caps.count=2,this.caps.instanceMatrix.needsUpdate=!0;let s=this.tracker.drops;for(let e=this.dropsBuilt;e<Math.min(s.length,256);e++)this.setCircle(this.drops,e,s[e],s[e].r);s.length!==this.dropsBuilt&&(this.dropsBuilt=Math.min(s.length,256),this.drops.count=this.dropsBuilt,this.drops.instanceMatrix.needsUpdate=!0)}setCircle(e,t,n,r){this.m.makeScale(r,1,r).setPosition(n.x,Y,-n.y),e.setMatrixAt(t,this.m)}writeVertex(e,t,n){let r=e[Math.max(0,t-1)],i=e[Math.min(n-1,t+1)],a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=this.tracker.half[t],l=e[t],u=t*6;this.pos[u]=l.x-o*c,this.pos[u+1]=Y,this.pos[u+2]=-(l.y+a*c),this.pos[u+3]=l.x+o*c,this.pos[u+4]=Y,this.pos[u+5]=-(l.y-a*c)}handOver(){this.ribbon.visible=!1,this.caps.visible=!1}dispose(){this.geo.dispose(),this.ribbon.material.dispose()}},tn=class{points=[];active=!1;onStart=null;onEnd=null;el;camera;ray=new s;ndc=new S;hit=new e;plane=new l(new e(0,1,0),0);t0=0;pointerId=-1;constructor(e,t){this.el=e,this.camera=t,e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.move),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.up)}add(e){let t=this.el.getBoundingClientRect();if(this.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))return;let n=this.hit.x,r=-this.hit.z,i=this.points[this.points.length-1];if(i&&Math.hypot(n-i.x,r-i.y)<.002)return;let a=e.pointerType===`mouse`||!(e.pressure>0)?.5:Math.min(1,e.pressure);this.points.push({x:n,y:r,t:Math.max(0,(e.timeStamp-this.t0)/1e3),pressure:a})}down=e=>{this.active||(!this.onStart||this.onStart())&&(this.active=!0,this.pointerId=e.pointerId,this.el.setPointerCapture(e.pointerId),this.points.length=0,this.t0=e.timeStamp,this.add(e))};move=e=>{if(!this.active||e.pointerId!==this.pointerId)return;let t=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[];if(t.length===0)this.add(e);else for(let e of t)this.add(e)};up=e=>{this.active&&e.pointerId===this.pointerId&&(this.add(e),this.active=!1,this.points.length>0&&this.onEnd?.(this.points.slice()))};dispose(){this.el.removeEventListener(`pointerdown`,this.down),this.el.removeEventListener(`pointermove`,this.move),this.el.removeEventListener(`pointerup`,this.up),this.el.removeEventListener(`pointercancel`,this.up)}},X={draw:{prompt:`Проведи линию`},sound:{mute:`Выключить звук`,unmute:`Включить звук`}};function nn(){let e=document.createElement(`div`);return e.textContent=X.draw.prompt,e.setAttribute(`aria-live`,`polite`),e.style.cssText=[`position:fixed`,`left:0`,`right:0`,`bottom:calc(18vh + env(safe-area-inset-bottom))`,`text-align:center`,`pointer-events:none`,`user-select:none`,`color:${D.ink}`,`font:900 clamp(28px,8.5vw,54px)/1 'Arial Black','Helvetica Neue',Arial,sans-serif`,`letter-spacing:-0.02em`,`text-transform:uppercase`,`transform:rotate(-3deg)`,`z-index:5`].join(`;`),document.body.appendChild(e),{show:()=>{e.style.display=`block`},hide:()=>{e.style.display=`none`}}}var rn=`
.tw-sound {
  position: fixed;
  top: max(10px, env(safe-area-inset-top));
  right: max(10px, env(safe-area-inset-right));
  z-index: 10;
  width: 44px; height: 44px; padding: 0; margin: 0;
  display: grid; place-items: center;
  border-radius: 50%;
  border: 2px solid var(--tw-fg);
  background: var(--tw-bg);
  color: var(--tw-fg);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.tw-sound[data-tone='paper'] { --tw-fg: ${D.ink}; --tw-bg: ${D.paper}; }
.tw-sound[data-tone='night'] { --tw-fg: ${D.paper}; --tw-bg: ${D.night}; }
.tw-sound:focus { outline: none; }
.tw-sound:focus-visible { outline: 3px solid ${D.mosaic}; outline-offset: 3px; }
.tw-sound:active { transform: translateY(1px); }
.tw-sound svg { width: 24px; height: 24px; display: block; }
.tw-sound .tw-on, .tw-sound .tw-off { fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.tw-sound[data-muted='1'] .tw-on { display: none; }
.tw-sound[data-muted='0'] .tw-off { display: none; }
`,an=`
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3.5 9.2h3.6L12 5v14l-4.9-4.2H3.5z" fill="currentColor"/>
  <path class="tw-on" d="M15.4 9.1a4 4 0 0 1 0 5.8M17.9 6.4a7.8 7.8 0 0 1 0 11.2"/>
  <path class="tw-off" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>
</svg>`;function on(e,t=document.body){if(!document.getElementById(`tw-sound-css`)){let e=document.createElement(`style`);e.id=`tw-sound-css`,e.textContent=rn,document.head.appendChild(e)}let n=document.createElement(`button`);n.type=`button`,n.className=`tw-sound`,n.innerHTML=an,n.dataset.tone=`paper`;let r=e=>{let t=e?X.sound.unmute:X.sound.mute;n.setAttribute(`aria-label`,t),n.title=t,n.dataset.muted=e?`1`:`0`};r(e.muted),e.onMuted(r),n.addEventListener(`click`,()=>{e.setMuted(!e.muted),e.unlock()}),t.appendChild(n);let i=`paper`,a=e=>{e!==i&&(i=e,n.dataset.tone=e)};return{name:`soundButton`,el:n,setTone:a,update:e=>a(e.timeline.last(`dragon.dive`,e.t)?`night`:`paper`),dispose:()=>n.remove()}}var sn=`modulepreload`,cn=function(e,t){return new URL(e,t).href},ln={},Z={},un=function(e){return e.pathname.endsWith(`.css`)},dn=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Q=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=cn(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=un(i);return dn(ln,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Z[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:sn,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Z[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Z[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=`twelve.muted`,er=40,tr=60;function nr(){try{return localStorage.getItem($)===`1`}catch{return!1}}function rr(e){try{e?localStorage.setItem($,`1`):localStorage.removeItem($)}catch{}}var ir=class{name=`sound`;out=null;mutedState=nr();character=null;loading=null;gestured=!1;prevT=NaN;listeners=new Set;down=!1;lastX=0;lastY=0;lastStamp=-1;speed=0;pressure=.5;get muted(){return this.mutedState}load(){return this.loading??=Q(async()=>{let{createAudio:e}=await import(`./audio-Bq-hDe6G.js`);return{createAudio:e}},__vite__mapDeps([0,1,2]),import.meta.url).then(({createAudio:e})=>{let t=e();return t.setMuted(this.mutedState),t.setCharacter(this.character),this.out=t,this.gestured&&t.unlock().catch(()=>{}),t},e=>(console.warn(`Звук не загрузился`,e),null)),this.loading}unlock(){this.gestured=!0,this.out?this.out.unlock().catch(()=>{}):this.load()}setMuted(e){if(e!==this.mutedState){this.mutedState=e,rr(e),this.out?.setMuted(e);for(let t of this.listeners)t(e)}}onMuted(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setCharacter(e){this.character=e,this.out?.setCharacter(e)}restart(){this.out?.reset(),this.prevT=NaN}listen(e,t){let n=e=>{this.unlock(),this.down=!0,this.lastX=e.clientX,this.lastY=e.clientY,this.lastStamp=e.timeStamp,this.speed=0,this.pressure=ar(e)},r=e=>{if(!this.down)return;let n=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[];for(let t of n.length?n:[e])this.track(t);t()&&this.out?.ink(this.speed,this.pressure)},i=()=>{this.unlock(),this.down=!1,this.speed=0,this.out?.ink(0,0)};return e.addEventListener(`pointerdown`,n,{passive:!0}),e.addEventListener(`pointermove`,r,{passive:!0}),e.addEventListener(`pointerup`,i,{passive:!0}),e.addEventListener(`pointercancel`,i,{passive:!0}),()=>{e.removeEventListener(`pointerdown`,n),e.removeEventListener(`pointermove`,r),e.removeEventListener(`pointerup`,i),e.removeEventListener(`pointercancel`,i)}}splat(){this.down&&this.out?.ink(this.speed,this.pressure,!0)}track(e){let t=e.timeStamp-this.lastStamp;if(t<=0)return;let n=Math.hypot(e.clientX-this.lastX,e.clientY-this.lastY),r=1-Math.exp(-t/er);this.speed+=(n/t-this.speed)*r,this.lastX=e.clientX,this.lastY=e.clientY,this.lastStamp=e.timeStamp,this.pressure=ar(e)}update(e){let t=this.out;t&&(this.down&&this.speed>0&&performance.now()-this.lastStamp>tr&&(this.speed=0,t.ink(0,this.pressure)),e.t<this.prevT-1e-6&&t.reset(),this.prevT=e.t,t.update(e))}dispose(){this.listeners.clear(),this.out?.reset(),this.out?.setMuted(!0)}};function ar(e){return e.pointerType===`mouse`||!(e.pressure>0)?.5:Math.min(1,e.pressure)}var or=.25,sr=class{name=`vibrate`;count=0;prevT=NaN;fired=new WeakSet;buzz;constructor(e){let t=typeof navigator<`u`?navigator:null;this.buzz=e===void 0?t&&typeof t.vibrate==`function`?e=>t.vibrate(e):null:e}update(e){let t=this.prevT;if(this.prevT=e.t,!(!this.buzz||e.calm||e.params.harness||e.params.t!==null)&&(e.t<t-1e-6&&(this.fired=new WeakSet),!(Number.isNaN(t)||e.t<=t||e.t-t>or))){for(let n of e.timeline.crossed(t,e.t))if(!(n.type!==`ui.vibrate`||this.fired.has(n))){this.fired.add(n),this.count++;try{this.buzz(Math.max(1,Math.round(n.p.ms)))}catch{}}}}rearm(){this.prevT=-1e-6,this.fired=new WeakSet}};function cr(e){let{params:n,scene:r}=e,i=!n.harness&&n.t===null;r.background=new m(D.night);let a=G();a.uniforms.uShadowStrength.value=0,a.uniforms.uHoleRadius.value=0;let o=new t(new ee(16,16),a);o.rotation.x=-Math.PI/2;let s=new en(n.seed);r.add(o,s.group);let c=new K(e),l={name:`stage`,update:()=>{}};e.add(new W(e.camera,te,n.seed)),e.add(l),e.add(c),e.present=c.render;let u=null,d=null;return i&&(u=e.add(new ir),d=e.add(new sr),e.add(on(u))),{engine:e,blank:o,ink:s,post:c,sound:u,vibrate:d,mark:l}}async function lr(e){let t=cr(e),[{createStage:n},{testLine:r}]=await Promise.all([Q(()=>import(`./scene-Osj-WMn4.js`),__vite__mapDeps([3,4,5,6,7,8,2,9,10,11,1,12]),import.meta.url),Q(()=>import(`./testLines-DK60AaH7.js`),__vite__mapDeps([12,1]),import.meta.url)]),i=n(t),a=r(e.params.line,e.params.seed);t.ink.update(a);let o=i.launch(a);return t.sound&&(t.sound.listen(e.renderer.domElement,()=>!1),t.sound.setCharacter(o.dragon.ch)),await o.city,{sheet:t,launch:o}}async function ur(e){let{params:t}=e;if(t.harness||t.t!==null){await lr(e);return}let n=cr(e),{ink:r}=n,i=n.sound,a=n.vibrate,o=document.createElement(`div`);o.style.cssText=`position:fixed;inset:0;touch-action:none;cursor:crosshair;`,document.body.appendChild(o);let s=new tn(o,e.camera);i.listen(o,()=>s.active);let c=nn(),l=null,u=null,d=()=>u??=Q(()=>import(`./scene-Osj-WMn4.js`).then(e=>l=e.createStage(n)),__vite__mapDeps([3,4,5,6,7,8,2,9,10,11,1,12]),import.meta.url);requestAnimationFrame(()=>requestAnimationFrame(()=>{d(),i.load()}));let f=`idle`;window.__twelveLive={sound:i,vibrate:a,state:()=>f,stageReady:()=>l!==null,t:()=>e.clock.t,cues:()=>e.timeline.cues,programs:()=>e.renderer.info.programs?.length??0,engine:e};let p=(t,n)=>{f===`waiting`&&(i.setCharacter(t.launch(n).dragon.ch),i.restart(),a.rearm(),e.clock.seek(0),f=`playing`)};s.onStart=()=>f===`waiting`?!1:f===`playing`?(e.clock.t<e.timeline.end+.4||(l?.clear(),r.clear(),e.timeline=new C([]),i.setCharacter(null),i.restart(),f=`idle`,c.show()),!1):(r.clear(),c.hide(),f=`drawing`,!0),s.onEnd=e=>{r.update(e),f=`waiting`,l?p(l,e):d().then(t=>p(t,e))};let m=0;e.add({name:`draw`,update:()=>{f!==`playing`&&e.clock.seek(-1),f===`drawing`?(r.update(s.points),r.drops.count>m&&i.splat(),m=r.drops.count):m=0}})}var dr=[`wave`,`loop`,`zigzag`,`dot`,`knot`,`long`];function ei(e,t){let n=new URLSearchParams(e),r=n.get(`t`),i=r!==null&&r!==``&&Number.isFinite(Number(r))?Number(r):null,a=n.get(`line`)??`wave`,o=dr.includes(a)?a:`wave`,s=Number.parseInt(n.get(`seed`)??`1`,10)||1,c=n.get(`q`),l=c===`0`||c===`1`||c===`2`?Number(c):null,u=n.get(`calm`);return{t:i,line:o,seed:s,lab:n.get(`lab`)??`cube`,harness:n.get(`harness`)===`1`,calm:u===null?t:u===`1`,quality:l}}var ti={live:async()=>ur,cube:async()=>(await Q(async()=>{let{mountCube:e}=await import(`./cube-CFazE-a6.js`);return{mountCube:e}},__vite__mapDeps([13,4,6,9,12,1,2]),import.meta.url)).mountCube,dragon:async()=>(await Q(async()=>{let{mountDragon:e}=await import(`./lab-BD1Tw4xK.js`);return{mountDragon:e}},__vite__mapDeps([14,4]),import.meta.url)).mountDragon,head:async()=>(await Q(async()=>{let{mountHead:e}=await import(`./headLab-DmLU4vWp.js`);return{mountHead:e}},__vite__mapDeps([15,9,6,10,2]),import.meta.url)).mountHead,draw:async()=>(await Q(async()=>{let{mountDraw:e}=await import(`./lab-BD1Tw4xK.js`);return{mountDraw:e}},__vite__mapDeps([14,4]),import.meta.url)).mountDraw,impact:async()=>(await Q(async()=>{let{mountImpact:e}=await import(`./lab-BqnBolkW.js`);return{mountImpact:e}},__vite__mapDeps([16,4,6,9,5,7,8,2,10,12,1,11]),import.meta.url)).mountImpact,city:async()=>(await Q(async()=>{let{mountCity:e}=await import(`./lab-DhYa-kMW.js`);return{mountCity:e}},__vite__mapDeps([17,4,6,9,1,8,12,5,7,2,10,18]),import.meta.url)).mountCity,sound:async()=>(await Q(async()=>{let{mountSound:e}=await import(`./lab-B8uYFkbc.js`);return{mountSound:e}},__vite__mapDeps([19,4,5,6,7,8,2,9,10,12,1,0]),import.meta.url)).mountSound};(async function(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=ei(location.search,e),n=document.createElement(`canvas`);document.body.appendChild(n);let r=new ce(t,new C([]),n),i=!new URLSearchParams(location.search).has(`lab`);if(await(await(ti[i?`live`:t.lab]??ti.live)())(r),t.harness){let{installHarness:e}=await Q(async()=>{let{installHarness:e}=await import(`./harness-Brahu2iL.js`);return{installHarness:e}},[],import.meta.url),n=e(r);r.setSize(270,480,1),r.renderAt(t.t??0),n.ready=!0;return}let a=()=>r.setSize(window.innerWidth,window.innerHeight);window.addEventListener(`resize`,a),a(),t.t===null&&!i&&(r.clock.seek(-.8),n.addEventListener(`pointerdown`,()=>r.clock.seek(-.4))),r.start()})();export{en as a,G as c,H as d,M as f,J as i,it as l,lr as n,dt as o,j as p,Q as r,K as s,ur as t,W as u};