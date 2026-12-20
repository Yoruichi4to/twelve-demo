import{_ as e,g as t,h as n,p as r}from"./index-Bhwk4VUR.js";import{A as i,B as a,C as o,E as s,H as c,L as l,M as u,_ as d,a as f,b as p,i as m,l as h,m as g,o as _,p as v,s as y,v as b,w as x,x as S}from"./three-DWVm4f4n.js";import{n as C}from"./cuesheet-a-xTuYLN.js";import{o as w,r as T,s as E,t as D}from"./ease-DeQYeYsc.js";import{n as O}from"./rng-BmyCmsIb.js";import{i as k,n as A,r as j,t as M}from"./shared-BHBO_ctz.js";import{integrate as N}from"./process-Bw8dnGNw.js";var P=2.8;function F(e,t,n,r,i){let a=[],o=e.length;for(let s=0;s<o;s++){let c=e[s],l=e[(s+1)%o],u=t*c.x+n*c.z-r,d=t*l.x+n*l.z-r;if(u<=0&&a.push({x:c.x,z:c.z,l:c.l}),u<=0!=d<=0){let e=u/(u-d),t=c.x+(l.x-c.x)*e,n=c.z+(l.z-c.z)*e;a.push({x:t,z:n,l:u<=0?i:c.l})}}return a}function ee(e,t,n,r){let i=[e+(r()-.5)*.03,t+(r()-.5)*.03],a=Math.hypot(Math.abs(e)+n,Math.abs(t)+n)+1,o=0;for(let s=0;o<a;s++){let a=.105+.2*o+(o>P?.35*(o-P):0);o+=a;let s=Math.max(4,Math.round(Math.PI*2*o/(a*1.2))),c=r()*Math.PI*2;for(let l=0;l<s;l++){let u=c+(l+(r()-.5)*.7)/s*Math.PI*2,d=o+(r()-.5)*a*.75,f=e+Math.cos(u)*d,p=t+Math.sin(u)*d;Math.abs(f)<n+a&&Math.abs(p)<n+a&&i.push(f,p)}}return i}function I(e,t,n,r,i,a,o,s,c){if(a<0)return[];if(i>a){let l=I(n,r,e,t,a,i,o,s,c),u=[];for(let e=l.length-2;e>=0;e-=2)u.push(l[e],l[e+1]);return u}let l=Math.hypot(n-e,r-t);if(Math.hypot((e+n)/2-o,(t+r)/2-s)>P||l<1e-4)return[];let u=Math.min(7,Math.max(1,Math.round(l/.042)));if(u<2)return[];let d=O(i*73856093^a*19349663^c*83492791),f=-(r-t)/l,p=(n-e)/l,m=(d()-.5)*l*.22,h=Math.min(.02,l*.09),g=[];for(let i=1;i<u;i++){let a=i/u,o=m*Math.sin(Math.PI*a)+(d()-.5)*2*h;g.push(e+(n-e)*a+f*o,t+(r-t)*a+p*o)}return g}function te(e,t,n,r=8){let i=ee(e,t,r,O(n*7919+17)),a=i.length/2,o=[],s=new Int32Array(a),c=new Float64Array(a);for(let e=0;e<a;e++){let t=i[e*2],n=i[e*2+1],l=[{x:-r,z:-r,l:-1},{x:r,z:-r,l:-1},{x:r,z:r,l:-1},{x:-r,z:r,l:-1}];for(let e=0;e<a;e++)s[e]=e,c[e]=(i[e*2]-t)**2+(i[e*2+1]-n)**2;let u=Array.from(s).sort((e,t)=>c[e]-c[t]);for(let r of u){if(r===e)continue;let a=0;for(let e of l)a=Math.max(a,(e.x-t)**2+(e.z-n)**2);if(c[r]/4>a)break;let o=i[r*2],s=i[r*2+1],u=o-t,d=s-n,f=u*(o+t)/2+d*(s+n)/2;if(l=F(l,u,d,f,r),l.length<3)break}o.push(l)}let l=[],u=new Int32Array(a).fill(-1);for(let e=0;e<a;e++){let t=o[e],n=0;for(let e=0;e<t.length;e++){let r=t[(e+1)%t.length];n+=t[e].x*r.z-r.x*t[e].z}t.length>=3&&Math.abs(n)>1e-7&&(u[e]=l.length,l.push(e))}let d=l.length,f=new Float32Array(d*2),p=new Float32Array(d),m=new Float32Array(d),h=[],g=[],_=[],v=[],y=[],b=(e,t,n,r,i)=>{let[a,o,s]=r;(o[0]-a[0])*(s[1]-a[1])-(s[0]-a[0])*(o[1]-a[1])>0&&([o,s]=[s,o]);for(let r of[a,o,s])h.push(r[0],r[1]),g.push(t,n),_.push(e),v.push(r[2]),y.push(i)};for(let r=0;r<d;r++){let i=l[r],a=o[i],s=[],c=[],d=[];for(let r=0;r<a.length;r++){let o=a[r],l=a[(r+1)%a.length],f=o.l>=0?u[o.l]:-1;s.push(o.x),c.push(o.z),d.push(f);let p=I(o.x,o.z,l.x,l.z,i,o.l,e,t,n);for(let e=0;e<p.length;e+=2)s.push(p[e]),c.push(p[e+1]),d.push(f)}let h=s.length,g=0,_=0;for(let e=0;e<h;e++)g+=s[e],_+=c[e];g/=h,_/=h;let v=0;for(let e=0;e<h;e++){let t=(e+1)%h;v+=s[e]*c[t]-s[t]*c[e]}f[r*2]=g,f[r*2+1]=_;let y=Math.hypot(g-e,_-t);if(p[r]=y,m[r]=Math.abs(v)/2,y<P)for(let e=0;e<h;e++){let t=(e+1)%h,n=[g+(s[e]-g)*.5,_+(c[e]-_)*.5,.5],i=[g+(s[t]-g)*.5,_+(c[t]-_)*.5,.5],a=[s[e],c[e],0],o=[s[t],c[t],0];b(r,g,_,[[g,_,1],n,i],-1),b(r,g,_,[a,o,i],d[e]),b(r,g,_,[a,i,n],d[e])}else for(let e=0;e<h;e++){let t=(e+1)%h;b(r,g,_,[[g,_,1],[s[e],c[e],0],[s[t],c[t],0]],d[e])}}return{cx:e,cz:t,count:d,pivot:f,dist:p,area:m,rest:new Float32Array(h),pivotV:new Float32Array(g),cell:new Float32Array(_),edge:new Float32Array(v),nb:new Float32Array(y),vertices:_.length}}var L=4.5,R=1,z=7,B=[[-.78,.62,.48],[.82,.48,.55],[-.86,-.42,.45],[.74,-.7,.52],[.18,.86,.6],[-.32,-.88,.58],[.92,.02,.64]],V=200,H=3.6,U=6.4;function W(e,t){return e<0?0:t*(.5+.4*w(e/.17)+2.8*E(Math.max(0,e-.19)/1.5))}function G(e,t,n){let r=n-t;for(let i of e.cues){if(i.type!==`time.freeze`)continue;let e=Math.max(t,i.at),a=Math.min(n,i.at+i.dur);a>e&&(r-=(a-e)*.95)}return r}function K(e){let t=null;for(let n of e.cues){if(n.type===`fx.shatter`)return{at:n.at,power:n.p.power};n.type===`fx.hole`&&!t&&(t={at:n.at,power:1})}return t}function ne(e){return Object.assign(t=>{let n=e.dragon;return n?(n.body.headPoint(t),!0):!1},{root:e.root,spine:()=>e.dragon?.spine.pos??null})}var re=class{name=`paper`;group=new g;slot;seed;opts;material=r();mesh=null;frac=null;builtFor=void 0;data=new Float32Array(8);tex=null;print=null;cellK=new Float32Array;release=new Float32Array;heroV=new Float32Array;heroFlip=0;pushV=new Float32Array;vb=[0,0,0];releaseKey=``;releaseTl=null;dirty=!0;v=new c;empty=new h(new Uint8Array(4),1,1);stats={hole:0,crumple:0,released:0};constructor(e,t,n={}){this.slot=e,this.seed=t,this.opts=n,this.empty.needsUpdate=!0,this.material.uniforms.uSeed.value=t%97+.37}build(e){this.mesh&&(this.group.remove(this.mesh),this.mesh.geometry.dispose()),this.tex?.dispose(),this.print?.dispose(),this.print=null;let t=e?e.spine.hx:0,n=e?e.spine.hz:0,r=te(t,n,this.seed);this.frac=r;let i=new f,a=new Float32Array(r.vertices*3);for(let e=0;e<r.vertices;e++)a[e*3]=r.rest[e*2],a[e*3+2]=r.rest[e*2+1];i.setAttribute(`position`,new m(a,3)),i.setAttribute(`aPivot`,new m(r.pivotV,2)),i.setAttribute(`aCell`,new m(r.cell,1)),i.setAttribute(`aE`,new m(r.edge,1)),i.setAttribute(`aNb`,new m(r.nb,1)),this.mesh=new x(i,this.material),this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.data=new Float32Array(r.count*8),this.tex=new h(this.data,2,r.count,u,v),this.tex.minFilter=s,this.tex.magFilter=s,this.dirty=!0,this.identity(),this.cellK=new Float32Array(r.count*10);let o=e?N(e.line.head.x,e.line.head.y,e.line.angle,e.line.seg):null,c=this.seed*0x9e3779b1>>>0,l=()=>{c=c+0x6d2b79f5>>>0;let e=c;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296},d=Array.from({length:7},()=>l()*Math.PI*2);for(let e=0;e<r.count;e++){let i=r.pivot[e*2]-t,a=r.pivot[e*2+1]-n,s=r.dist[e],c=s>1e-4?i/s:1,u=s>1e-4?a/s:0;if(s<.05){let e=l()*Math.PI*2;c=Math.cos(e),u=Math.sin(e)}let f=Math.atan2(a,i),p=0;for(let e=0;e<7;e++)p+=Math.sin(f*(e+2)+d[e])/(e+2);let m=e*10;this.cellK[m]=c,this.cellK[m+1]=u,this.cellK[m+2]=Math.max(.6,1+.45*p+(l()-.5)*.18);for(let e=0;e<5;e++)this.cellK[m+3+e]=l();let h=1e9;if(o)for(let t=0;t<o.length;t+=2)h=Math.min(h,Math.hypot(o[t]-r.pivot[e*2],-o[t+1]-r.pivot[e*2+1]));this.cellK[m+8]=h}this.releaseKey=``;let p=this.material.uniforms;p.uShards.value=this.tex,p.uImpact.value.set(t,n),e&&(this.print=ie(e,this.opts.drops)),p.uPrint.value=this.print??this.empty,p.uPrintOn.value=+!!this.print,this.builtFor=e}identity(){let e=this.data;e.fill(0);for(let t=0;t<e.length/8;t++)e[t*8+3]=1;this.tex&&(this.tex.needsUpdate=!0)}releaseTimes(e,t,n,r,i){let a=`${t}|${r}`;if(this.releaseTl===e&&this.releaseKey===a)return;let o=this.frac;this.release=new Float32Array(o.count);for(let e=0;e<o.count;e++){let n=o.dist[e]/this.cellK[e*10+2];if(W(0,t)>=n){this.release[e]=0;continue}let r=0,i=6;if(W(i,t)<n)this.release[e]=1/0;else{for(let e=0;e<32;e++){let e=(r+i)/2;W(e,t)>=n?i=e:r=e}this.release[e]=i}}this.planHeroes(e,n,r,t,i),this.releaseTl=e,this.releaseKey=a}baseV(e,t,n){let r=this.cellK,i=e*10,a=this.frac.dist[e],o=r[i],s=r[i+1],c=r[i+3],l=r[i+4],u=r[i+5],d=r[i+7],f=t*(2+3.6*c)*(.5+.9*Math.exp(-a*1.1)),p=a<.2||d>.62?-t*(1.8+3.2*l):t*(1.2+3.6*l)*(.45+.8*Math.exp(-a*.8)),m=(u-.5)*f*.6;n[0]=o*f-s*m+this.pushV[e*3],n[1]=p+this.pushV[e*3+1],n[2]=s*f+o*m+this.pushV[e*3+2]}planHeroes(e,r,i,a,o){let s=this.frac;this.heroV=new Float32Array(s.count*3).fill(NaN),this.pushV=new Float32Array(s.count*3);let l=null;for(let t of e.cues)if(t.type===`time.freeze`&&t.at>=r-1e-6){l=t;break}if(!l)return;let u=l.at+l.dur/2,d=G(e,r,u),f=n(e,u,C,i),p=new c(...f.pos),m=new c(...f.look),h=new c(s.cx,0,s.cz),g=m.clone().sub(p).normalize(),_=new c().crossVectors(g,new c(0,1,0));_.lengthSq()<1e-6&&_.set(1,0,0),_.normalize();let v=new c().crossVectors(_,g).normalize(),y=Math.tan(f.fov/2*Math.PI/180),b=9/16*y,x=Math.max(.6,h.distanceTo(p));this.heroFlip=+(p.y<0);let S=this.cellK,w=[];for(let e=0;e<s.count;e++)this.release[e]>.06||s.dist[e]<.18||w.push(e);let T=e=>Math.min(s.area[e],.05)*(S[e*10+8]<.16?3:1);w.sort((e,t)=>T(t)-T(e));let E=new c;for(let e=0;e<Math.min(z,w.length);e++){let t=w[e],[n,r,i]=B[e],a=x*i;E.copy(p).addScaledVector(g,a).addScaledVector(_,n*b*a).addScaledVector(v,r*y*a);let o=Math.max(.02,d-this.release[t]),c=(1-Math.exp(-4.5*o))/L,l=-.5*R*o*o;this.heroV[t*3]=(E.x-s.pivot[t*2])/c,this.heroV[t*3+1]=(E.y-l)/c,this.heroV[t*3+2]=(E.z-s.pivot[t*2+1])/c}let D=this.slot.dragon,O=n=>{if(!D||!o)return[];let r=t(n,e);D.spine.update({...o,t:n,dt:0,poseT:r.poseT,fps:r.fps,frozen:r.frozen});let i=D.spine.pos,a=i.length/3;return[0,Math.floor(a/10),Math.floor(a/5)].map(e=>new c(i[e*3],i[e*3+1],i[e*3+2]))},k=D?D.spine.R*4:0,A=[.04,.3,.55,.8,.98].map(t=>{let r=n(e,l.at+l.dur*t,C,i),a=O(l.at+l.dur*t),o=new c(...r.pos),s=new c(...r.look).sub(o).normalize(),u=new c().crossVectors(s,new c(0,1,0));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();let d=new c().crossVectors(u,s).normalize(),f=Math.tan(r.fov/2*Math.PI/180),p=9/16*f;return{pc:o,pf:s,pr:u,pu:d,tv:f,th:p,hs:a.map(e=>{let t=e.clone().sub(o),n=Math.max(.05,t.dot(s));return{x:t.dot(u)/(n*p),y:t.dot(d)/(n*f),z:n,r:k/(n*p)}}),d:Math.max(.6,new c(...r.look).distanceTo(o))}});D&&o&&D.spine.update(o);let j=new c,M=new c,N=(e,t)=>{for(let n of A){j.copy(e).sub(n.pc);let r=j.dot(n.pf);if(r<.02||r>n.d*.97)continue;let i=j.dot(n.pr)/(r*n.th),a=j.dot(n.pu)/(r*n.tv),o=t/(r*n.th);if(r<n.d*.4&&Math.abs(i)<1.3+o&&Math.abs(a)<1.3+o||Math.abs(i)<.4+o&&Math.abs(a)<.5+o*.6)return i>=0?1:-1;for(let e of n.hs)if(!(r>e.z*.98)&&Math.hypot(i-e.x,(a-e.y)*.5625)<e.r+o+.12)return i>=e.x?1:-1}return 0};for(let e=0;e<s.count;e++){if(this.release[e]>d)continue;let t=d-this.release[e],n=(1-Math.exp(-4.5*t))/L,r=!Number.isNaN(this.heroV[e*3]);r?(this.vb[0]=this.heroV[e*3],this.vb[1]=this.heroV[e*3+1],this.vb[2]=this.heroV[e*3+2]):this.baseV(e,a,this.vb),M.set(s.pivot[e*2]+this.vb[0]*n,this.vb[1]*n-.5*R*t*t,s.pivot[e*2+1]+this.vb[2]*n);let i=Math.sqrt(s.area[e])*.75,o=0;for(let e=0;e<10;e++){let e=N(M,i);if(!e)break;let t=Math.max(.05,j.copy(M).sub(p).dot(g)),n=e*.5*t*b;M.addScaledVector(_,n),o+=n}if(o===0)continue;let c=o/n;r?(this.heroV[e*3]=this.heroV[e*3]+_.x*c,this.heroV[e*3+1]=this.heroV[e*3+1]+_.y*c,this.heroV[e*3+2]=this.heroV[e*3+2]+_.z*c):(this.pushV[e*3]=_.x*c,this.pushV[e*3+1]=_.y*c,this.pushV[e*3+2]=_.z*c)}}update(e){let t=this.slot.dragon;t!==this.builtFor&&this.build(t),this.opts.drops&&(this.opts.drops.visible=!this.print);let n=this.material.uniforms,r=e.timeline,i=r.last(`dragon.pull`,e.t)!==null;if(this.group.visible=!i,i)return;let a=0;for(let t of r.started(`fx.crumple`,e.poseT)){let e=t.cue.dur>0?D[t.cue.p.ease](t.progress):1;a=T(a,t.cue.p.amount,e)}n.uCrumple.value=1-(1-a)*(1-a),this.stats.crumple=a,this.shards(e),this.shadow(t);let o=-1;if(t){let e=t.spine.ink;for(let t=0;t<e.length;t++)e[t]<.5&&(o=t/(e.length-1))}n.uPrintFront.value=o}shards(t){let n=this.frac,r=K(t.timeline),i=e(t.t,t.fps);if(r&&this.slot.dragon&&this.releaseTimes(t.timeline,r.power,r.at,t.calm,t),!r||i<r.at-1e-6){this.dirty&&=(this.identity(),!1),this.stats.hole=0,this.stats.released=0;return}let a=r.power;this.releaseTimes(t.timeline,a,r.at,t.calm,t);let o=G(t.timeline,r.at,i),s=W(o,a),c=this.data,l=this.cellK,u=0;for(let e=0;e<n.count;e++){let t=e*8,r=e*10,i=l[r],d=-l[r+1],f=i,p=n.dist[e],m=l[r+3],h=l[r+4],g=l[r+5],_=l[r+6];l[r+7];let v=this.release[e],y=d,b=0,x=f,S=0,C=0,w=0,T=0,E=0;if(o>=v){u++;let t=o-v,n=(1-Math.exp(-4.5*t))/L,r=this.heroV[e*3],i=-.5*R*t*t;if(Number.isNaN(r)){this.baseV(e,a,this.vb),C=this.vb[0]*n,w=this.vb[1]*n+i,T=this.vb[2]*n;let r=a*(5+9*_)*(m<.8?-1:1);S=r*(1-Math.exp(-4*t))/4+r*.12*t,y=d*.85+(m-.5)*.9,b=(h-.5)*.9,x=f*.85+(g-.5)*.9}else{C=r*n,w=this.heroV[e*3+1]*n+i,T=this.heroV[e*3+2]*n;let a=Math.min(1,t/.12);S=(this.heroFlip*Math.PI+(_-.5)*.9)*a,y=d,b=(h-.5)*.5,x=f}E=2}else{let e=p/l[r+2],t=Math.min(1,Math.max(0,1-(e-s)/.3));t>0&&(S=-.3*t*(.6+.8*_),w=.012*t,E=t)}let D=Math.hypot(y,b,x)||1,O=Math.sin(S/2)/D;c[t]=y*O,c[t+1]=b*O,c[t+2]=x*O,c[t+3]=Math.cos(S/2),c[t+4]=C,c[t+5]=w,c[t+6]=T,c[t+7]=E}this.tex.needsUpdate=!0,this.dirty=!0,this.stats.hole=s,this.stats.released=u}shadow(e){let t=this.material.uniforms,n=e?.spine;if(!e||!n||n.stage===`strike`||n.stage===`dive`){t.uShadowOn.value=0;return}let r=e.body.headPoint(this.v);if(r.y<-.02){t.uShadowOn.value=0;return}let i=.48,a=.53,o=t.uShadow.value,s=t.uShadowCore.value,c=Math.min(24,o.length),l=n.rx.length;for(let e=0;e<c;e++){let t=Math.round(e*(l-1)/(c-1)),r=n.pos[t*3],u=n.pos[t*3+1],d=n.pos[t*3+2],f=u-n.ry[t],p=Math.min(1,Math.max(0,(f-.006)/.03)),m=n.rx[t]*p*(1+.25*Math.min(1,f)),h=n.rx[t]*.95*p*Math.min(1,Math.max(0,1-f/.5));o[e].set(r+u*i,d+u*a,m-.002,0),s[e].set(r+u*i*.45,d+u*a*.45,h-.002,0)}let u=r.y-n.ry[0],d=Math.min(1,Math.max(0,(u-.006)/.03));t.uShadowHead.value.set(r.x+r.y*i,r.z+r.y*a,n.R*1.9*d-.002,0),t.uShadowHeadCore.value.set(r.x+r.y*i*.45,r.z+r.y*a*.45,n.R*1.6*d*Math.min(1,Math.max(0,1-u/.5))-.002,0),t.uShadowN.value=c,t.uShadowOn.value=1}probe=()=>({hole:this.stats.hole,crumple:this.stats.crumple,released:this.stats.released});dispose(){this.mesh?.geometry.dispose(),this.material.dispose(),this.tex?.dispose(),this.print?.dispose(),this.empty.dispose()}};function ie(e,t){if(typeof document>`u`)return null;let n=Math.round(H*V),r=Math.round(U*V),i=e.line,s=N(i.head.x,i.head.y,i.angle,i.seg),c=s.length/2,l=e=>(s[e*2]+H/2)*V,d=e=>(-s[e*2+1]+U/2)*V,f=e=>{let t=document.createElement(`canvas`);t.width=n,t.height=r;let i=t.getContext(`2d`,{willReadFrequently:!0});return i.fillStyle=`#000`,i.fillRect(0,0,n,r),i.lineCap=`round`,i.lineJoin=`round`,e(i),i.getImageData(0,0,n,r).data},m=f(e=>{e.filter=`blur(3px)`,e.strokeStyle=`#fff`;for(let t=0;t<c-1;t++)e.lineWidth=(i.half[t]+i.half[t+1])/2*2*1.35*V+3,e.beginPath(),e.moveTo(l(t),d(t)),e.lineTo(l(t+1),d(t+1)),e.stroke();i.kind===`dot`&&(e.fillStyle=`#fff`,e.beginPath(),e.arc(l(0),d(0),.09*V,0,Math.PI*2),e.fill())}),g=f(e=>{for(let t=c-2;t>=0;t--){let n=Math.round(t/(c-1)*255),r=(i.half[t]+i.half[t+1])/2;e.strokeStyle=`rgb(${n},${n},${n})`,e.lineWidth=r*2*1.35*V+16,e.beginPath(),e.moveTo(l(t),d(t)),e.lineTo(l(t+1),d(t+1)),e.stroke()}}),_=f(e=>{if(!t)return;e.filter=`blur(1.2px)`,e.fillStyle=`#fff`;let n=new o;for(let r=0;r<t.count;r++){t.getMatrixAt(r,n);let i=n.elements;e.beginPath(),e.arc((i[12]+H/2)*V,(i[14]+U/2)*V,Math.max(.6,i[0]*V),0,Math.PI*2),e.fill()}}),v=new Uint8Array(n*r*4);for(let e=0;e<n*r;e++)v[e*4]=m[e*4],v[e*4+1]=_[e*4],v[e*4+2]=g[e*4],v[e*4+3]=255;let b=new h(v,n,r,u,a);return b.minFilter=S,b.magFilter=p,b.generateMipmaps=!0,b.wrapS=y,b.wrapT=y,b.needsUpdate=!0,b}var q=1.5,ae=1.4,oe=3.5,se=7.5,J=1e-6,Y=7,X=30,Z=9,Q=39,ce=`
  attribute vec4 aPuff;   // угол, доля радиуса, размер, зерно
  attribute float aKind;  // 0 кольцо по земле, 1 столб в середине
  uniform vec3 uAt;
  uniform float uAge, uR, uSize;
  // Дракон: три точки хребта (голова, четверть, середина) и запас вокруг тела, мир.
  // Клуб между камерой и драконом отодвигается с линии взгляда: пыль обрамляет героя, а не накрывает.
  uniform vec3 uHero[HERO_PTS];
  uniform float uClear;
  varying vec2 vP;
  varying float vSeed, vA, vKind, vRoll;
  vec3 clearOf(vec3 c, vec3 tgt, float need) {
    vec3 d = tgt - cameraPosition;
    float L2 = dot(d, d);
    if (L2 < 1e-4) return c;
    float k = dot(c - cameraPosition, d) / L2;
    if (k <= 0.0 || k >= 1.15) return c;            // далеко за драконом или за камерой: не мешает
    vec3 q = cameraPosition + d * k;
    vec3 off = c - q;
    float l = length(off);
    float n = need * min(k, 1.0);
    if (l >= n) return c;
    vec3 side = normalize(cross(d, vec3(0.0, 1.0, 0.0)) + vec3(1e-4));
    vec3 dir = l > 1e-4 ? off / l : side;
    return q + dir * n;
  }
  void main() {
    float delay = aKind > 0.5 ? 0.0 : (aPuff.y - 0.55) * 0.18;
    float a = uAge - max(delay, 0.0);
    float ang = aPuff.x;
    // кольцо: рывок наружу (быстрый старт, долгая остановка), столбы стоят ближе и растут вверх
    float ex = 1.0 - exp2(-6.0 * max(a, 0.0));
    // вторая фаза: волна докатывается по двору медленно, сверху видно кольцо
    float ex2 = 1.0 - exp2(-1.1 * max(a, 0.0));
    float r = uR * aPuff.y * (0.3 + 0.6 * ex + (aKind > 0.5 ? 0.3 : 3.0) * ex2 * ex2);
    // клубы растут, пока катятся: передний край волны выше и толще
    float sz = aPuff.z * uSize * (aKind > 0.5 ? 0.8 + 1.1 * ex : 0.5 + 0.7 * ex + 1.6 * ex2 * ex2);
    float up = aKind > 0.5 ? sz * 0.7 + uR * 0.35 * ex * (0.5 + fract(aPuff.w * 7.3)) : sz * 0.5;
    vec3 c = uAt + vec3(cos(ang) * r, up, sin(ang) * r);
    // у самого объектива клуб меньше: волна проходит мимо камеры, а не заливает кадр
    float dc = length(c - cameraPosition);
    sz *= clamp(dc / (uR * 0.75), 0.35, 1.0);
    if (uClear > 0.0) {
      float need = uClear + sz * 1.35;
      for (int i = 0; i < HERO_PTS; i++) c = clearOf(c, uHero[i], need);
    }
    vec4 mv = viewMatrix * vec4(c, 1.0);
    mv.xy += position.xy * vec2(1.25, 1.0) * sz;
    gl_Position = a < 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
    vP = position.xy;
    vSeed = aPuff.w;
    vA = a;
    // клуб катится: доли кругов поворачиваются вокруг центра по ходу волны
    vRoll = a * (aKind > 0.5 ? 1.2 : 2.6) * (fract(aPuff.w * 3.7) > 0.5 ? 1.0 : -1.0);
    vKind = aKind;
  }
`,le=`
  uniform vec3 uLit, uShade, uInk, uWarm, uCool;
  uniform float uBoil, uLife;
  uniform vec2 uResolution;
  varying vec2 vP;
  varying float vSeed, vA, vKind, vRoll;
  ${M}
  // Клуб: объединение кругов с плоским низом; распад: растущие дыры рвут его на куски.
  float puff(vec2 p, float grow, float erode) {
    float d = 1e3;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      vec2 c = vec2(hash12(vec2(vSeed, fi)) - 0.5, hash12(vec2(fi, vSeed + 3.0)) * 0.45 - 0.18) * vec2(0.95, 1.0);
      c += (vec2(hash12(vec2(fi + uBoil, vSeed)), hash12(vec2(vSeed, fi + uBoil))) - 0.5) * 0.07;
      float cr = cos(vRoll), sr = sin(vRoll);
      c = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr) * vec2(1.0, 0.8);
      float r = (0.24 + 0.2 * hash12(vec2(fi * 7.0, vSeed))) * grow * (1.0 - 0.4 * erode);
      d = min(d, length(p - c) - r);
    }
    d = max(d, -(p.y + 0.5));
    for (int j = 0; j < 4; j++) {
      float fj = float(j);
      vec2 h = vec2(hash12(vec2(vSeed, fj + 11.0)) - 0.5, hash12(vec2(fj + 11.0, vSeed)) - 0.4) * 1.1;
      float hr = erode * (0.25 + 0.3 * hash12(vec2(fj, vSeed + 5.0)));
      if (hr > 0.06) d = max(d, -(length(p - h) - hr));
    }
    return d;
  }
  void main() {
    float grow = vKind > 0.5 ? 1.0 : min(1.0, 0.75 + vA * 3.0);
    float hold = uLife * (0.45 + 0.25 * fract(vSeed * 13.7)) * (vKind > 0.5 ? 1.15 : 1.0);
    float erode = clamp((vA - hold) / (uLife * 0.32), 0.0, 1.0);
    if (erode >= 1.0) discard;
    float d = puff(vP, grow, erode);
    if (d > 0.0) discard;
    float px = fwidth(d);
    float s = max(uResolution.y / 1920.0, 0.35);
    // два тона: свет сверху (луна), тень снизу. Кромка: снизу свет окон (двор), сверху бирюза.
    float lit = step(puff(vP - vec2(-0.06, 0.2), grow, erode), 0.0);
    // тёплый серп по нижнему краю тени, бирюзовый тонкий по верху света
    float warm = step(0.0, puff(vP - vec2(-0.12, -0.16), grow, erode));
    float cool = step(0.0, puff(vP - vec2(0.12, 0.14), grow, erode)) * step(-0.1, vP.y) * lit;
    vec3 col = mix(uShade, uLit, lit);
    col = mix(col, vKind > 0.5 ? uCool : uWarm, warm * (1.0 - lit));
    col = mix(col, uCool, cool * (vKind > 0.5 ? 0.0 : 1.0));
    // контур тушью, толщина гуляет по клубу
    float w = (3.0 + 2.6 * vnoise(vP * 3.0 + vSeed * 9.0 + uBoil)) * s;
    col = mix(col, uInk, step(-w * px, d));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`,ue=`
  uniform vec3 uWarm, uInk;
  uniform float uIn, uOut, uSeed;
  varying vec2 vP;
  ${M}
  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    float j = vnoise(vec2(a * 9.0, uSeed)) - 0.5;
    float inner = uIn * (1.0 + 0.09 * j);
    float outer = uOut * (1.0 + 0.05 * (vnoise(vec2(a * 14.0, uSeed + 4.0)) - 0.5));
    if (r < inner || r > outer) discard;
    // рваное кольцо: полосы по углу, между ними пусто
    if (vnoise(vec2(a * 6.0 + uSeed, 1.7)) < 0.28) discard;
    float ink = step(outer - (outer - inner) * 0.3, r);
    gl_FragColor = vec4(mix(uWarm, uInk, ink), 1.0);
    #include <colorspace_fragment>
  }
`,de=class{group=new g;mat;shockMat;shock;key=NaN;constructor(e){let t=new i(2,2),n=new b;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),n.instanceCount=Q;let r=new Float32Array(156),a=new Float32Array(Q),o=O(e*7919+17);for(let e=0;e<Q;e++){let t=e<X,n=t?e/X:(e-X)/Z;r[e*4]=(n+(o()-.5)*(t?.6:.9)/(t?X:Z))*Math.PI*2,r[e*4+1]=t?.72+.33*o():.08+.3*o(),r[e*4+2]=t?.75+.6*o():1+.5*o(),r[e*4+3]=o()*97+1,a[e]=+!t}n.setAttribute(`aPuff`,new d(r,4)),n.setAttribute(`aKind`,new d(a,1)),this.mat=new l({uniforms:{uAt:{value:new c},uHero:{value:Array.from({length:Y},()=>new c)},uClear:{value:0},uAge:{value:0},uR:{value:9},uSize:{value:1.6},uBoil:{value:0},uLife:{value:q},uResolution:j.uResolution,uLit:A(k.nightHi),uShade:A(k.night),uInk:A(k.ink),uWarm:A(k.window),uCool:A(k.mosaic)},vertexShader:`#define HERO_PTS ${Y}
`+ce,fragmentShader:le});let s=new x(n,this.mat);s.frustumCulled=!1,this.group.add(s);let u=new _(1,96);u.rotateX(-Math.PI/2),this.shockMat=new l({uniforms:{uWarm:A(k.window),uInk:A(k.ink),uIn:{value:.8},uOut:{value:1},uSeed:{value:e%97}},vertexShader:`
        varying vec2 vP;
        void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,fragmentShader:ue,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:2}),this.shock=new x(u,this.shockMat),this.shock.frustumCulled=!1,this.group.add(this.shock)}set(e,t,n,r,i){let{at:a}=e.cue.p,o=this.mat.uniforms;o.uAt.value.set(a[0],a[1],a[2]),o.uAge.value=t,o.uLife.value=r,o.uR.value=i,o.uSize.value=i*.2,o.uBoil.value=Math.floor(n*12+J)%17;let s=t/.2;if(this.shock.visible=s<1,s<1){let e=i*1.3*(.35+.65*(1-2**(-12*t)));this.shock.position.set(a[0],a[1]+.06,a[2]),this.shock.scale.setScalar(e),this.shockMat.uniforms.uIn.value=.9+.07*s,this.shockMat.uniforms.uOut.value=1}}hero(e){let t=this.mat.uniforms,n=e.dragon;if(t.uClear.value=0,!n)return;let r=n.spine.pos,i=r.length/3,a=(e,t)=>e.set(r[t*3],r[t*3+1],r[t*3+2]);t.uHero.value.forEach((e,t)=>a(e,Math.min(i-1,Math.floor(t*.75*(i-1)/6)))),t.uClear.value=Math.max(n.spine.R*9,n.body.headRadius()*3)}dispose(){this.group.traverse(e=>{e instanceof x&&e.geometry.dispose()}),this.mat.dispose(),this.shockMat.dispose()}};function $(e,t={}){let n=O(e*2654435+101),r=t.kinks??9+Math.floor(n()*4),i=t.spread??1,a=t.width??.028,o=[],s=[{x:0,y:1,w:a*.55,t:0}],c=0,l=n()<.5?-1:1;for(let e=1;e<=r;e++){n()<.72&&(l=-l),c+=l*(.025+.075*n())*i;let t=e===r?0:1-e/r+(n()-.5)*(.5/r),o=e===r?.45:.6+.8*n();s.push({x:c,y:t,w:a*o*(e<3?1.15:1),t:e/r})}let u=s[r].x;s.forEach((e,t)=>e.x-=u*t/r);for(let e=0;e<r;e++)o.push({a:s[e],b:s[e+1],br:0});let d=(e,t,r,s,c)=>{let l=e;for(let u=0;u<r;u++){let f={x:l.x+t*(.04+.07*n())*i*(u%2==0?1:.3),y:l.y-(.045+.06*n()),w:s*(1-(u+1)/(r+1))+a*.08,t:e.t+.25*(u+1)/r};o.push({a:l,b:f,br:1}),c===0&&(u===1||u===3)&&n()<.65&&d(f,n()<.7?t:-t,2+Math.floor(n()*2),f.w*.8,1),l=f}},p=t.branches??5+Math.floor(n()*3),h=n()<.5?-1:1;for(let e=0;e<p;e++){let t=1+Math.floor((e+n()*.8)/p*(r-2)),i=s[Math.min(t,r-2)];h=n()<.75?-h:h;let a=3+Math.floor(n()*3)+(t<r/2?2:0);d({...i,w:i.w*.75},h,a,i.w*.72,0)}let g=o.length,_=new Float32Array(g*8),v=new Float32Array(g*8),y=new Float32Array(g*4),b=new Float32Array(g*4),x=new Float32Array(g*4),S=new Float32Array(g*4),C=new Float32Array(g*12),w=[];o.forEach((e,t)=>{let r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i)||1;r/=a,i/=a;let o=[[e.a.x-r*e.a.w*.6,e.a.y-i*e.a.w*.6,e.a.w],[e.b.x+r*e.b.w*.6,e.b.y+i*e.b.w*.6,e.b.w]],s=n();for(let n=0;n<2;n++)for(let a=0;a<2;a++){let c=t*4+n*2+a,l=a===0?1:-1;_[c*2]=o[n][0],_[c*2+1]=o[n][1],v[c*2]=-i*l,v[c*2+1]=r*l,y[c]=o[n][2],b[c]=e.a.t,x[c]=e.br,S[c]=s,C[c*3]=o[n][0],C[c*3+1]=o[n][1]}let c=t*4;w.push(c,c+1,c+2,c+1,c+3,c+2)});let T=new f;return T.setAttribute(`position`,new m(C,3)),T.setAttribute(`aC`,new m(_,2)),T.setAttribute(`aN`,new m(v,2)),T.setAttribute(`aW`,new m(y,1)),T.setAttribute(`aT`,new m(b,1)),T.setAttribute(`aBr`,new m(x,1)),T.setAttribute(`aH`,new m(S,1)),T.setIndex(w),T}var et=`
  attribute vec2 aC, aN;
  attribute float aW, aT, aBr, aH;
  uniform float uGrow, uBranches, uBreak, uWidth, uCore, uPoseTime;
  varying float vH;
  float h1(float x) { return fract(sin(x * 91.7 + 3.1) * 43758.5453); }
  void main() {
    bool hide = aT > uGrow + 1e-4 || (aBr > 0.5 && uBranches < 0.5) || aH < uBreak;
    // ядро уже контура на разную долю по отрезкам: тушь вокруг белого то толще, то тоньше
    float core = uCore > 0.5 ? 0.38 + 0.3 * h1(aH * 31.0 + floor(uPoseTime * 12.0)) : 1.0;
    vec2 p = aC + aN * aW * uWidth * core;
    vH = aH;
    gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
  }
`,tt=class{group=new g;geo;ink;core;uni={uGrow:{value:1},uBranches:{value:1},uBreak:{value:0},uWidth:{value:1},uPoseTime:j.uPoseTime};at=new c;frac=.45;near=new c;useNear=!1;mirror=!1;from=`top`;lean=0;key=NaN;m=new o;ax=new c;ay=new c;az=new c;pos=new c;constructor(e,t={}){this.geo=$(e,t);let n=(e,t,n)=>{let r=new l({uniforms:{...this.uni,uCore:{value:+!!t},uColor:A(e)},vertexShader:et,fragmentShader:`
          uniform vec3 uColor;
          varying float vH;
          void main() {
            gl_FragColor = vec4(uColor, 1.0);
            #include <colorspace_fragment>
          }
        `,depthWrite:!1,side:2}),i=new x(this.geo,r);return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.renderOrder=n,i.onBeforeRender=(e,t,n)=>this.place(n,i),i};this.ink=n(k.ink,!1,20),this.core=n(k.lightning,!0,21),this.group.add(this.ink,this.core)}rebuild(e,t={}){this.geo.dispose(),this.geo=$(e,t),this.ink.geometry=this.geo,this.core.geometry=this.geo}setFrame(e,t){let n=this.uni;this.group.visible=e>=0&&e<6,n.uGrow.value=e<=0?.55:1,n.uBranches.value=+(e<=2),n.uWidth.value=(e>=4?.7:1)*(.6+.4*t),n.uBreak.value=e>=5?.55:0}place(e,t){let n=e,r=Math.max(1,n.position.distanceTo(this.at)),i=this.useNear?Math.min(r,Math.max(1,n.position.distanceTo(this.near)*1.3)):r;this.pos.copy(this.at).sub(n.position).multiplyScalar(i/r).add(n.position);let a=2*i*Math.tan((n.fov??60)*Math.PI/360)*this.frac;this.az.set(n.position.x-this.pos.x,0,n.position.z-this.pos.z),this.az.lengthSq()<1e-6&&this.az.set(0,0,1),this.az.normalize(),this.ax.set(0,1,0).cross(this.az).normalize();let o=Math.cos(this.lean),s=Math.sin(this.lean);this.ay.set(this.ax.x*s,o,this.ax.z*s).multiplyScalar(a),this.ax.set(this.ax.x*o,-s,this.ax.z*o).multiplyScalar(this.mirror?-a:a),this.m.makeBasis(this.ax,this.ay,this.az),this.from===`top`?this.m.setPosition(this.pos.x-this.ay.x,this.pos.y-this.ay.y,this.pos.z-this.ay.z):this.m.setPosition(this.pos),t.matrixWorld.copy(this.m)}dispose(){this.geo.dispose(),this.ink.material.dispose(),this.core.material.dispose()}};function nt(e,t){return Math.floor((e-t)*24+J)}var rt=class{name=`sky`;group=new g;slot;seed;dust=[];bolts=[];constructor(e,t){this.slot=e,this.seed=t;for(let e=0;e<2;e++){let n=new de(t+e*31);n.group.visible=!1,this.dust.push(n),this.group.add(n.group)}for(let e=0;e<4;e++){let n=new tt(t*131+e*977+5);n.group.visible=!1,this.bolts.push(n),this.group.add(n.group)}}update(e){let t=e.timeline,n=e=>e.cue.dur>0?Math.max(ae,e.cue.dur):q,r=t.cues.filter(e=>e.type===`dragon.pull`),i=e=>{let t=e.cue.at;for(let n of r)n.at<=e.cue.at+J&&e.cue.at-n.at<=.500001&&(t=Math.min(t,n.at));return t},a=t.cues.filter(e=>e.type===`fx.dust`).map(e=>({cue:e,local:0,progress:0})).filter(t=>i(t)<=e.t+J&&e.t-i(t)<n(t)+(t.cue.at-i(t))),o=a.length?this.bodyUnit():0;this.dust.forEach((t,r)=>{let s=a[a.length-1-r];if(t.group.visible=!!s,!s)return;let c=Math.min(se,Math.max(oe,o*1.1))*(.6+.4*s.cue.p.power),l=Math.floor(e.t*e.fps+J)/e.fps;t.set(s,Math.max(0,l-i(s)+J),l,n(s)+(s.cue.at-i(s)),c),t.hero(this.slot)});let s=this.lightningCues(t),c=new Set;for(let t=s.length-1;t>=0;t--){let n=s[t];if(n.at>e.t+J||e.t-n.at>=.3333333333333333)continue;let r=t%this.bolts.length;if(c.has(r))continue;c.add(r);let i=this.bolts[r],a={cue:n},o=Math.round(n.at*24);i.mirror=(o+t)%2==1,i.lean=((this.seed*7+o*13)%9-4)/4*.12,i.at.set(a.cue.p.at[0],a.cue.p.at[1],a.cue.p.at[2]),i.frac=.28+.14*Math.min(1,a.cue.p.power);let l=this.slot.dragon;i.useNear=!!l,l&&l.body.headPoint(i.near),i.setFrame(nt(e.t,a.cue.at),a.cue.p.power)}this.bolts.forEach((e,t)=>{c.has(t)||(e.group.visible=!1)})}boltCache=null;lightningCues(e){if(this.boltCache?.cues!==e.cues){let t=e.cues.filter(e=>e.type===`fx.lightning`);t.sort((e,t)=>e.at-t.at),this.boltCache={cues:e.cues,list:t}}return this.boltCache.list}bodyUnit(){let e=this.slot.dragon?.spine.pos;if(!e)return 5;let t=0;for(let n=3;n<e.length;n+=3)t+=Math.hypot(e[n]-e[n-3],e[n+1]-e[n-2],e[n+2]-e[n-1]);return t}probe=()=>({dust:this.dust.filter(e=>e.group.visible).length,bolts:this.bolts.filter(e=>e.group.visible).length});dispose(){this.dust.forEach(e=>e.dispose()),this.bolts.forEach(e=>e.dispose())}};export{re as n,ne as r,rt as t};