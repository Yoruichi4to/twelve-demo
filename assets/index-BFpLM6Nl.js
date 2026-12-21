const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./audio-kRZcgbsG.js","./steer-CoCekdgR.js","./rng-BmyCmsIb.js","./ease-DeQYeYsc.js","./scene-MelqVdY2.js","./cuesheet-BxFp6Pxq.js","./rolldown-runtime-P3Pd_6ND.js","./three-DWVm4f4n.js","./rig-qQEnoNRB.js","./palette-D_KySBiw.js","./shared-XHG3OZIP.js","./dragon-CSy3l4Tc.js","./character-Bk58O6s9.js","./process-D8roG18u.js","./head-BbeAG2yg.js","./sky-C_AD7ha4.js","./flight-DXHyy5F2.js","./testLines-DK60AaH7.js","./auto-CVkN_nvs.js","./control-j-4tkUF0.js","./cube-_oFd_mv6.js","./lab-DVYb3Wty.js","./headLab-BotLaxLr.js","./lab-D7ubmgSL.js","./lab-CesSdWld.js","./chunk-Bkb5X7u2.js","./lab-DU7ccOQ9.js","./titleLab-BYygjhIB.js","./title-BJnvfQbT.js","./lab-CecqYw__.js","./above-BwC_N85j.js","./labelLab-BIQhEmho.js","./labels-CEFWOpZ7.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,C as n,D as r,F as i,H as a,I as o,L as s,N as c,O as l,P as u,U as d,V as f,W as p,_ as m,a as h,b as g,c as _,d as v,h as y,i as b,j as x,k as S,l as C,m as w,o as T,t as ee,u as E,w as D,x as O,y as k,z as te}from"./three-DWVm4f4n.js";import{r as ne,t as re}from"./rig-qQEnoNRB.js";import{t as A}from"./palette-D_KySBiw.js";import{n as j,r as M,t as N}from"./shared-XHG3OZIP.js";import{r as ie,t as ae}from"./ease-DeQYeYsc.js";import{n as oe,t as se}from"./flight-DXHyy5F2.js";import{n as ce}from"./rng-BmyCmsIb.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var le=1e-6;function ue(e,t){return Math.floor(e*t+le)/t}function de(e,t){let n=t.active(`time.fps`,e)[0],r=n?n.cue.p.fps:12,i=t.active(`time.freeze`,e)[0];return i?{poseT:i.cue.at,fps:r,frozen:!0}:{poseT:ue(e,r),fps:r,frozen:!1}}var et=class{t;last=-1;paused=!1;maxStep=.05;constructor(e){this.t=e,typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{this.paused=document.hidden,this.last=-1})}tick(e){if(this.paused)return 0;if(this.last<0)return this.last=e,0;let t=Math.min((e-this.last)/1e3,this.maxStep);return this.last=e,this.t+=t,t}seek(e){this.t=e,this.last=-1}},tt={0:{tier:0,maxPixelRatio:1,farCity:!1},1:{tier:1,maxPixelRatio:1.5,farCity:!0},2:{tier:2,maxPixelRatio:2,farCity:!0}};function nt(e){if(e!==null)return e;let t=typeof navigator<`u`&&navigator.hardwareConcurrency||4;return t>=8?2:+(t>=4)}var P=1/120,rt=class{renderer;scene=new o;camera=new l(45,9/16,.05,400);size={width:1,height:1};params;timeline;quality;calm;present;directPresent;warmTarget=null;systems=[];simT=0;lastT=NaN;raf=0;clock;constructor(e,t,n){this.params=e,this.timeline=t,this.quality=nt(e.quality),this.calm=e.calm,this.renderer=new ee({canvas:n,antialias:!0,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:e.harness}),this.renderer.outputColorSpace=i,this.present=this.directPresent=()=>this.renderer.render(this.scene,this.camera),this.clock=new et(e.t??0)}add(e,t){let n=t?this.systems.indexOf(t):-1;return n>=0?this.systems.splice(n,0,e):this.systems.push(e),e}remove(e){let t=this.systems.indexOf(e);t>=0&&this.systems.splice(t,1)}compileTarget(){return this.present===this.directPresent?null:this.offscreenTarget()}offscreenTarget(){return this.warmTarget??=new p(1,1,{type:y})}upload(e){let t=this.renderer,n=t.getRenderTarget(),r=[];t.setRenderTarget(this.offscreenTarget());for(let n of e)n.traverse(e=>{r.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),t.render(n,this.camera);t.setRenderTarget(n);for(let[e,t,n]of r)e.visible=t,e.frustumCulled=n}async uploadSpread(e,t=15e5,n=()=>!0){let r=new Set,i=new Set,a=[];for(let t of e)t.traverse(e=>{let t=e;if(!t.geometry||!(t.isMesh||e.isPoints||e.isLine))return;let n=0,o=t.geometry;if(!r.has(o)){r.add(o);for(let e of Object.values(o.attributes))n+=e.array.byteLength;o.index&&(n+=o.index.array.byteLength)}let s=e.instanceMatrix;s&&(n+=s.array.byteLength);let c=0;for(let e of Array.isArray(t.material)?t.material:[t.material])i.has(e)||(i.add(e),c++);a.push({o:e,bytes:n,fresh:c})});let o=t,s=2,c=[],l=()=>{c.length&&this.upload(c),c=[],o=t,s=2};for(let{o:e,bytes:t,fresh:r}of a){if(c.length&&(t>o||r>s)&&(l(),await new Promise(e=>requestAnimationFrame(()=>e())),!n()))return;c.push(e),o-=t,s-=r}l()}async warmUp(e,t=this.present!==this.directPresent){let n=this.renderer,r=n.getRenderTarget(),i=t?this.offscreenTarget():null,a=new Set,o=[];for(let t of e)t.traverse(e=>{let t=e.material;for(let e of t===void 0?[]:Array.isArray(t)?t:[t])it(e,a)}),n.setRenderTarget(i),o.push(n.compileAsync(t,this.camera)),n.setRenderTarget(r);for(let e of a)e.isRenderTargetTexture||n.initTexture(e);await Promise.all(o)}setSize(e,t,n){let r=n??Math.min(window.devicePixelRatio||1,tt[this.quality].maxPixelRatio);this.size.width=e,this.size.height=t,this.renderer.setPixelRatio(r),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}context(e,t){let n=de(e,this.timeline);return{t:e,dt:t,poseT:n.poseT,fps:n.fps,frozen:n.frozen,timeline:this.timeline,params:this.params,calm:this.calm,quality:this.quality}}renderAt(e,t=0){let n=this.systems.filter(e=>e.reset);if(n.length>0){if(Number.isNaN(this.lastT)||e<this.simT-1e-9){for(let e of n)e.reset?.();this.simT=0}for(;this.simT+P<=e+1e-9;){this.simT+=P;let e=this.context(this.simT,P);for(let t of n)t.update(e)}}let r=this.context(e,t);for(let e of this.systems)e.reset||e.update(r);return this.present(r),this.lastT=e,r}readProbes(){let e={};for(let t of this.systems)if(t.probe)for(let[n,r]of Object.entries(t.probe()))e[`${t.name}.${n}`]=Array.isArray(r)?[...r]:r;return e}start(){let e=t=>{this.raf=requestAnimationFrame(e);let n=this.clock.tick(t);this.params.t!==null&&(this.clock.t=this.params.t),this.renderAt(this.clock.t,n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf)}dispose(){this.stop();for(let e of this.systems)e.dispose?.();this.warmTarget?.dispose(),this.renderer.dispose()}};function it(e,t){for(let n of Object.values(e))n instanceof te&&t.add(n);let n=e.uniforms;if(n)for(let{value:e}of Object.values(n))e instanceof te&&t.add(e)}function at(){return new s({uniforms:{uPaper:j(A.paper),uInk:j(A.ink),uShadowTint:j(A.nightHi),uShadowPos:{value:new f},uShadowRadius:{value:new f(.3,.3)},uShadowStrength:{value:0},uHolePos:{value:new f},uHoleRadius:{value:0},uHoleSeed:{value:1}},vertexShader:`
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
      ${N}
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
    `})}function ot(){let e=[],t=[];for(let n=0;n<24;n++)e.push(new d),t.push(new d);return new s({side:2,uniforms:{uPaper:j(A.paper),uInk:j(A.ink),uTint:j(A.nightHi),uKeyDir:M.uKeyDir,uResolution:M.uResolution,uPoseTime:M.uPoseTime,uShards:{value:null},uImpact:{value:new f},uCrumple:{value:0},uSeed:{value:1},uStep:{value:.52},uPrint:{value:null},uPrintRect:{value:new d(-1.8,-3.2,3.6,6.4)},uPrintOn:{value:0},uPrintFront:{value:0},uShadow:{value:e},uShadowCore:{value:t},uShadowHead:{value:new d},uShadowHeadCore:{value:new d},uShadowN:{value:0},uShadowOn:{value:0}},vertexShader:`
      uniform sampler2D uShards;
      uniform vec2 uImpact;
      uniform float uCrumple, uSeed;
      attribute vec2 aPivot;
      attribute float aCell, aE, aNb;
      varying vec2 vRest;
      varying vec3 vWorld;
      varying float vE, vTorn, vRim, vSelf;
      ${N}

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
      ${N}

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
    `})}var F={negative:1,outline:2,lines:3},st=.7,ct=[1,2],lt=6,I=.22,ut=[64,76],L=class{name=`post`;target;heroTarget;material;quad;orthoScene=new o;orthoCam=new r(-1,1,1,-1,0,1);stage;buf=new f;tmp=new a;tmp2=new a;tmp3=new a;clear=new _;impactPoint=[0,0,0];focus=null;hero=null;vignette=0;impact=0;speed=0;smear=0;needHero=!1;heroWarm=!1;dash=new se;storm=0;wave=-1;reveal=0;constructor(e){this.stage=e,this.target=new p(1,1,{type:y,samples:4}),this.heroTarget=new p(1,1,{type:y,samples:4}),this.material=new s({depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:this.target.texture},tHero:{value:this.heroTarget.texture},uHero:{value:0},uMode:{value:0},uSmear:{value:0},uVignette:{value:0},uCenter:{value:new f(.5,.5)},uHoleR:{value:.2},uResolution:M.uResolution,uPaper:j(A.paper),uInk:j(A.ink),uMosaic:j(A.mosaic),uNight:j(A.night),uSeed:{value:0},uSpeed:{value:0},uSpeedSeed:{value:0},uPulse:{value:1},uFocus:{value:new f(.5,.5)},uSmall:{value:0},uFlash:{value:0},uNightHi:j(A.nightHi),uWhite:j(A.mosaicWhite),uStormCol:j(A.storm),uGarnet:j(A.garnet),uStorm:{value:0},uRain:{value:0},uRainSeed:{value:0},uReveal:{value:0},uWave:{value:-1},uWaveC:{value:new f(.5,.5)},uWaveAxis:{value:new f(1,0)},uWaveR:{value:.1},uWaveW:{value:.01},uWaveRatio:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
      `,fragmentShader:`
        uniform sampler2D tScene, tHero;
        uniform float uMode, uSmear, uHero, uVignette, uSeed, uSpeed, uSpeedSeed, uPulse, uHoleR, uSmall, uFlash;
        uniform float uStorm, uRain, uRainSeed, uReveal, uWave, uWaveR, uWaveW, uWaveRatio;
        uniform vec2 uCenter, uResolution, uFocus, uWaveC, uWaveAxis;
        uniform vec3 uPaper, uInk, uMosaic, uNight, uNightHi, uWhite, uStormCol, uGarnet;
        varying vec2 vUv;
        ${N}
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
        // Черты героя на контурном кадре: только гранатовое (глаз, грива, губа), без чешуи и осколков
        // перед ним. Мера «гранатовости»: красный над зелёным и синим, в слое героя.
        float heroLuma(vec2 uv) {
          vec4 h = texture2D(tHero, uv);
          vec3 c = h.rgb / max(h.a, 1e-3);
          return step(0.12, c.r - max(c.g, c.b)) * step(0.5, h.a);
        }
        float heroInner(vec2 o) {
          float gx = heroLuma(vUv + vec2(o.x, 0.0)) - heroLuma(vUv - vec2(o.x, 0.0));
          float gy = heroLuma(vUv + vec2(0.0, o.y)) - heroLuma(vUv - vec2(0.0, o.y));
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

        // Дождь: косые рисованные штрихи, раскладка меняется 12 раз в секунду (uRainSeed).
        // Столбцы по косой, в столбце редкие штрихи разной длины и толщины, кончики не тают.
        // Возвращает покрытие и случайное число штриха (для цвета).
        vec2 rain(vec2 uv, float density) {
          vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
          // наклон ~17° от вертикали
          p = vec2(p.x * 0.956 + p.y * 0.292, -p.x * 0.292 + p.y * 0.956);
          float colW = 0.022;
          float gx = p.x / colW;
          float col = floor(gx);
          float h0 = hash12(vec2(col, uRainSeed));
          float cellH = 0.16 + 0.08 * h0;
          float y = p.y / cellH + h0 * 13.0;
          float cell = floor(y);
          float f = fract(y);
          float h1 = hash12(vec2(col * 1.7 + 3.0, cell + uRainSeed * 5.3));
          float h2 = hash12(vec2(cell, col + uRainSeed * 2.1));
          float on = step(1.0 - density, h1);
          float len = 0.18 + 0.45 * h2;
          float y0 = fract(h1 * 7.13) * (1.0 - len);
          float along = (f - y0) / len;
          float inside = step(0.0, along) * step(along, 1.0);
          float pxw = colW * uResolution.y;               // ширина столбца в пикселях
          float s = max(uResolution.y / 1920.0, 0.35);
          // толщина 1.2–3 px (на 1920), к концам тоньше, но не тоньше пикселя
          float w = max(0.75, (1.2 + 1.8 * h2 * h2) * s * (0.55 + 0.45 * sin(3.1415927 * clamp(along, 0.0, 1.0))));
          float dx = abs((fract(gx) - 0.5 - (h2 - 0.5) * 0.6) * pxw);
          float cov = on * inside * (1.0 - smoothstep(w - 0.5, w + 0.5, dx));
          return vec2(cov, fract(h1 * 31.7));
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
            // трещины тонкие и только у самой пробоины, контур дракона толстый: главный — дракон.
            // Маленький герой в кадре (uSmall → 1): обводка толще, трещин меньше и дальше от него,
            // черт внутри силуэта меньше; вокруг силуэта полоса туши отделяет его от трещин.
            float near = 1.0 - step(uHoleR * mix(0.55, 0.3, uSmall) * (0.7 + 0.6 * vnoise(vec2(ha * 3.3 + uSeed, length(dh) * 9.0))), length(dh));
            float edge = sceneEdge(px);
            float cracks = smoothstep(0.06 + 0.06 * uSmall, 0.14 + 0.08 * uSmall, edge) * near;
            cracks *= 1.0 - heroNear(px * max(4.0, mix(16.0, 30.0, uSmall) * s));
            float inner = step(0.5, heroInner(px * max(1.0, 1.5 * s))) * M;
            float he = heroEdge(px * max(2.0, mix(9.0, 15.0, uSmall) * s));
            c = mix(uInk, uMosaic, max(max(cracks, inner), he));
          } else if (uSmear > 0.5 && uHero > 0.5) {
            // Смаз: одна форма дракона на ночи, без листа и мусора вокруг.
            vec4 h = texture2D(tHero, vUv);
            c = mix(uNight, h.rgb / max(h.a, 1e-3), M);
          }

          // Гроза: кадр уходит в почти чёрный. Остаются только яркие и цветные точки: бирюзовый
          // рим и гранатовый глаз дракона, белое ядро молнии, огни. Взгляду есть за что зацепиться.
          if (uStorm > 0.001 && uMode < 0.5) {
            float mc = max(c.r, max(c.g, c.b));
            float keep = smoothstep(0.25, 0.45, mc);
            c = mix(c, uStormCol, uStorm * 0.94 * (1.0 - keep));
          }

          // Молния в грозе выхватывает силуэт: туча и всё за героем освещены, герой тушью с
          // бирюзовой кромкой. Это не негатив: светлое остаётся светлым, тёмное тёмным.
          // Один кадр полной силы и один половины, не чаще раза в секунду (как вспышка).
          if (uReveal > 0.001 && uMode < 0.5) {
            vec3 raw = texture2D(tScene, vUv).rgb;
            vec3 lit = raw * 2.4 + uNightHi * 1.0 + uWhite * 0.03;
            float he = heroEdge(px * max(1.5, 5.0 * s));
            vec3 sil = mix(uStormCol, uMosaic, he);
            // гранатовый глаз и грива остаются: силуэт всё ещё наш дракон
            sil = mix(sil, uGarnet, heroLuma(vUv) * (1.0 - he));
            c = mix(c, mix(lit, sil, M), uReveal);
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

          // Ударная волна рывка: рваное кольцо от головы, бумага в контуре туши, снаружи бирюзовая
          // кромка. Кольцо поперёк хода (эллипс, узкий по ходу), позади головы: дракон прошёл сквозь.
          // Кадр 0 маленькое толстое и почти целое, к кадру 3 большое, тонкое, одни обрывки.
          if (uWave > -0.5 && uMode < 0.5) {
            vec2 q = (vUv - uWaveC) * asp;
            vec2 l = vec2(dot(q, uWaveAxis), dot(q, vec2(-uWaveAxis.y, uWaveAxis.x)));
            l.x /= uWaveRatio;
            float r = length(l);
            float a = atan(l.y, l.x);
            float R = uWaveR * (1.0 + 0.08 * (vnoise(vec2(a * 3.0 + 1.3, uWave * 0.7 + uSeed)) - 0.5));
            float W = uWaveW * (0.6 + 0.8 * vnoise(vec2(a * 4.0, 7.0 + uWave)));
            float d = abs(r - R) - W;
            float pxu = 1.0 / uResolution.y;
            float inkW = max(1.5, 4.0 * s) * pxu;
            float tear = step(0.04 + 0.13 * uWave, vnoise(vec2(a * 5.0 + 2.0 * uWave, 3.1)));
            // снаружи за тушью бирюзовая кромка
            float outer = step(R, r);
            float mosW = max(1.5, 3.0 * s) * pxu * outer;
            float band = step(d, inkW + mosW) * tear;
            vec3 wc = d < 0.0 ? uPaper : (d < inkW ? uInk : uMosaic);
            // короткие штрихи наружу на кадрах 0–1: взрыв воздуха
            vec2 st = strokes(l, uSeed + 41.0 + uWave, 0.62, R + W * 1.5, 48.0);
            float burst = st.x * step(uWave, 1.5) * step(r, R * 1.7 + W);
            float m = max(band, burst) * (1.0 - M);
            c = mix(c, mix(wc, uPaper, burst * (1.0 - band)), m);
          }

          // Дождь в грозе: на почти чёрном ночным синим, бирюзой и изредка белым; на светлом тушью.
          if (uRain > 0.001 && uMode < 0.5) {
            vec2 rn = rain(vUv, uRain);
            vec3 rc = rn.y > 0.86 ? uWhite : (rn.y > 0.6 ? uMosaic : uNightHi * 1.6);
            rc = luma(c) > 0.3 ? uInk : rc;
            c = mix(c, rc, rn.x);
          }

          // Молния подсвечивает кадр: синий свет прибавляется ко всему (окна не гаснут, ночь
          // светлеет, цвет не серый). Кадр 1 полная сила, кадр 2 половина: одна вспышка, без
          // мигания туда-обратно. В спокойном режиме uFlash всегда 0.
          if (uFlash > 0.001 && uMode < 0.5) {
            c += (uNightHi * 1.1 + uWhite * 0.05) * uFlash;
          }

          // Затемнение краёв к туши (замах), не к прозрачности.
          vec2 v = (vUv - 0.5) * asp;
          float vig = smoothstep(0.25, 0.75, length(v) + 0.08 * vnoise(vUv * 6.0));
          // на ударных кадрах только два цвета: без затемнения
          c = mix(c, uInk, vig * uVignette * step(uMode, 0.5));

          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }
      `});let t=new h;t.setAttribute(`position`,new b(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new D(t,this.material),this.quad.frustumCulled=!1,this.orthoScene.add(this.quad)}heroRoot(){return this.hero??this.focus?.root??null}toScreen(e,t){return e.project(this.stage.camera),e.z>=1?!1:(t.set(Math.min(1.15,Math.max(-.15,e.x*.5+.5)),Math.min(1.15,Math.max(-.15,e.y*.5+.5))),!0)}update(e){let t=this.stage.renderer;t.getDrawingBufferSize(this.buf),(this.target.width!==this.buf.x||this.target.height!==this.buf.y)&&(this.target.setSize(this.buf.x,this.buf.y),this.heroTarget.setSize(this.buf.x,this.buf.y),t.initRenderTarget(this.target),t.initRenderTarget(this.heroTarget)),M.uResolution.value.copy(this.buf),M.uTime.value=e.t,M.uPoseTime.value=e.poseT;let n=this.material.uniforms,r=this.stage.camera;r.updateMatrixWorld();let i=e.calm?void 0:e.timeline.active(`fx.impact`,e.t)[0];i&&i.cue.p.mode===`negative`&&i.local>=.124999&&(i=void 0),this.impact=i?F[i.cue.p.mode]:0,n.uMode.value=this.impact,n.uSeed.value=i?Math.floor(i.cue.at*24):0,this.smear=+(e.timeline.active(`dragon.smear`,e.t).length>0),n.uSmear.value=this.smear;let a=this.heroRoot();this.needHero=!!a&&(this.impact>0||this.smear>0),n.uHero.value=+!!this.needHero,!this.needHero&&!this.heroWarm&&a&&e.t>=.25&&e.t<3&&(this.needHero=!0,this.heroWarm=!0);let o=0;for(let t of e.timeline.started(`fx.vignette`,e.t)){let e=t.cue.dur>0?ae[t.cue.p.ease](t.progress):1;o=ie(o,t.cue.p.amount,e)}this.vignette=o,n.uVignette.value=o;let s=n.uCenter.value;this.tmp.set(...this.impactPoint);let c=Math.max(.05,this.tmp.distanceTo(r.position));this.toScreen(this.tmp,s)||s.set(.5,.5),n.uHoleR.value=st/(2*c*Math.tan(r.fov/2*Math.PI/180));let l=0;for(let t of e.timeline.started(`fx.speedlines`,e.t)){let e=t.cue.dur>0?ae[t.cue.p.ease](t.progress):1;l=ie(l,t.cue.p.amount,e)}let u=this.dash.update(e,this.focus?.dashing?.()??null),d=e.t>=ut[0]&&e.t<ut[1];l=Math.max(l,u.lines*(d?.45:1)),this.speed=l,n.uSpeed.value=l;let f=Math.floor(e.poseT*24+1e-6);n.uSpeedSeed.value=e.calm?7:f%997+7,n.uPulse.value=e.calm?1:[1,.82,1.12,.9,1.2,.86][Math.floor(e.poseT*12+1e-6)%6];let p=n.uFocus.value;if(this.impact>0?p.copy(s):p.set(.5,.5),(l>.001||this.impact>0)&&this.focus&&this.focus(this.tmp)){let e=this.focus.spine?.()??null,t=this.toScreen(this.tmp3.copy(this.tmp),p);if(this.impact===0&&t&&e&&this.ahead(this.tmp3.copy(this.tmp),e,this.tmp2)){let e=p.x,t=p.y;if(this.toScreen(this.tmp2,p)){let n=this.buf.x/Math.max(1,this.buf.y),r=(p.x-e)*n,i=p.y-t,a=Math.hypot(r,i);a>I&&(r*=I/a,i*=I/a),p.set(Math.min(.92,Math.max(.08,e+r/n)),Math.min(.92,Math.max(.08,t+i)))}else p.set(e,t)}}n.uSmall.value=this.impact===F.outline?this.smallness():0;let m=oe(e);this.storm=m,n.uStorm.value=m,n.uRain.value=.16*Math.min(1,Math.max(0,(m-.3)/.5)),n.uRainSeed.value=Math.floor(e.t*12+1e-6)%251+3;let h=e.calm?0:this.flash(e),g=Math.min(1,m*2);this.reveal=a?h*g:0,n.uReveal.value=this.reveal,n.uFlash.value=h-this.reveal,this.wave=e.calm||d||this.impact>0||this.smear>0?-1:u.wave,this.wave>=0&&!this.placeWave(this.wave)&&(this.wave=-1),n.uWave.value=this.wave,a&&(this.wave>=0||this.reveal>0)&&(this.needHero=!0,n.uHero.value=1)}placeWave(e){let t=this.focus?.spine?.()??null;if(!this.focus||!t||t.length<21||!this.focus(this.tmp))return!1;let n=this.material.uniforms,r=this.stage.camera,i=this.buf.x/Math.max(1,this.buf.y),a=this.tmp,o=this.tmp2.set(t[18],t[19],t[20]),s=a.distanceTo(o),c=1/(2*Math.max(.3,a.distanceTo(r.position))*Math.tan(r.fov/2*Math.PI/180)),l=this.tmp3.copy(a).project(r);if(l.z>=1)return!1;let u=(l.x*.5+.5)*i,d=l.y*.5+.5,f=o.project(r),p=u-(f.x*.5+.5)*i,m=d-(f.y*.5+.5),h=Math.hypot(p,m);h<1e-5?(p=0,m=1):(p/=h,m/=h);let g=Math.min(1,h/Math.max(1e-5,s*c)),_=Math.min(.2,Math.max(.08,s*c*1.9)),v=_*[.85,1.15,1.5,1.9][e],y=Math.max(3/Math.max(1,this.buf.y),_*[.2,.13,.08,.045][e]),b=v*.55*g;return n.uWaveC.value.set((u-p*b)/i,d-m*b),n.uWaveAxis.value.set(p,m),n.uWaveR.value=v,n.uWaveW.value=y,n.uWaveRatio.value=1-.6*g,e<4}ahead(e,t,n){if(t.length<21)return!1;let r=0;for(let e=0;e<lt;e++)r+=Math.hypot(t[e*3]-t[e*3+3],t[e*3+1]-t[e*3+4],t[e*3+2]-t[e*3+5]);n.set(t[0]-t[18],t[1]-t[19],t[2]-t[20]);let i=n.length();return i<1e-5||r<1e-5?!1:(n.multiplyScalar(1.5*r/i).add(e),!0)}smallness(){let e=this.focus?.spine?.()??null;if(!e)return 0;let t=1/0,n=1/0,r=-1/0,i=-1/0,a=this.stage.camera;for(let o=0;o<e.length;o+=3)this.tmp2.set(e[o],e[o+1],e[o+2]).project(a),this.tmp2.z>=1||(t=Math.min(t,this.tmp2.x),r=Math.max(r,this.tmp2.x),n=Math.min(n,this.tmp2.y),i=Math.max(i,this.tmp2.y));if(!Number.isFinite(t))return 0;let o=this.buf.x/Math.max(1,this.buf.y),s=(.6-Math.hypot((r-t)/2*o,(i-n)/2))/.38;return Math.min(1,Math.max(0,s))}flash(e){let t=-1/0,n=0;for(let r of e.timeline.started(`fx.lightning`,e.t)){if(r.cue.p.power<.5||r.cue.at-t<.999999)continue;t=r.cue.at;let i=Math.floor((e.t-r.cue.at)*24+1e-6);n=ct.includes(i)?Math.min(1,r.cue.p.power)*(i===ct[0]?1:.5):0}return n}renderHero(){let e=this.heroRoot();if(!e)return;e.traverse(e=>e.layers.enable(7));let{renderer:t,scene:n,camera:r}=this.stage,i=r.layers.mask,a=n.background,o=n.fog,s=t.getClearAlpha();t.getClearColor(this.clear),r.layers.set(7),n.background=null,n.fog=null,t.setClearColor(0,0),t.setRenderTarget(this.heroTarget),t.clear(),t.render(n,r),r.layers.mask=i,n.background=a,n.fog=o,t.setClearColor(this.clear,s)}render=()=>{let e=this.stage.renderer;this.needHero&&this.renderHero(),e.setRenderTarget(this.target),e.render(this.stage.scene,this.stage.camera),e.setRenderTarget(null),e.render(this.orthoScene,this.orthoCam)};probe=()=>({impact:this.impact,vignette:this.vignette,speedlines:this.speed,smear:this.smear,flash:this.material.uniforms.uFlash.value,storm:this.storm,reveal:this.reveal,wave:this.wave});dispose(){this.target.dispose(),this.heroTarget.dispose(),this.material.dispose()}};function dt(e,t){let n=Math.min(1.35,Math.max(.55,1.45-e/8));return .036*(.45+t)*n}var en=.04,R=.06,tn=1.15,nn=2.2,z=class{half=[];drops=[];arc=[];speed=0;scan=1;lastSplashArc=-1e9;seed;constructor(e){this.seed=e}push(e){for(let t=this.half.length;t<e.length;t++){let n=e[t];if(t===0)this.arc.push(0),this.speed=0;else{let r=e[t-1],i=Math.hypot(n.x-r.x,n.y-r.y);this.arc.push(this.arc[t-1]+i);let a=Math.max(.001,n.t-r.t),o=1-Math.exp(-a/en);this.speed+=(i/a-this.speed)*o}this.half.push(dt(this.speed,n.pressure))}this.scanSplashes(e)}scanSplashes(e){let t=e.length,n=this.arc[t-1]??0;for(;this.scan<t-1&&this.arc[this.scan]+R<=n;){let n=this.scan++,r=this.arc[n];if(r<R)continue;let i=n;for(;i>0&&r-this.arc[i]<R;)i--;let a=n;for(;a<t-1&&this.arc[a]-r<R;)a++;let o=e[n],s=e[i],c=e[a],l=o.x-s.x,u=o.y-s.y,d=c.x-o.x,f=c.y-o.y,p=Math.hypot(l,u),m=Math.hypot(d,f);if(p<1e-5||m<1e-5)continue;let h=(l*d+u*f)/(p*m),g=Math.acos(Math.max(-1,Math.min(1,h))),_=Math.max(.001,c.t-s.t),v=(p+m)/_;if(g<tn||v<nn||r-this.lastSplashArc<.3)continue;this.lastSplashArc=r;let y=ce(this.seed*977+n*131+7),b=l/p,x=u/p,S=3+Math.floor(y()*3),C=this.half[n];for(let e=0;e<S;e++){let e=C*1.6+.03+y()*(.06+v*.012),t=(y()-.5)*.9,n=b*Math.cos(t)-x*Math.sin(t),r=b*Math.sin(t)+x*Math.cos(t);this.drops.push({x:o.x+n*e,y:o.y+r*e,r:C*(.25+y()*.55)})}}}};function rn(e=A.ink){return new s({uniforms:{uColor:j(e),uPoseTime:M.uPoseTime},vertexShader:`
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
    `})}var B=.0015,an=class{group=new w;ribbon;drops;caps;pos;geo;cap;tracker;built=0;dropsBuilt=0;seed;m=new n;constructor(e,t=4096){this.seed=e,this.cap=t,this.tracker=new z(e),this.pos=new Float32Array(t*2*3);let n=new Uint32Array((t-1)*6);for(let e=0;e<t-1;e++){let t=e*2;n.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}this.geo=new h,this.geo.setAttribute(`position`,new b(this.pos,3).setUsage(E)),this.geo.setIndex(new b(n,1)),this.geo.setDrawRange(0,0);let r=rn();this.ribbon=new D(this.geo,r),this.ribbon.frustumCulled=!1;let i=new T(1,18);i.rotateX(-Math.PI/2),this.drops=new k(i,r,256),this.drops.count=0,this.drops.frustumCulled=!1,this.caps=new k(i,r,2),this.caps.count=0,this.caps.frustumCulled=!1,this.group.add(this.ribbon,this.caps,this.drops)}clear(){this.tracker=new z(this.seed),this.built=0,this.dropsBuilt=0,this.geo.setDrawRange(0,0),this.drops.count=0,this.caps.count=0,this.ribbon.visible=!0,this.caps.visible=!0}update(e){let t=Math.min(e.length,this.cap);if(t===0)return;this.tracker.push(e.length>this.cap?e.slice(0,this.cap):e);let n=Math.max(0,this.built-1);for(let r=n;r<t;r++)this.writeVertex(e,r,t);this.built=t,this.geo.getAttribute(`position`).needsUpdate=!0,this.geo.setDrawRange(0,Math.max(0,t-1)*6);let r=this.tracker.half,i=e[0],a=e[t-1],o=t<8;this.setCircle(this.caps,0,i,Math.max(r[0],o?.07:0)),this.setCircle(this.caps,1,a,Math.max(r[t-1],o?.07:0)),this.caps.count=2,this.caps.instanceMatrix.needsUpdate=!0;let s=this.tracker.drops;for(let e=this.dropsBuilt;e<Math.min(s.length,256);e++)this.setCircle(this.drops,e,s[e],s[e].r);s.length!==this.dropsBuilt&&(this.dropsBuilt=Math.min(s.length,256),this.drops.count=this.dropsBuilt,this.drops.instanceMatrix.needsUpdate=!0)}setCircle(e,t,n,r){this.m.makeScale(r,1,r).setPosition(n.x,B,-n.y),e.setMatrixAt(t,this.m)}writeVertex(e,t,n){let r=e[Math.max(0,t-1)],i=e[Math.min(n-1,t+1)],a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=this.tracker.half[t],l=e[t],u=t*6;this.pos[u]=l.x-o*c,this.pos[u+1]=B,this.pos[u+2]=-(l.y+a*c),this.pos[u+3]=l.x+o*c,this.pos[u+4]=B,this.pos[u+5]=-(l.y-a*c)}handOver(){this.ribbon.visible=!1,this.caps.visible=!1}dispose(){this.geo.dispose(),this.ribbon.material.dispose()}},on=class{points=[];active=!1;onStart=null;onEnd=null;el;camera;ray=new c;ndc=new f;hit=new a;plane=new S(new a(0,1,0),0);t0=0;pointerId=-1;constructor(e,t){this.el=e,this.camera=t,e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.move),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.up)}add(e){let t=this.el.getBoundingClientRect();if(this.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))return;let n=this.hit.x,r=-this.hit.z,i=this.points[this.points.length-1];if(i&&Math.hypot(n-i.x,r-i.y)<.002)return;let a=e.pointerType===`mouse`||!(e.pressure>0)?.5:Math.min(1,e.pressure);this.points.push({x:n,y:r,t:Math.max(0,(e.timeStamp-this.t0)/1e3),pressure:a})}down=e=>{this.active||(!this.onStart||this.onStart())&&(this.active=!0,this.pointerId=e.pointerId,this.el.setPointerCapture(e.pointerId),this.points.length=0,this.t0=e.timeStamp,this.add(e))};move=e=>{if(!this.active||e.pointerId!==this.pointerId)return;let t=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[];if(t.length===0)this.add(e);else for(let e of t)this.add(e)};up=e=>{this.active&&e.pointerId===this.pointerId&&(this.add(e),this.active=!1,this.points.length>0&&this.onEnd?.(this.points.slice()))};dispose(){this.el.removeEventListener(`pointerdown`,this.down),this.el.removeEventListener(`pointermove`,this.move),this.el.removeEventListener(`pointerup`,this.up),this.el.removeEventListener(`pointercancel`,this.up)}},V={draw:{prompt:`Проведи линию`},title:{studio:`Двенадцать`},sound:{mute:`Выключить звук`,unmute:`Включить звук`},control:{moveTouch:`Веди пальцем`,moveMouse:`Веди мышью`,dash:`Держи: рывок`,keys:`Стрелки ведут дракона, пробел даёт рывок`,redraw:`Нарисовать другого`},labels:{marshrutka:{title:`Последняя маршрутка`,kind:`сериал`},aryk:{title:`Арык`,kind:`короткий метр`},granat:{title:`Гранат`,kind:`рекламный ролик`},ads:{title:`Реклама`},clips:{title:`Клипы`},characters:{title:`Персонажи для брендов`}}};V.draw.prompt+V.title.studio,[V.control.moveTouch,V.control.moveMouse,V.control.dash,...Object.values(V.labels).flatMap(e=>[e.title,e.kind??``])].join(` `);var sn=`data:font/woff2;base64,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`,cn=`modulepreload`,ln=function(e,t){return new URL(e,t).href},un={},H={},dn=function(e){return e.pathname.endsWith(`.css`)},er=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},U=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ln(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=dn(i);return er(un,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?H[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:cn,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete H[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(H[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},W=`TwelveDisplay`,tr=`TwelveLabels`,G=120,K=2048,nr=null;function rr(){return nr??=(async()=>{let e=new FontFace(W,`url(${sn})`,{weight:`900`,style:`normal`});await e.load(),document.fonts.add(e)})()}var ir=null;function ar(){return ir??=(async()=>{let{default:e}=await U(async()=>{let{default:e}=await import(`./labels-95_2Kf0d.js`);return{default:e}},[],import.meta.url),t=new FontFace(tr,`url(${e})`,{weight:`900`,style:`normal`});await t.load(),document.fonts.add(t)})()}var q=(e,t=W)=>`900 ${e}px ${t}`;function or(e,n=G,r=W){let i=Math.round(16*n/G),a=i+2,o=[...new Set([...e].filter(e=>e.trim()!==``))],s=document.createElement(`canvas`),c=s.getContext(`2d`,{willReadFrequently:!0});c.font=q(n,r);let l=c.measureText(`Н`).actualBoundingBoxAscent,d=[],f=0,p=0,m=0;for(let e of o){let t=c.measureText(e),n=Math.ceil(t.actualBoundingBoxLeft),r=Math.ceil(t.actualBoundingBoxRight),i=Math.ceil(t.actualBoundingBoxAscent),o=Math.ceil(t.actualBoundingBoxDescent),s=n+r+a*2,l=i+o+a*2;f+s>K&&(f=0,p+=m,m=0),d.push({ch:e,x:f,y:p,w:s,h:l,left:n,asc:i,desc:o}),f+=s,m=Math.max(m,l)}let h=Math.max(1,p+m);s.width=K,s.height=h,c.font=q(n,r),c.fillStyle=`#fff`,c.textBaseline=`alphabetic`;for(let e of d)c.fillText(e.ch,e.x+a+e.left,e.y+a+e.asc);let _=c.getImageData(0,0,K,h).data,v=new Uint8Array(K*h),y=new Map;for(let e of d){let t=new Uint8Array(e.w*e.h);for(let n=0;n<e.h;n++)for(let r=0;r<e.w;r++)t[n*e.w+r]=+(_[((e.y+n)*K+e.x+r)*4+3]>127);let n=cr(t,e.w,e.h),r=new Float32Array(e.w*e.h);for(let t=0;t<e.h;t++){let a=h-1-(e.y+t);for(let o=0;o<e.w;o++){let s=n[t*e.w+o];r[(e.h-1-t)*e.w+o]=s,v[a*K+e.x+o]=Math.round(Math.max(0,Math.min(1,.5+s/(2*i)))*255)}}y.set(e.ch,{ch:e.ch,uv:[e.x/K,(h-e.y-e.h)/h,(e.x+e.w)/K,(h-e.y)/h],w:e.w,h:e.h,x0:-e.left-a,y0:-e.desc-a,dist:r})}let b=new C(v,K,h,u,t),x=n>G;return b.minFilter=x?O:g,b.magFilter=g,b.generateMipmaps=x,b.needsUpdate=!0,{texture:b,glyphs:y,fontPx:n,capPx:l,spread:i,family:r}}function sr(e,t){let n=document.createElement(`canvas`).getContext(`2d`);n.font=q(e.fontPx,e.family);let r=[];for(let i=0;i<t.length;i++){let a=t[i],o=e.glyphs.get(a);if(!o)continue;let s=n.measureText(t.slice(0,i)).width;r.push({ch:a,glyph:o,pen:s,cx:s+o.x0+o.w/2})}return{placed:r,width:n.measureText(t).width}}function cr(e,t,n){let r=lr(e,t,n,1),i=lr(e,t,n,0),a=new Float32Array(t*n);for(let o=0;o<t*n;o++)a[o]=e[o]?Math.sqrt(i[o])-.5:.5-Math.sqrt(r[o]);return a}function lr(e,t,n,r){let i=1e20,a=Math.max(t,n),o=new Float64Array(t*n);for(let a=0;a<t*n;a++)o[a]=e[a]===r?0:i;let s=new Float64Array(a),c=new Float64Array(a),l=new Int32Array(a),u=new Float64Array(a+1),d=e=>{let t=0;l[0]=0,u[0]=-1e20,u[1]=i;for(let n=1;n<e;n++){let e=(s[n]+n*n-(s[l[t]]+l[t]*l[t]))/(2*n-2*l[t]);for(;e<=u[t];)t--,e=(s[n]+n*n-(s[l[t]]+l[t]*l[t]))/(2*n-2*l[t]);t++,l[t]=n,u[t]=e,u[t+1]=i}t=0;for(let n=0;n<e;n++){for(;u[t+1]<n;)t++;c[n]=(n-l[t])*(n-l[t])+s[l[t]]}};for(let e=0;e<t;e++){for(let r=0;r<n;r++)s[r]=o[r*t+e];d(n);for(let r=0;r<n;r++)o[r*t+e]=c[r]}for(let e=0;e<n;e++){for(let n=0;n<t;n++)s[n]=o[e*t+n];d(t);for(let n=0;n<t;n++)o[e*t+n]=c[n]}return o}var ur=[[1,.55],[1.625,.35],[2.25,1],[3,.4],[3.75,.6],[4.75,1],[5.5,.4]],dr=.7,ei=.0025,ti=8e-4,ni=-1.85,J=-3*Math.PI/180,Y=Math.PI/180,ri=7.9,ii=45,ai=class t{group=new w;gone=!1;letters=[];ink;shadow;material;shadowMaterial;sr;blockW;capPx;m=new n;q=new x;qt=new x;v=new a;s=new a;e=new v;p={x:0,y:0,h:0,rot:0,tumble:0,sx:1,sy:1,on:!1};static async create(e){return await rr(),new t(or(V.draw.prompt.toUpperCase()),e)}constructor(t,n){let r=ce(n*7919+101),i=V.draw.prompt.toUpperCase().split(` `).map(e=>sr(t,e));this.capPx=t.capPx,this.blockW=Math.max(...i.map(e=>e.width));let a=t.capPx*1.48,o=0;i.forEach((e,n)=>{let s=(i.length-1)*a*.5-n*a-t.capPx*.5;for(let t of e.placed){let i=t.glyph,a=o++;this.letters.push({i:a,px:t.cx-e.width/2,py:s+i.y0+i.h/2,wPx:i.w,hPx:i.h,line:n,start:Math.round(a*.67),sgn:r()<.5?-1:1,jitRot:(r()-.5)*6*Y,jitY:(r()-.5)*.06,gustK:.6+r()*.8,spin:(r()<.5?-1:1)*(380+r()*520)*Y,kick:.8+r()*.45})}});let s=this.letters.length,c=new e(1,1);c.rotateX(-Math.PI/2);let l=new Float32Array(s*4),u=new Float32Array(s*3),d=[...i.flatMap(e=>e.placed)];this.letters.forEach((e,t)=>{let n=d[t].glyph;l.set(n.uv,t*4),u.set([e.wPx,e.hPx,r()*10],t*3)}),c.setAttribute(`aRect`,new m(l,4)),c.setAttribute(`aCell`,new m(u,3)),this.material=oi(t.texture,!1),this.shadowMaterial=oi(t.texture,!0),this.ink=new k(c,this.material,s),this.shadow=new k(c,this.shadowMaterial,s);for(let e of[this.ink,this.shadow])e.frustumCulled=!1,e.instanceMatrix.setUsage(E);this.group.add(this.shadow,this.ink),this.sr=document.createElement(`p`),this.sr.textContent=V.draw.prompt,this.sr.setAttribute(`aria-live`,`polite`),this.sr.style.cssText=`position:fixed;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;`,document.body.appendChild(this.sr)}pose(e,t,n){let r=2*ri*Math.tan(ii/2*Y)*n,i=Math.min(3.1,.84*r)/this.blockW,a=this.capPx*i,o=Math.floor(e*24+1e-6);this.material.uniforms.uBoil.value=Math.floor(e*12+1e-6),this.shadowMaterial.uniforms.uBoil.value=this.material.uniforms.uBoil.value;let s=Math.cos(J),c=Math.sin(J),l=0,u=[1/0,-1/0];for(let e of this.letters)u=[Math.min(u[0],e.px),Math.max(u[1],e.px)];for(let e of this.letters){let n=this.p,d=e.px*i,f=e.py*i+e.jitY*a;n.x=d*s-f*c,n.y=ni+d*c+f*s,n.h=0,n.rot=J+e.jitRot,n.tumble=0,n.sx=1,n.sy=1,n.on=!0,this.intro(e,o,a,n),this.jolt(e,o,a,n);let p=(e.px-u[0])/Math.max(1e-6,u[1]-u[0]);this.gusts(e,o,p,a,n),t&&this.scatter(e,o,t,a,r,n),this.write(e,n,i),n.on&&l++}this.gone=l===0,this.ink.instanceMatrix.needsUpdate=!0,this.shadow.instanceMatrix.needsUpdate=!0,this.sr.style.display=this.gone?`none`:``}intro(e,t,n,r){let i=t-e.start;if(i<0){r.on=!1;return}let a=Math.sign(e.px||e.sgn)*.3,o=.8;i===0?(r.h=1.3,r.x+=a*n*.7-r.x*.18,r.y+=o*n*.7,r.rot+=22*Y*e.sgn,r.sx=.82,r.sy=1.5):i===1?(r.h=.35,r.x+=a*n*.2,r.y+=o*n*.2,r.rot+=8*Y*e.sgn,r.sx=.92,r.sy=1.18):i===2?(r.sx=1.24,r.sy=.8,r.rot-=3*Y*e.sgn):i===3?(r.sx=.93,r.sy=1.08,r.rot+=1.5*Y*e.sgn):i===4&&(r.sx=1.02,r.sy=.98)}jolt(e,t,n,r){let i=this.letters[e.i+1];if(!i||i.line!==e.line)return;let a=t-(i.start+2);if(a<0||a>3||t-e.start<2)return;let o=[-.09,-.04,.015,0][a];r.x+=o*n,r.rot+=[5,2,-1,0][a]*Y*e.sgn}gusts(e,t,n,r,i){for(let[a,o]of ur){let s=t-Math.round(a*24)-Math.round(n*5);if(s<0)continue;let c=e.gustK*o;s<=3?(i.h+=[.18,.32,.16,0][s]*c,i.x+=[.04,.09,.12,.13][s]*r*c,i.rot+=[6,11,8,4][s]*Y*c,s===3&&(i.sx*=1.14,i.sy*=.88)):(i.x+=.06*r*c,i.rot+=1.8*Y*c*(e.sgn>0?1:-.6))}if(t-e.start>=5){let n=Math.floor(t/2),a=Math.sin(e.i*12.9898+n*78.233)*43758.5453,o=Math.sin(e.i*39.3468+n*11.135)*24634.6345;i.rot+=(a-Math.floor(a)-.5)*2.4*Y,i.y+=(o-Math.floor(o)-.5)*.035*r}}scatter(e,t,n,r,i,a){let o=a.x-n.x,s=a.y-n.y,c=Math.hypot(o,s);n.wind?(o=1,s=(e.jitY*14+(e.line===0?.35:-.35))*e.kick):c<.001&&(o=e.sgn,s=.3);let l=Math.hypot(o,s);o/=l,s/=l;let u=n.wind?Math.floor((a.x+i/2)/22*24):Math.floor(c/14*24),d=t-Math.round(n.at*24)-u;if(d<0)return;if(d===0){a.sx*=1.2,a.sy*=.84,a.h+=.04,a.x+=o*r*.08,a.y+=s*r*.08;return}let f=d/24,p=(n.wind?5+6*(a.x+i/2)/i:9+5/(c+.4))*e.kick*f*(1+2.5*f);a.x+=o*p,a.y+=s*p,a.h+=(n.wind?2.2:1.7)*f+5*f*f,a.rot+=e.spin*f*(n.wind?.6:1),a.tumble=e.sgn*520*Y*f,(Math.abs(a.x)>i/2+r*2||Math.abs(a.y)>4.5||a.h>4.5)&&(a.on=!1)}write(e,t,n){let r=e.i;if(!t.on){this.m.makeScale(0,0,0),this.ink.setMatrixAt(r,this.m),this.shadow.setMatrixAt(r,this.m);return}let i=e.wPx*n*t.sx,a=e.hPx*n*t.sy;if(this.e.set(0,t.rot,0),this.q.setFromEuler(this.e),this.qt.setFromAxisAngle(this.v.set(1,0,0),t.tumble),this.q.multiply(this.qt),this.m.compose(this.v.set(t.x,ei+t.h,-t.y),this.q,this.s.set(i,1,a)),this.ink.setMatrixAt(r,this.m),t.h>.01&&t.h<=dr){let e=Math.abs(Math.cos(t.tumble));this.e.set(0,t.rot,0),this.q.setFromEuler(this.e),this.m.compose(this.v.set(t.x+t.h*.22,ti,-(t.y-t.h*.32)),this.q,this.s.set(i,1,a*e))}else this.m.makeScale(0,0,0);this.shadow.setMatrixAt(r,this.m)}dispose(){this.ink.geometry.dispose(),this.material.dispose(),this.shadowMaterial.dispose(),this.sr.remove()}};function oi(e,t){return new s({uniforms:{tAtlas:{value:e},uColor:t?{value:new _(A.paper).lerp(new _(A.nightHi),.35)}:j(A.ink),uPaper:j(A.paper),uShadow:{value:+!!t},uBoil:{value:0}},vertexShader:`
      attribute vec4 aRect;
      attribute vec3 aCell;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      void main() {
        vUv = mix(aRect.xy, aRect.zw, uv);
        vCell = uv * aCell.xy;
        vSeed = aCell.z;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tAtlas;
      uniform vec3 uColor, uPaper;
      uniform float uShadow, uBoil;
      varying vec2 vUv;
      varying vec2 vCell;
      varying float vSeed;
      ${N}
      void main() {
        float sd = texture2D(tAtlas, vUv).r;
        // рваный край кисти: крупная и мелкая дрожь, меняется с позой (12 к/с)
        float rough = (vnoise(vCell * 0.07 + vSeed + uBoil * 3.1) - 0.5) * 0.09
                    + (vnoise(vCell * 0.32 + vSeed * 2.0 + uBoil * 1.7) - 0.5) * 0.05;
        float e = 0.5 + rough * (1.0 - uShadow * 0.6);
        if (sd < e) discard;
        vec3 col = uColor;
        if (uShadow < 0.5) {
          // сухая кисть: у края полосы бумаги по ходу кисти (поперёк буквы), без полутонов
          float band = 1.0 - step(0.075, sd - e);
          float streak = vnoise(vec2(vCell.x * 0.045 + vSeed * 7.0, vCell.y * 0.55));
          col = mix(col, uPaper, band * step(0.74, streak));
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}var si=`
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
.tw-sound[data-tone='paper'] { --tw-fg: ${A.ink}; --tw-bg: ${A.paper}; }
.tw-sound[data-tone='night'] { --tw-fg: ${A.paper}; --tw-bg: ${A.night}; }
.tw-sound:focus { outline: none; }
.tw-sound:focus-visible { outline: 3px solid ${A.mosaic}; outline-offset: 3px; }
.tw-sound:active { transform: translateY(1px); }
.tw-sound svg { width: 24px; height: 24px; display: block; }
.tw-sound .tw-on, .tw-sound .tw-off { fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.tw-sound[data-muted='1'] .tw-on { display: none; }
.tw-sound[data-muted='0'] .tw-off { display: none; }
`,ci=`
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3.5 9.2h3.6L12 5v14l-4.9-4.2H3.5z" fill="currentColor"/>
  <path class="tw-on" d="M15.4 9.1a4 4 0 0 1 0 5.8M17.9 6.4a7.8 7.8 0 0 1 0 11.2"/>
  <path class="tw-off" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>
</svg>`;function li(e,t=document.body){if(!document.getElementById(`tw-sound-css`)){let e=document.createElement(`style`);e.id=`tw-sound-css`,e.textContent=si,document.head.appendChild(e)}let n=document.createElement(`button`);n.type=`button`,n.className=`tw-sound`,n.innerHTML=ci,n.dataset.tone=`paper`;let r=e=>{let t=e?V.sound.unmute:V.sound.mute;n.setAttribute(`aria-label`,t),n.title=t,n.dataset.muted=e?`1`:`0`};r(e.muted),e.onMuted(r),n.addEventListener(`click`,()=>{e.setMuted(!e.muted),e.unlock()}),t.appendChild(n);let i=`paper`,a=e=>{e!==i&&(i=e,n.dataset.tone=e)};return{name:`soundButton`,el:n,setTone:a,update:e=>a(e.timeline.last(`dragon.dive`,e.t)?`night`:`paper`),dispose:()=>n.remove()}}var X={pos:[0,7.9,1e-4],look:[0,0,0],up:[0,0,-1],fov:45},Z=`twelve.muted`,ui=40,di=60;function ea(){try{return localStorage.getItem(Z)===`1`}catch{return!1}}function ta(e){try{e?localStorage.setItem(Z,`1`):localStorage.removeItem(Z)}catch{}}function na(){return typeof location<`u`&&new URLSearchParams(location.search).get(`sound`)===`1`}var ra=class{name=`sound`;out=null;mutedState=ea();character=null;loading=null;gestured=!1;prevT=NaN;listeners=new Set;down=!1;lastX=0;lastY=0;lastStamp=-1;speed=0;pressure=.5;get muted(){return this.mutedState}load(){return na()?(this.loading??=U(async()=>{let{createAudio:e}=await import(`./audio-kRZcgbsG.js`);return{createAudio:e}},__vite__mapDeps([0,1,2,3]),import.meta.url).then(({createAudio:e})=>{let t=e();return t.setMuted(this.mutedState),t.setCharacter(this.character),this.out=t,this.gestured&&t.unlock().catch(()=>{}),t},e=>(console.warn(`Звук не загрузился`,e),null)),this.loading):Promise.resolve(null)}unlock(){this.gestured=!0,this.out?this.out.unlock().catch(()=>{}):this.load()}setMuted(e){if(e!==this.mutedState){this.mutedState=e,ta(e),this.out?.setMuted(e);for(let t of this.listeners)t(e)}}onMuted(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setCharacter(e){this.character=e,this.out?.setCharacter(e)}restart(){this.out?.reset(),this.prevT=NaN}listen(e,t){let n=e=>{this.unlock(),this.down=!0,this.lastX=e.clientX,this.lastY=e.clientY,this.lastStamp=e.timeStamp,this.speed=0,this.pressure=ia(e)},r=e=>{if(!this.down)return;let n=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[];for(let t of n.length?n:[e])this.track(t);t()&&this.out?.ink(this.speed,this.pressure)},i=()=>{this.unlock(),this.down=!1,this.speed=0,this.out?.ink(0,0)};return e.addEventListener(`pointerdown`,n,{passive:!0}),e.addEventListener(`pointermove`,r,{passive:!0}),e.addEventListener(`pointerup`,i,{passive:!0}),e.addEventListener(`pointercancel`,i,{passive:!0}),()=>{e.removeEventListener(`pointerdown`,n),e.removeEventListener(`pointermove`,r),e.removeEventListener(`pointerup`,i),e.removeEventListener(`pointercancel`,i)}}hand(e,t){this.out?.ink(e,t)}splat(){this.down&&this.out?.ink(this.speed,this.pressure,!0)}track(e){let t=e.timeStamp-this.lastStamp;if(t<=0)return;let n=Math.hypot(e.clientX-this.lastX,e.clientY-this.lastY),r=1-Math.exp(-t/ui);this.speed+=(n/t-this.speed)*r,this.lastX=e.clientX,this.lastY=e.clientY,this.lastStamp=e.timeStamp,this.pressure=ia(e)}update(e){let t=this.out;t&&(this.down&&this.speed>0&&performance.now()-this.lastStamp>di&&(this.speed=0,t.ink(0,this.pressure)),e.t<this.prevT-1e-6&&t.reset(),this.prevT=e.t,t.update(e))}dispose(){this.listeners.clear(),this.out?.reset(),this.out?.setMuted(!0)}};function ia(e){return e.pointerType===`mouse`||!(e.pressure>0)?.5:Math.min(1,e.pressure)}var aa=.25,oa=class{name=`vibrate`;count=0;prevT=NaN;fired=new WeakSet;buzz;constructor(e){let t=typeof navigator<`u`?navigator:null;this.buzz=e===void 0?t&&typeof t.vibrate==`function`?e=>t.vibrate(e):null:e}update(e){let t=this.prevT;if(this.prevT=e.t,!(!this.buzz||e.calm||e.params.harness||e.params.t!==null)&&(e.t<t-1e-6&&(this.fired=new WeakSet),!(Number.isNaN(t)||e.t<=t||e.t-t>aa))){for(let n of e.timeline.crossed(t,e.t))if(!(n.type!==`ui.vibrate`||this.fired.has(n))){this.fired.add(n),this.count++;try{this.buzz(Math.max(1,Math.round(n.p.ms)))}catch{}}}}rearm(){this.prevT=-1e-6,this.fired=new WeakSet}},sa={x:-6,y:0};function ca(e,t){let n=0;for(;n<e.length&&e[n].t<=t+1e-9;)n++;return n}function Q(t){let{params:n,scene:r}=t,i=!n.harness&&n.t===null;r.background=new _(A.night);let a=at();a.uniforms.uShadowStrength.value=0,a.uniforms.uHoleRadius.value=0;let o=new D(new e(16,16),a);o.rotation.x=-Math.PI/2;let s=new an(n.seed);r.add(o,s.group);let c=new L(t),l={name:`stage`,update:()=>{}},u=t.add(new re(t.camera,X,n.seed));t.add(l),t.add(c),t.present=c.render;let d=null,f=null;return i&&(d=t.add(new ra),f=t.add(new oa),na()&&t.add(li(d))),{engine:t,blank:o,ink:s,post:c,sound:d,vibrate:f,mark:l,rig:u,control:null}}async function la(e){let t=Q(e),[{createStage:n},{testLine:r}]=await Promise.all([U(()=>import(`./scene-MelqVdY2.js`),__vite__mapDeps([4,5,6,7,8,3,2,1,9,10,11,12,13,14,15,16,17]),import.meta.url),U(()=>import(`./testLines-DK60AaH7.js`),__vite__mapDeps([17,2]),import.meta.url)]),i=n(t),a=r(e.params.line,e.params.seed);t.ink.update(a);let o=i.launch(a);return t.sound&&(t.sound.listen(e.renderer.domElement,()=>!1),t.sound.setCharacter(o.dragon.ch)),await o.city,{sheet:t,launch:o}}async function ua(e){let t=Q(e),n=await ai.create(e.params.seed);e.scene.add(n.group);let r=new URLSearchParams(location.search),i=(e,t)=>r.get(e)!==null&&Number.isFinite(Number(r.get(e)))?Number(r.get(e)):t,a=i(`touch`,null),o={x:i(`tx`,.35),y:i(`ty`,-1.5)},{autoStroke:s}=await U(async()=>{let{autoStroke:e}=await import(`./auto-CVkN_nvs.js`);return{autoStroke:e}},__vite__mapDeps([18,2,13]),import.meta.url),c=s(e.params.seed),l=0;e.add({name:`prompt`,update:r=>{let i=r.t,s=null;a!==null&&i>=a?s={at:a,...o,wind:!1}:a===null&&i>=6&&(s={at:6,...sa,wind:!0}),n.pose(i,s,e.camera.aspect);let u=a===null&&i>=6?ca(c,i-6):0;u<l&&t.ink.clear(),u>0&&u!==l&&t.ink.update(c.slice(0,u)),l=u}},t.mark)}async function da(e){let{params:t}=e;if(t.harness||t.t!==null){new URLSearchParams(location.search).get(`prompt`)===`1`?await ua(e):await la(e);return}let n=Q(e),{ink:r}=n,i=n.sound,a=n.vibrate,o=document.createElement(`div`);o.style.cssText=`position:fixed;inset:0;touch-action:none;cursor:crosshair;`,document.body.appendChild(o);let s=new on(o,e.camera);i.listen(o,()=>s.active);let c=null,l=null,u=()=>l??=U(()=>import(`./scene-MelqVdY2.js`).then(e=>c=e.createStage(n)),__vite__mapDeps([4,5,6,7,8,3,2,1,9,10,11,12,13,14,15,16,17]),import.meta.url);requestAnimationFrame(()=>requestAnimationFrame(()=>{u(),ee(),i.load(),U(()=>import(`./auto-CVkN_nvs.js`).then(e=>x=e.autoStroke),__vite__mapDeps([18,2,13]),import.meta.url)}));let d=`idle`,f=null,p=0,m=null,h=!1;ai.create(t.seed).then(t=>{f=t,e.scene.add(t.group),p=0,t.group.visible=d===`idle`});let g=0,_=null,v=0,y=0,b=0,x=null,S=()=>d===`playing`&&e.clock.t>=10.5,C=!1,w=!0,T=null,ee=()=>U(()=>import(`./control-j-4tkUF0.js`).then(t=>{T=e.add(new t.FlightControl({layer:o,enabled:S,showRedraw:S,now:()=>e.clock.t,onRedraw:()=>E()}))}),__vite__mapDeps([19,9,1]),import.meta.url);n.control={firstInput:()=>T?.firstInput??1/0,hintOn:()=>w},window.__twelveLive={sound:i,vibrate:a,state:()=>d,stageReady:()=>c!==null,t:()=>e.clock.t,cues:()=>e.timeline.cues,programs:()=>e.renderer.info.programs?.length??0,engine:e,prompt:()=>({tau:p,shown:!!f&&f.group.visible&&!f.gone,idle:g}),steer:()=>T?.snapshot()??null,flight:()=>c?.flight(e.clock.t)??null};let E=()=>{d===`playing`&&(c?.clear(),r.clear(),e.timeline=new ne([]),T?.rearm(),i.setCharacter(null),i.restart(),d=`idle`,g=0,p=0,m=null,f&&(f.group.visible=!0))},D=(t,n)=>{d===`waiting`&&(i.setCharacter(t.launch(n).dragon.ch),T?.rearm(),w=!C,i.restart(),a.rearm(),e.clock.seek(0),d=`playing`)},O=e=>{r.update(e),d=`waiting`,c?D(c,e):u().then(t=>D(t,e))};s.onStart=()=>d===`waiting`||d===`playing`?!1:(d===`auto`&&(i.hand(0,0),_=null),r.clear(),m||(h=!0),d=`drawing`,!0),s.onEnd=e=>O(e);let k=0;e.add({name:`draw`,update:n=>{d===`playing`?w&&e.clock.t>=10.5&&(C=!0):e.clock.t=-1;let a=n.dt;if(f?.group.visible){if(p+=a,h&&s.points.length>0){let e=s.points[0];m={at:p,x:e.x,y:e.y,wind:!1},h=!1}f.pose(p,m,e.camera.aspect),f.gone&&d!==`idle`&&(f.group.visible=!1)}if(d===`idle`&&(g+=a)>=6&&x&&(d=`auto`,_=x(t.seed+b*7919),b++,v=0,y=0,r.clear(),m||={at:p,...sa,wind:!0}),d===`auto`&&_){v+=a;let t=ca(_,v);if(t>y){r.update(_.slice(0,t));let n=_[Math.max(0,t-2)],a=_[t-1],o=Math.hypot(a.x-n.x,a.y-n.y)/Math.max(.001,a.t-n.t),s=e.size.height/(2*X.pos[1]*Math.tan(X.fov/2*(Math.PI/180)));i.hand(o*s/1e3,a.pressure),y=t}if(t>=_.length){i.hand(0,0);let e=_;_=null,O(e)}}d===`drawing`?(r.update(s.points),r.drops.count>k&&i.splat(),k=r.drops.count):k=0}})}var eo=[`wave`,`loop`,`zigzag`,`dot`,`knot`,`long`];function to(e,t){let n=new URLSearchParams(e),r=n.get(`t`),i=r!==null&&r!==``&&Number.isFinite(Number(r))?Number(r):null,a=n.get(`line`)??`wave`,o=eo.includes(a)?a:`wave`,s=Number.parseInt(n.get(`seed`)??`1`,10)||1,c=n.get(`q`),l=c===`0`||c===`1`||c===`2`?Number(c):null,u=n.get(`calm`);return{t:i,line:o,seed:s,lab:n.get(`lab`)??`cube`,harness:n.get(`harness`)===`1`,calm:u===null?t:u===`1`,quality:l,steer:n.get(`steer`)===`demo`?`demo`:`off`}}var $={live:async()=>da,cube:async()=>(await U(async()=>{let{mountCube:e}=await import(`./cube-_oFd_mv6.js`);return{mountCube:e}},__vite__mapDeps([20,5,6,7,8,3,2,1,9,10,17]),import.meta.url)).mountCube,dragon:async()=>(await U(async()=>{let{mountDragon:e}=await import(`./lab-DVYb3Wty.js`);return{mountDragon:e}},__vite__mapDeps([21,5,6,7,8,3,2,1,9,10]),import.meta.url)).mountDragon,head:async()=>(await U(async()=>{let{mountHead:e}=await import(`./headLab-BotLaxLr.js`);return{mountHead:e}},__vite__mapDeps([22,9,7,14,3,10]),import.meta.url)).mountHead,draw:async()=>(await U(async()=>{let{mountDraw:e}=await import(`./lab-DVYb3Wty.js`);return{mountDraw:e}},__vite__mapDeps([21,5,6,7,8,3,2,1,9,10]),import.meta.url)).mountDraw,impact:async()=>(await U(async()=>{let{mountImpact:e}=await import(`./lab-D7ubmgSL.js`);return{mountImpact:e}},__vite__mapDeps([23,5,6,7,8,3,2,1,9,10,11,12,13,14,17,15,16]),import.meta.url)).mountImpact,city:async()=>(await U(async()=>{let{mountCity:e}=await import(`./lab-CesSdWld.js`);return{mountCity:e}},__vite__mapDeps([24,5,6,7,8,3,2,1,9,10,13,17,11,12,14,25]),import.meta.url)).mountCity,sound:async()=>(await U(async()=>{let{mountSound:e}=await import(`./lab-DU7ccOQ9.js`);return{mountSound:e}},__vite__mapDeps([26,5,6,7,8,3,2,1,9,10,11,12,13,14,17,0]),import.meta.url)).mountSound,title:async()=>(await U(async()=>{let{mountTitle:e}=await import(`./titleLab-BYygjhIB.js`);return{mountTitle:e}},__vite__mapDeps([27,7,9,8,3,2,1,28,5,6,10]),import.meta.url)).mountTitle,flight:async()=>(await U(async()=>{let{mountFlight:e}=await import(`./lab-CecqYw__.js`);return{mountFlight:e}},__vite__mapDeps([29,5,6,7,8,3,2,1,9,10,13,17,11,12,14,30,25]),import.meta.url)).mountFlight,label:async()=>(await U(async()=>{let{mountLabel:e}=await import(`./labelLab-BIQhEmho.js`);return{mountLabel:e}},__vite__mapDeps([31,7,9,8,3,2,1,32,5,6,10]),import.meta.url)).mountLabel};(async function(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=to(location.search,e),n=document.createElement(`canvas`);document.body.appendChild(n);let r=new rt(t,new ne([]),n),i=!new URLSearchParams(location.search).has(`lab`);if(await(await($[i?`live`:t.lab]??$.live)())(r),t.harness){let{installHarness:e}=await U(async()=>{let{installHarness:e}=await import(`./harness-Ddu_Tpda.js`);return{installHarness:e}},[],import.meta.url),n=e(r);r.setSize(270,480,1),r.renderAt(t.t??0),n.ready=!0;return}let a=()=>r.setSize(window.innerWidth,window.innerHeight);window.addEventListener(`resize`,a),a(),t.t===null&&!i&&(r.clock.seek(-.8),n.addEventListener(`pointerdown`,()=>r.clock.seek(-.4))),r.start()})();export{ue as _,sr as a,U as c,an as d,rn as f,de as g,ot as h,or as i,V as l,at as m,la as n,rr as o,L as p,tr as r,ar as s,da as t,z as u};