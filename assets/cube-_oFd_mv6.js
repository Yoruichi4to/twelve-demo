import{i as e,n as t,r as n,t as r}from"./cuesheet-BxFp6Pxq.js";import{A as i,H as a,L as o,T as s,V as c,a as l,c as u,f as d,i as f,m as p,o as m,r as h,w as g}from"./three-DWVm4f4n.js";import{r as _,t as v}from"./rig-qQEnoNRB.js";import{f as y,m as b,p as x}from"./index-BFpLM6Nl.js";import{t as S}from"./palette-D_KySBiw.js";import{n as C,r as w,t as T}from"./shared-XHG3OZIP.js";import{testLine as E}from"./testLines-DK60AaH7.js";import{a as D,c as O,l as k,o as A,r as j,s as M,t as N}from"./ease-DeQYeYsc.js";import{n as P}from"./rng-BmyCmsIb.js";function F(e={}){return new o({uniforms:{uLit:C(e.lit??S.nightHi),uShade:C(e.shade??S.ink),uRim:C(e.rim??S.mosaic),uRimStrength:{value:e.rimStrength??1},uStep:{value:e.step??.1},uInkGrain:{value:e.inkGrain??.35},uKeyDir:w.uKeyDir,uPoseTime:w.uPoseTime},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vPosV;
      varying vec3 vPosO;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vPosV = mv.xyz;
        vPosO = position;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uLit, uShade, uRim, uKeyDir;
      uniform float uRimStrength, uStep, uInkGrain, uPoseTime;
      varying vec3 vNormalV;
      varying vec3 vPosV;
      varying vec3 vPosO;
      ${T}
      void main() {
        vec3 N = normalize(vNormalV);
        vec3 V = normalize(-vPosV);
        vec3 L = normalize((viewMatrix * vec4(uKeyDir, 0.0)).xyz);

        // Два тона. Ширина перехода = один пиксель (fwidth), поэтому край чёткий, но без лесенки.
        float ndl = dot(N, L);
        float aa = fwidth(ndl) * 0.75;
        float lit = smoothstep(uStep - aa, uStep + aa, ndl);

        // Фактура туши: сухая кисть в тени. Зерно меняется с частотой позы (12 к/с), а не каждый кадр.
        float g = vnoise(vPosO.xy * 9.0 + vPosO.z * 5.0 + floor(uPoseTime * 12.0) * 1.7);
        float grain = smoothstep(0.55, 0.75, g) * uInkGrain * (1.0 - lit);
        vec3 col = mix(uShade, uLit, lit);
        col = mix(col, uLit, grain * 0.5);

        // Контровой свет: только на краю силуэта и только со стороны света сзади.
        float fres = 1.0 - max(dot(N, V), 0.0);
        float back = max(dot(-V, L), 0.0) * 0.6 + 0.4;
        float rimRaw = fres * back;
        float ra = fwidth(rimRaw) * 0.75;
        float rim = smoothstep(0.62 - ra, 0.62 + ra, rimRaw) * uRimStrength;
        col = mix(col, uRim, rim);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function I(e={}){return new o({side:1,uniforms:{uColor:C(e.color??S.ink),uWidth:{value:e.widthPx??7},uWobble:{value:e.wobble??.6},uResolution:w.uResolution,uPoseTime:w.uPoseTime},vertexShader:`
      attribute vec3 smoothNormal;
      uniform float uWidth, uWobble, uPoseTime;
      uniform vec2 uResolution;
      ${T}
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec3 nV = normalize(normalMatrix * smoothNormal);
        vec2 nC = (projectionMatrix * vec4(nV, 0.0)).xy;
        float len = length(nC);
        nC = len > 1e-5 ? nC / len : vec2(0.0);
        // Толщина кисти: шум по объекту, кипит с частотой позы.
        float boil = floor(uPoseTime * 12.0);
        float w = uWidth * (1.0 - uWobble * 0.5 + uWobble * vnoise(position.xy * 3.1 + position.z * 2.3 + boil * 0.37));
        float scale = uResolution.y / 1920.0;
        clip.xy += nC * w * scale * 2.0 / uResolution * clip.w;
        gl_Position = clip;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }
    `})}function L(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=e=>`${t.getX(e).toFixed(4)},${t.getY(e).toFixed(4)},${t.getZ(e).toFixed(4)}`,i=new Map;for(let e=0;e<t.count;e++){let t=r(e),o=i.get(t)??new a;o.x+=n.getX(e),o.y+=n.getY(e),o.z+=n.getZ(e),i.set(t,o)}let o=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let t=i.get(r(e)).clone().normalize();o.set([t.x,t.y,t.z],e*3)}e.setAttribute(`smoothNormal`,new f(o,3))}function R(e,t={},n={}){L(e);let r=new p,i=new g(e,F(t)),a=new g(e,I(n));return i.name=`fill`,a.name=`outline`,r.add(i,a),r}var z=(e,t,n=0)=>new a(e,n,-t);function B(e,t){let n=e[t],r=e[Math.max(0,t-1)],i=e[Math.min(e.length-1,t+1)],a=Math.max(.001,i.t-r.t),o=Math.hypot(i.x-r.x,i.y-r.y)/a,s=Math.min(1.3,Math.max(.45,1.35-o/7));return .05*(.45+n.pressure)*s}function V(e){let t=new p,n=y(S.ink),r=e.length,i=.002;if(r>=2){let a=[],o=[];for(let t=0;t<r;t++){let n=e[Math.max(0,t-1)],s=e[Math.min(r-1,t+1)],c=s.x-n.x,l=s.y-n.y,u=Math.hypot(c,l)||1;c/=u,l/=u;let d=B(e,t)*.5,f=e[t];a.push(f.x-l*d,i,-(f.y+c*d),f.x+l*d,i,-(f.y-c*d)),t<r-1&&o.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2)}let s=new l;s.setAttribute(`position`,new d(a,3)),s.setIndex(o);let c=new g(s,n);t.add(c)}for(let a of r>=2?[0,r-1]:[0]){let o=e[a],s=Math.max(B(e,a)*.5,r<8?.07:0),c=new g(new m(s,20),n);c.rotation.x=-Math.PI/2,c.position.copy(z(o.x,o.y,i)),t.add(c)}return t}function H(e){let t=e[e.length-1],n=e.length-1;for(;n>0&&Math.hypot(e[n].x-t.x,e[n].y-t.y)<.25;)n--;let r=e[n],i=t.x-r.x,a=t.y-r.y,o=Math.hypot(i,a);return o<1e-4?(i=0,a=1):(i/=o,a/=o),{x:t.x,y:t.y,dx:i,dy:a}}var U=.5,W=.95,G=2/24;function K(e){let t=e.timeline,r=e.poseT,i={off:0,y:0,sy:.06,sxz:1,tilt:0,eye:0},a=t.last(`dragon.jerk`,r);if(a&&a.local<a.cue.dur){let e=1/24;i.off=a.local<e?1:1-D((a.local-e)/(a.cue.dur-e),1.2,5)}let o=t.last(`dragon.rise`,r);if(o){let e=A(o.progress);i.sy=j(.06,1,e),i.tilt=.5*Math.sin(Math.PI*Math.min(1,o.progress*1.15))*(1-o.progress*.6)}let s=t.last(`dragon.wake`,r);s&&(i.eye=O(s.progress));let c=t.last(`dragon.grow`,r);if(c){let e=n(c.cue.at,c.cue.dur,c.cue.p.pops),t=0,a=1/0;for(let n of e)n<=r+1e-6&&(t++,a=r-n);let o=a<1/24+1e-6?.2:a<2/24+1e-6?.08:0,s=1+.05*t+o;i.sxz*=s,i.sy*=s}let l=t.last(`dragon.coil`,r);if(l){let e=k(l.progress);i.sy*=1-.5*e,i.sxz*=1+.32*e,i.y=1.1*A(l.progress),i.tilt=-.25*e}let u=t.last(`dragon.strike`,r);if(u){if(Math.floor(u.local*24+1e-6)===0)i.y=.15,i.sy=2.6,i.sxz=.65;else{let e=M(Math.min(1,(u.local-1/24)/.12));i.y=-.12,i.sy=j(.3,.7,e),i.sxz=j(1.6,1.25,e)}i.tilt=0}let d=t.last(`dragon.dive`,r);if(d){let e=Math.floor(d.local*24+1e-6),t=N.snap(d.progress);i.y=j(-.6,-11,t),i.sy=e<2?3.4:j(2.2,1.3,t),i.sxz=e<2?.55:.85}return i}var q=class{name=`dragon`;root=new p;body;eye;side;head;pose=null;constructor(e,t){this.head=e,this.side=[-t[1],t[0]],this.body=R(new h(U,U,U,2,2,2),{lit:S.nightHi,shade:S.ink},{widthPx:8}),this.eye=new g(new i(U*.42,U*.16),new s({color:S.garnet})),this.eye.position.set(0,U*.12,U*.501),this.body.add(this.eye),this.root.add(this.body),this.root.rotation.y=Math.atan2(t[0],t[1])}update(e){let t=K(e);this.pose=t;let n=e.timeline.last(`dragon.jerk`,e.poseT),r=n?n.cue.p.amount:0;this.root.position.set(this.head.x+this.side[0]*t.off*r,0,this.head.z+this.side[1]*t.off*r);let i=U*t.sy;this.body.scale.set(t.sxz,t.sy,t.sxz),this.body.rotation.x=-t.tilt,this.body.position.y=t.y+i*.5+Math.abs(Math.sin(t.tilt))*U*.5*t.sxz,this.eye.scale.set(1,Math.max(.001,t.eye),1),this.eye.visible=t.eye>.01}get worldPosition(){return this.body.getWorldPosition(new a)}get height(){return this.pose?Math.max(0,this.pose.y)+U*this.pose.sy*(1+Math.abs(this.pose.tilt)):0}get width(){return this.pose?U*this.pose.sxz:U}probe=()=>{let e=this.worldPosition;return{position:[e.x,e.y,e.z],height:this.pose?.sy??0}}},J=class{name=`paper`;mesh;material=b();actor;hole;constructor(e,t){this.actor=e,this.hole=new c(t.x,t.z),this.mesh=new g(new i(16,16),this.material),this.mesh.rotation.x=-Math.PI/2}update(e){let t=this.material.uniforms,n=this.actor.worldPosition,r=this.actor.height,i=Math.min(1,r/(U*.5));t.uShadowPos.value.set(n.x+.18*r,n.z+.22*r);let a=this.actor.width*(.62+.12*r);t.uShadowRadius.value.set(a,a*.8),t.uShadowStrength.value=n.y>-.05?i:0;let o=e.timeline.last(`fx.shatter`,e.poseT);t.uHoleRadius.value=o?W*o.cue.p.power*O(Math.min(1,o.local/G)):0,t.uHolePos.value.copy(this.hole)}};function Y(e,t){let n=new p,r=P(t*31+5),a=new g(new i(80,80),new s({color:S.night}));a.rotation.x=-Math.PI/2,a.position.set(e.x,-22,e.z),n.add(a);for(let t=0;t<36;t++){let t=1.2+r()*1.6,i=4+r()*9,a=R(new h(t,i,t),{lit:S.nightHi,shade:S.night,rim:S.window,rimStrength:.9},{widthPx:4}),o=r()*Math.PI*2,s=2.5+r()*14;a.position.set(e.x+Math.cos(o)*s,-22+i/2,e.z+Math.sin(o)*s),n.add(a)}return n}function X(n){let{scene:i,params:a}=n;i.background=new u(S.night);let o=E(a.line,a.seed),s=H(o),c=z(s.x,s.y),l=[s.dx,-s.dy];n.timeline=new _(e({head:[c.x,c.y,c.z],dir:l}));let d=V(o),f=new q(c,l),p=new J(f,c);i.add(p.mesh,d,f.root,Y(c,a.seed));let m={name:`ink`,update:e=>{d.visible=e.poseT<r.grow}},h=new x(n);h.impactPoint=[c.x,0,c.z],n.add(new v(n.camera,t,a.seed)),n.add(f),n.add(m),n.add(p),n.add(h),n.present=h.render}export{X as mountCube};