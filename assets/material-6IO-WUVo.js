import{Ct as e,bt as t,dt as n,ft as r,pt as i,ut as a}from"./sheet-C5WF-xOS.js";import{H as o,I as s}from"./three-Vg7pES2_.js";var c=[`sleep`,`surprise`,`angry`,`happy`,`breath`],l=e=>({eye:.9,arc:0,slant:0,pupil:1,round:0,white:0,browY:0,browTilt:0,jaw:0,smile:0,pitch:0,roll:0,mane:.3,whisk:0,nostril:.3,rate:.5,shake:0,ear:0,earOut:0,earLen:1,...e}),u=.22,d={sleep:l({eye:0,arc:-1,browY:-.04,browTilt:-.4,smile:.3,pitch:-.3,roll:.08,mane:0,whisk:-.9,nostril:.2,rate:.32,ear:-.25,earOut:0}),surprise:l({eye:1.3,slant:-.12,pupil:.5,round:1,white:1,browY:.26,browTilt:-.32,jaw:.5,pitch:.24,mane:1,whisk:1,nostril:.7,rate:0,ear:.6,earOut:.2}),angry:l({eye:.62,slant:.5,pupil:.45,browY:-.1,browTilt:.6,jaw:.62,smile:-1,pitch:-.14,mane:1,whisk:.35,nostril:1,rate:1.1,shake:1,ear:-.7,earOut:.3,earLen:.62}),happy:l({eye:0,arc:1,browY:.3,browTilt:-.2,jaw:0,smile:1,pitch:.06,roll:-.2,mane:.55,whisk:1.1,nostril:.35,rate:.9,ear:.25,earOut:.3,earLen:.85}),breath:l({eye:.88,slant:.08,pupil:.85,smile:.2,mane:.35,whisk:.1,nostril:.4,rate:.6,ear:0,earOut:.08})},f={...d.happy,eye:.95,arc:0,slant:-.02,pupil:.95,browY:.16,browTilt:-.12,roll:-.12},p=e=>e===`happy`?f:d[e],m=e=>!!e&&c.includes(e),h=Object.keys(d.sleep);function g(e,t){for(let n of h)e[n]=t[n];return e}function _(e,t,n,r){for(let i of h)e[i]=t[i]+(n[i]-t[i])*r;return e}var v=e=>{let t=Math.sin(e*91.3+17.1)*43758.5453;return t-Math.floor(t)},y={phase:0,b:0,cycle:0};function b(e,t){let n=e*Math.max(.05,t)+.72,r=Math.floor(n),i=n-r;return y.phase=i,y.b=i<.6?Math.sin(i/.6*Math.PI*.5):Math.cos((i-.6)/.4*Math.PI*.5),y.cycle=r,y}var x=2/12,S=2.6,C=e=>(e+.9)%S<.16666566666666666;function w(e,t){return e.length?n=>{let r=e.findLastIndex(e=>e.from<=n+1e-6),i=e[r];if(!i?.far)return!1;let a=e[r+1]?.from??1/0,o=i.from+Math.min(1.2,.5*(a-i.from));if(a-i.from<1||n<o-1e-6)return!1;let s=(n-o+1e-6)%S,c=n-s;return s<.16666566666666666&&c+x<=a-.3&&!t.some(([e,t])=>c+x>e&&c<t)}:C}function T(e,n,r,i,a,o=C){g(e,n);let s=b(r,n.rate);if(e.nostril=Math.min(1,n.nostril+.5*s.b*Math.min(1,n.rate*2)),(a===`breath`||a===`sleep`)&&(e.jaw=n.jaw+.08*(1-s.b)*(a===`breath`?1:.3),e.pitch=n.pitch+.07*s.b),a===`surprise`&&i<.5){let r=t(Math.min(1,i/.25),3);e.pitch=n.pitch*r,e.eye=n.eye+.18*(1-Math.min(1,i/.3))}if(a===`happy`&&(e.pitch=n.pitch+.08*Math.sin(r*Math.PI*2*1.4)),n.shake>0){let t=Math.floor(r*12+1e-6);e.roll=n.roll+(v(t)-.5)*.06*n.shake,e.pitch+=(v(t+77)-.5)*.05*n.shake,e.jaw=n.jaw+.12*s.b}return e.eye>.3&&a!==`surprise`&&o(r)&&(e.eye=0,e.arc=-1),e}function E(n,r,i,a,o){let s=0;for(;s+1<i.length&&i[s+1].at<=a+1e-6;)s++;let c=i[s],l=Math.max(0,a-c.at);T(n,p(c.e),a,l,c.e,o);let u=c.dur??.25;if(s>0&&l<u-1e-6){let c=i[s-1];T(r,p(c.e),a,a-c.at,c.e,o);let d=l/u,f=r.jaw+(n.jaw-r.jaw)*t(d,2.5),m=r.eye+(n.eye-r.eye)*t(d,1.5);_(n,r,n,e(d)),n.jaw=Math.max(0,f),n.eye=Math.max(0,m)}return c.e}var D={uNightAll:{value:0},uNightBelow:{value:1},uPlain:{value:0},uNightLine:n(i.mosaic),uLineK:{value:1},uHeadR:{value:.15}},O=`
uniform float uNightAll,uNightBelow;float nightAt(float y){return max(uNightAll,uNightBelow*(1.0-smoothstep(-0.32,-0.02,y)));}
`,k=`
float smearCut(vec2 brush,float smear,float bodyLen,float around){if(smear<=0.0)return 0.0;float sAl=brush.x/max(bodyLen,1e-3);float lane=floor(brush.y*around*11.0);float r=hash12(vec2(lane,7.31));float k=clamp((smear-1.0)/0.8,0.0,1.0);float end=mix(1.02,mix(0.18,0.9,r*r),k);end+=(hash12(vec2(lane,floor(sAl*40.0)))-0.5)*0.03;return step(end,sAl);}
`,A=`
float starSd(vec2 p,float r){vec2 a=abs(p);float sq=max(a.x,a.y)-r;float dm=(a.x+a.y)*0.70710678-r;return min(sq,dm);}float starLattice(vec2 uv,float w){vec2 c=fract(uv)-0.5;float d=abs(starSd(c,0.3));vec2 k=fract(uv+0.5)-0.5;d=min(d,abs(starSd(k,0.12)));float fw=max(fwidth(uv.x),fwidth(uv.y));return 1.0-smoothstep(w*fw*0.5,w*fw*0.5+fw,d);}float starVis(vec2 uv,float on){float fw=max(fwidth(uv.x),fwidth(uv.y));return on*step(fw,0.06);}float starFar(float ndl,float th,float along,float boil){float fe=max(fwidth(ndl),1e-4);float wv=0.5+0.8*vnoise(vec2(along*5.0,3.1+boil*0.11));float line=1.0-smoothstep(wv*fe,(wv+0.8)*fe,abs(ndl-th));float brk=step(0.4,vnoise(vec2(along*4.0+boil*0.07,th*9.0)));return line*brk*(1.0-smoothstep(0.075,0.1,fe));}float hatchLines(float a,float b,float spacing,float wpx){float u=a/spacing;float fw=max(fwidth(u),1e-4);float d=abs(fract(u)-0.5);float line=1.0-smoothstep(wpx*fw*0.5,wpx*fw*0.5+fw,d);float brk=step(0.58,vnoise(vec2(b/spacing*0.35,floor(u)*1.73)));float fade=1.0-smoothstep(0.17,0.26,fw);return line*brk*fade;}
`;function j(e={}){let t={};return e.inkAttr&&(t.INK_ATTR=``),e.star&&(t.STAR=``),e.hatch&&(t.HATCH=``),e.under&&(t.UNDER=``),e.scutes&&(t.SCUTES=``),e.hatchAlong&&(t.HATCH_ALONG=``),e.plate&&(t.PLATE=``),e.nape&&(t.NAPE=``),e.rim&&(t.RIM_DAY=``),new s({defines:t,uniforms:{uLit:n(e.lit??i.nightHi),uNightLit:n(e.nightLit??e.lit??i.nightHi),uShade:n(e.shade??i.ink),uRim:n(e.rim??i.mosaic),uInk:n(i.ink),uRimStrength:{value:e.rimStrength??1},uStep:{value:e.step??.15},uInkGrain:{value:e.inkGrain??.4},uFlat:{value:0},uCell:{value:.1},uAround:{value:1},uHatch:{value:e.hatch??0},uSmear:{value:0},uBodyLen:{value:1},uStarOn:{value:1},uBand:{value:new o},uResolution:r.uResolution,uLine:n(i.paper),uLineNight:n(i.mosaic),uKeyDir:r.uKeyDir,uPoseTime:r.uPoseTime,uNightAll:D.uNightAll,uNightBelow:D.uNightBelow,uPlain:D.uPlain,uBelly:n(i.nightHi)},vertexShader:`
#ifdef INK_ATTR
attribute float aInk;attribute vec2 aBrush;
#endif
#ifdef STAR
attribute vec3 aAxis;attribute float aBelly;varying vec3 vAxis;varying float vBelly;
#endif
uniform float uFlat;varying vec3 vNormalV;varying vec3 vPosV;varying vec3 vPosW;varying vec3 vPosO;varying float vInk;varying vec2 vBrush;void main(){vec4 p=vec4(position,1.0);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 w=modelMatrix*p;vec4 mv=viewMatrix*w;vPosV=mv.xyz;vPosW=w.xyz;vPosO=position;vNormalV=normalize(normalMatrix*n);
#ifdef INK_ATTR
vInk=aInk;vBrush=aBrush;
#else
vInk=uFlat;vBrush=vec2(position.z,position.y);
#endif
#ifdef STAR
vAxis=aAxis;vBelly=aBelly;
#endif
gl_Position=projectionMatrix*mv;}
`,fragmentShader:`
#ifdef STAR
varying vec3 vAxis;varying float vBelly;uniform vec3 uBelly;
#endif
uniform float uPlain;uniform vec3 uLit,uNightLit,uShade,uRim,uInk,uKeyDir;uniform vec3 uLine,uLineNight;uniform float uRimStrength,uStep,uInkGrain,uPoseTime,uCell,uHatch,uAround,uSmear,uBodyLen,uStarOn;uniform vec2 uResolution,uBand;varying vec3 vNormalV;varying vec3 vPosV;varying vec3 vPosW;varying vec3 vPosO;varying float vInk;varying vec2 vBrush;
${a}
${O}
${A}
${k}
void main(){vec3 N=normalize(vNormalV);if(!gl_FrontFacing)N=-N;vec3 V=normalize(-vPosV);vec3 L=normalize((viewMatrix*vec4(uKeyDir,0.0)).xyz);float boil=floor(uPoseTime*12.0);float night=nightAt(vPosW.y);vec2 bz=vec2(vBrush.x,vBrush.y*uAround);float ndl=dot(N,L);float jag=(vnoise(vec2(bz.x*2.2+boil*0.31,bz.y*9.0))-0.5)*0.34;float e=ndl+jag;float aa=fwidth(e)*0.75;float lit=smoothstep(uStep-aa,uStep+aa,e);vec3 litCol=mix(uLit,uNightLit,step(0.5,night));vec3 col=mix(uShade,litCol,lit);float g=vnoise(vec2(bz.x*3.0+boil*1.7,bz.y*34.0));float grain=step(0.72,g)*uInkGrain*(1.0-lit);col=mix(col,litCol,grain);float lines=0.0;
#ifdef STAR
vec2 suv=vec2(vBrush.x,vBrush.y)/uCell;float kl=smoothstep(uStep+0.2,uStep+0.62,e);float lat=starLattice(suv,mix(1.0,2.2,kl))*smoothstep(0.0,0.3,kl);lat*=step(0.45,vnoise(suv*0.4+boil*0.13));float lightK=smoothstep(uStep+0.4,uStep+0.9,e);vec2 hb=vec2(vBrush.x*uAround*6.2832*0.22,bz.y*38.0);float hn=vnoise(hb+vec2(boil*0.37,0.0))*0.7+vnoise(hb*vec2(2.3,1.7)+13.1+boil*0.11)*0.3;float hairs=step(1.0-0.36*lightK,hn)*step(0.02,lightK);hairs*=step(fwidth(hb.y),0.5);lines=max(hairs,lat*starVis(suv,uStarOn));
#endif
#ifdef INK_ATTR
float smearLines=0.0;if(uSmear>0.0){lines=0.0;smearLines=hatchLines(bz.y,bz.x,1.0/6.0,1.6)*step(0.35,vnoise(vec2(bz.y*6.0,bz.x*0.5)))*smoothstep(-0.2,0.2,e);}
#endif
vec3 Nw=N*mat3(viewMatrix);
#ifdef HATCH
#ifdef HATCH_ALONG
lines=max(lines,hatchLines(vPosO.x,vPosO.z,uHatch,0.9)*smoothstep(0.5,0.65,Nw.y));
#else
lines=max(lines,hatchLines(vBrush.y,vBrush.x,uHatch,0.9)*smoothstep(0.5,0.65,Nw.y));
#endif
#endif
vec3 lineCol=mix(uLine,uLineNight,step(0.5,night));float hi=smoothstep(uStep+0.18-aa,uStep+0.18+aa,e);
#ifdef STAR
float bellyE=vBelly-0.46+0.16*(vnoise(vec2(bz.x*3.0,5.7))-0.5);float belly=smoothstep(-fwidth(bellyE),fwidth(bellyE),bellyE)*(1.0-uPlain);float su=vBrush.x*uAround*6.2832/0.9+0.35*vBelly;float sf=max(fwidth(su),1e-4);float scute=(1.0-smoothstep(0.7*sf,1.7*sf,abs(fract(su)-0.5)))*(1.0-smoothstep(0.16,0.22,sf));col=mix(col,mix(uShade,uBelly,step(0.5,night)),belly);col=mix(col,uShade,belly*scute*step(0.5,night)*step(0.7,vBelly+0.3*vnoise(vec2(floor(su)*3.7,1.3))));lines*=(1.0-belly)*step(3.4,vBrush.x*uAround*6.2832);
#endif
lines*=1.0-uPlain;col=mix(col,lineCol,lines*hi);
#ifdef PLATE
float pd=abs(starSd(vPosO.xz,0.22));float pfw=max(fwidth(vPosO.x),fwidth(vPosO.z));float pl=1.0-smoothstep(0.6*pfw,1.6*pfw,pd);pl*=step(0.095,vPosO.y)*step(pfw,0.07);pl*=step(0.3,vnoise(vec2(atan(vPosO.z,vPosO.x)*3.0,boil*0.7+vPosW.x*5.0)));col=mix(col,lineCol,pl);
#endif
#ifdef INK_ATTR
col=mix(col,lineCol,smearLines);
#endif
float down=smoothstep(-0.1,-0.6,Nw.y);
#ifdef SCUTES
float zu=(vPosO.z+0.9*vPosO.x*vPosO.x)/0.32;float zf=max(fwidth(zu),1e-4);float sline=1.0-smoothstep(0.5*zf,1.4*zf,abs(fract(zu)-0.5));sline*=step(0.38,vnoise(vec2(vPosO.x*9.0,floor(zu)*3.1+boil*0.13)));float slen=0.1+0.2*fract(sin(floor(zu)*78.233)*43758.5453);sline*=step(abs(vPosO.x),slen);sline*=step(0.3,vPosO.z);float sc=sline*smoothstep(-0.7,-0.85,Nw.y)*step(vPosO.z,1.15)*smoothstep(0.35,0.55,dot(N,V))*(1.0-smoothstep(0.17,0.26,zf));col=mix(col,lineCol,sc);
#endif
float fres=1.0-max(dot(N,V),0.0);
#ifdef STAR
vec3 Ax=(viewMatrix*vec4(vAxis,0.0)).xyz;float al=length(Ax)>0.5?abs(dot(normalize(Ax),V)):0.0;if(al>0.4){vec3 Vp=V-normalize(Ax)*dot(normalize(Ax),V);float side=1.0-max(dot(N,Vp/max(length(Vp),1e-3)),0.0);fres=mix(fres,side,smoothstep(0.45,0.75,al));}
#endif
float back=max(dot(-V,L),0.0)*0.3+0.7;float rimRaw=fres*mix(back,1.0,night);float ra=fwidth(rimRaw)*0.75;float th=mix(0.72,0.56,night);
#ifdef UNDER
th+=0.26*down;
#endif
float rim=smoothstep(th-ra,th+ra,rimRaw)*uRimStrength;
#ifdef NAPE
rim*=step(-0.3+0.24*vnoise(vec2(vPosO.y*6.0+boil*0.21,vPosO.x*5.0)),vPosO.z);
#endif
rim*=1.0-uPlain;
#ifndef RIM_DAY
rim*=step(0.5,night);
#endif
col=mix(col,uRim,rim);
#ifdef STAR
if(uBand.y>uBand.x){float ba=vBrush.x+(vnoise(vec2(bz.y*14.0,boil*0.7))-0.5)*uCell*1.2;vec2 buv=vec2(vBrush.x,vBrush.y)/(uCell*1.7);float bs=starSd(fract(buv)-0.5,0.27);float bf=max(fwidth(buv.x),fwidth(buv.y));float star=1.0-smoothstep(-bf,bf,bs);col=mix(col,mix(uLine,uShade,star),step(uBand.x,ba)*step(ba,uBand.y));}
#endif
#ifdef INK_ATTR
float nz=vnoise(vec2(bz.x*1.6+boil*0.21,bz.y*26.0))*0.75+vnoise(vec2(bz.x*7.0,bz.y*60.0))*0.25;
#else
float nz=vnoise(vec2(dot(vPosW.xz,vec2(0.7,0.7))*3.0,vPosW.y*40.0)+boil*0.21);
#endif
float m=step(nz,vInk*1.1-0.05);col=mix(col,uInk,m);
#ifdef INK_ATTR
if(smearCut(vBrush,uSmear,uBodyLen,uAround)>0.5)discard;
#endif
gl_FragColor=vec4(col,1.0);
#include <colorspace_fragment>
}
`})}function M(e={}){return new s({side:1,defines:{...e.inkAttr&&{INK_ATTR:``},...e.nape&&{NAPE:``},...e.halo&&{HALO:``}},uniforms:{uColor:n(e.halo?i.paper:i.ink),uHalo:{value:e.halo??0},uBack:{value:e.back??.12},uHeadR:D.uHeadR,uPlain:D.uPlain,uNightColor:D.uNightLine,uLineK:D.uLineK,uWidth:{value:e.widthPx??8},uWidthScale:{value:1},uWobble:{value:e.wobble??.6},uSmear:{value:0},uBodyLen:{value:1},uAround:{value:1},uResolution:r.uResolution,uPoseTime:r.uPoseTime,uNightAll:D.uNightAll,uNightBelow:D.uNightBelow},vertexShader:`
attribute vec3 smoothNormal;
#ifdef INK_ATTR
attribute float aInk;attribute vec2 aBrush;varying vec2 vBrush;
#endif
uniform float uWidth,uWidthScale,uWobble,uPoseTime,uAround,uLineK,uHalo,uBack,uHeadR,uPlain;uniform vec2 uResolution;varying float vNight;
${a}
${O}
void main(){vec4 p=vec4(position,1.0);vec3 sn=smoothNormal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;sn=mat3(instanceMatrix)*sn;
#endif
vec4 mv=modelViewMatrix*p;
#ifdef HALO
mv.z-=uBack*uHeadR;
#endif
vec4 clip=projectionMatrix*mv;vec3 nV=normalize(normalMatrix*sn);vec2 nC=(projectionMatrix*vec4(nV,0.0)).xy;float len=length(nC);nC=len>1e-5?nC/len:vec2(0.0);float boil=floor(uPoseTime*12.0);vec3 wp=(modelMatrix*p).xyz;vNight=nightAt(wp.y);float w=uWidth*uWidthScale*uLineK*(1.0-uWobble*0.5+uWobble*vnoise(wp.xz*3.1+wp.y*2.3+boil*0.37));w*=1.0+0.1*vNight;float full=1.0;
#ifdef NAPE
full=smoothstep(-0.36,-0.08,position.z);w*=full;
#endif
#ifdef INK_ATTR
w*=1.0-aInk;vBrush=aBrush;float alongR=aBrush.x*uAround*6.2832;float rag=vnoise(vec2(alongR*0.9+boil*0.53,3.7));float hair=vnoise(vec2(alongR*5.0+boil*0.71,aBrush.y*uAround*9.0));w*=mix(0.3,1.8,rag*rag*(3.0-2.0*rag))*mix(0.5,1.4,hair);
#endif
float scale=uResolution.y/1920.0;
#ifdef HALO
#ifdef INK_ATTR
full=1.0-aInk;
#endif
w=(w+uHalo*uWidthScale*full)*step(vNight,0.5);
#endif
if(uPlain>0.5)w=min(w,0.13*uHeadR*projectionMatrix[1][1]/clip.w*960.0);clip.xy+=nC*w*scale*2.0/uResolution*clip.w;gl_Position=clip;}
`,fragmentShader:`
uniform vec3 uColor,uNightColor;uniform float uSmear,uBodyLen;uniform float uAround;varying float vNight;
#ifdef INK_ATTR
varying vec2 vBrush;
${a}
${k}
#endif
void main(){
#ifdef INK_ATTR
if(smearCut(vBrush,uSmear,uBodyLen,uAround)>0.5)discard;
#endif
gl_FragColor=vec4(mix(uColor,uNightColor,step(0.5,vNight)),1.0);
#include <colorspace_fragment>
}
`})}var N=`
uniform vec3 uC,uN,uU,uV;uniform float uToCam;varying vec3 vX,vC,vU2,vV2;varying vec2 vS;varying float vFacing;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vec4 cV=modelViewMatrix*vec4(uC,1.0);vec3 nV=normalize(normalMatrix*uN);vec3 uA=mat3(modelViewMatrix)*uU;vec3 vA=mat3(modelViewMatrix)*uV;vec3 toCam=normalize(-cV.xyz);float facing=dot(nV,toCam);vec3 n2=normalize(mix(nV,toCam,uToCam));vec3 u2=normalize(uA-n2*dot(uA,n2));vec3 v2=vA-n2*dot(vA,n2);v2=normalize(v2-u2*dot(v2,u2));vX=mv.xyz;vC=cV.xyz;vU2=u2;vV2=v2;vS=vec2(length(uA),length(vA));vFacing=facing;gl_Position=projectionMatrix*mv;}
`,P=`
uniform vec3 uGarnet,uInk,uPaper;uniform float uHide,uSqueeze;varying vec3 vX,vC,vU2,vV2;varying vec2 vS;varying float vFacing;vec2 stickerP(){vec3 d=vX-vC;vec2 P=vec2(dot(d,normalize(vU2))/vS.x,dot(d,normalize(vV2))/vS.y);P.x/=mix(uSqueeze,1.0,smoothstep(-0.25,0.6,vFacing));return P;}float inside(float d,float fw){return 1.0-smoothstep(-fw,fw,d);}float sdSeg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0);return length(pa-ba*h);}
`;function F(e){return{uC:{value:e.c.clone()},uN:{value:e.n.clone()},uU:{value:e.u.clone()},uV:{value:e.v.clone()},uToCam:{value:.62},uSqueeze:{value:.4},uHide:{value:-.6},uGarnet:n(i.garnet),uInk:n(i.ink),uPaper:n(i.paper)}}var I={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4};function L(e){return new s({...I,uniforms:{...F(e),uOpen:{value:.9},uArc:{value:-1},uSlant:{value:0},uPupil:{value:1},uRound:{value:0},uWhite:{value:0}},vertexShader:N,fragmentShader:`
uniform float uOpen,uArc,uSlant,uPupil,uRound,uWhite;
${P}
const float A=0.4;void main(){if(vFacing<uHide)discard;vec2 P=stickerP();float fw=max(fwidth(P.x),fwidth(P.y))*0.75;float x=P.x/A;vec3 col;if(uOpen<0.06){float k=clamp(uArc*0.5+0.5,0.0,1.0);float hx=max(0.0,1.0-x*x);float ySleep=0.03-0.13*hx;float dSleep=-0.13*(-2.0*x)/A;float r=sqrt(x*x+0.04);float yHappy=0.2-0.3*r;float dHappy=-0.3*(x/r)/A;float y=mix(ySleep,yHappy,k);float slope=mix(dSleep,dHappy,k);float d=abs(P.y-y)/sqrt(1.0+slope*slope);float w=mix(0.052,0.074,k)*pow(hx,0.4)+0.012;if(abs(x)>1.0||d>w+fw)discard;col=mix(uInk,uGarnet,inside(d-(w-0.022),fw));gl_FragColor=vec4(col,1.0);
#include <colorspace_fragment>
return;}float o=uOpen;float hx=pow(max(0.0,1.0-x*x),0.55);float top=o*0.23*hx+0.03*x*o-uSlant*0.25*(1.0-x)*o;float bot=-o*0.19*hx;float dA=max(max(P.y-top,bot-P.y),abs(P.x)-A);float dR=length(P-vec2(0.02,0.0))-0.2*o;float d=mix(dA,dR,uRound);vec2 w0=vec2(A*0.8,mix(top,0.2*o,uRound)*0.6);vec2 w1=vec2(A*1.32,w0.y+0.1-0.12*uSlant);float hw=clamp((P.x-w0.x)/(w1.x-w0.x),0.0,1.0);float dW=sdSeg(P,w0,w1)-mix(0.045,0.006,hw);if(min(d,dW)>fw)discard;float lw=mix(0.028,0.062,smoothstep(-0.04,0.04,P.y));float ink=max(1.0-inside(d+lw,fw),inside(dW,fw));vec2 ic=vec2(0.03,0.0);float ri=mix(0.4,0.105*o,uWhite);float iris=inside(length(P-ic)-ri,fw);float ring=uWhite*(1.0-inside(length(P-ic)-ri+0.022,fw))*iris;col=mix(uPaper,uGarnet,iris);col=mix(col,uInk,ring);vec2 pq=P-ic;float slit=length(pq/vec2(0.026*uPupil+0.008,0.17*min(o,1.0)))-1.0;float circ=length(pq)/max(0.02,0.07*uPupil)-1.0;col=mix(col,uInk,inside(mix(slit,circ,uRound)*0.05,fw));float hl=min(length(P-vec2(0.1,0.07*min(o,1.0)))-0.042,length(P-vec2(-0.06,-0.06*min(o,1.0)))-0.018);col=mix(col,uPaper,inside(hl,fw));col=mix(col,uInk,ink);gl_FragColor=vec4(col,1.0);
#include <colorspace_fragment>
}
`})}function R(e){return new s({...I,polygonOffsetUnits:-8,uniforms:{...F(e),uBrowY:{value:0},uBrowTilt:{value:0}},vertexShader:N,fragmentShader:`
uniform float uBrowY,uBrowTilt;
${P}
const float X0=-0.46;const float X1=0.52;void main(){if(vFacing<uHide)discard;vec2 P=stickerP();float fw=max(fwidth(P.x),fwidth(P.y))*0.75;float s=(P.x-X0)/(X1-X0);if(s<0.0||s>1.0)discard;float m=2.0*s-1.0;float arch=0.07+0.08*max(0.0,-uBrowTilt);float y=uBrowY*0.4+uBrowTilt*0.5*P.x+arch*(1.0-m*m);float slope=uBrowTilt*0.5+arch*(-2.0*m)*2.0/(X1-X0);float d=abs(P.y-y)/sqrt(1.0+slope*slope);float w=0.085*pow(sin(3.14159265*mix(0.14,1.0,s)),0.7)+0.004;if(d>w+fw)discard;vec3 col=mix(uInk,uGarnet,inside(d-(w-0.024),fw));gl_FragColor=vec4(col,1.0);
#include <colorspace_fragment>
}
`})}export{L as a,f as c,w as d,b as f,E as g,T as h,j as i,u as l,m,R as n,c as o,g as p,M as r,d as s,D as t,_ as u};