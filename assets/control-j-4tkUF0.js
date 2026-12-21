import{l as e}from"./index-BFpLM6Nl.js";import{t}from"./palette-D_KySBiw.js";import{n}from"./steer-CoCekdgR.js";var r=.25,i=.12,a=.03,o=.18,s=`
.tw-redraw {
  position: fixed;
  top: max(10px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  z-index: 10;
  height: 44px; padding: 0 16px 0 12px; margin: 0;
  display: none; align-items: center; gap: 8px;
  border-radius: 22px;
  border: 2px solid ${t.paper};
  background: ${t.night};
  color: ${t.paper};
  font: 700 14px/1 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  letter-spacing: 0.01em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.tw-redraw[data-on='1'] { display: inline-flex; }
.tw-redraw:focus { outline: none; }
.tw-redraw:focus-visible { outline: 3px solid ${t.mosaic}; outline-offset: 3px; }
.tw-redraw:active { transform: translateY(1px); }
.tw-redraw svg { width: 20px; height: 20px; display: block; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
`,c=`
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M3 17c2.5-3 4.5-3 6.5 0s4 3 6.5 0"/>
  <path d="M14.5 9.5l5-5 2 2-5 5-2.6.6z"/>
</svg>`,l=class{name=`control`;button;firstInput=1/0;o;fingers=new Map;hover=null;keys=new Set;idle=1/0;on=!1;constructor(t){if(this.o=t,!document.getElementById(`tw-redraw-css`)){let e=document.createElement(`style`);e.id=`tw-redraw-css`,e.textContent=s,document.head.appendChild(e)}let n=document.createElement(`button`);n.type=`button`,n.className=`tw-redraw`,n.innerHTML=`${c}<span>${e.control.redraw}</span>`,n.title=e.control.keys,n.dataset.on=`0`,n.addEventListener(`click`,()=>{t.onRedraw(),n.dataset.on=this.o.showRedraw()?`1`:`0`}),document.body.appendChild(n),this.button=n;let r=t.layer;r.addEventListener(`pointerdown`,this.down),r.addEventListener(`pointermove`,this.move),r.addEventListener(`pointerup`,this.up),r.addEventListener(`pointercancel`,this.up),r.addEventListener(`pointerleave`,this.leave),window.addEventListener(`keydown`,this.key),window.addEventListener(`keyup`,this.key),window.addEventListener(`blur`,this.blur)}rearm(){this.firstInput=1/0,this.fingers.clear(),this.keys.clear(),this.hover=null,this.idle=1/0,n.x=0,n.y=0,n.dash=!1,n.active=!1}snapshot(){return{...n,firstInput:this.firstInput,redraw:this.button.dataset.on===`1`}}touched(){this.idle=0,this.firstInput===1/0&&(this.firstInput=this.o.now())}down=e=>{if(!this.on)return;let t=e.pointerType===`mouse`;if(!(t&&e.button!==0)){this.fingers.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,held:0,dragged:!1,mouse:t});try{this.o.layer.setPointerCapture(e.pointerId)}catch{}this.touched()}};move=e=>{if(!this.on)return;let t=this.fingers.get(e.pointerId);if(e.pointerType===`mouse`&&(this.hover={x:e.clientX,y:e.clientY},this.touched()),!t)return;t.x=e.clientX,t.y=e.clientY;let n=Math.min(window.innerWidth,window.innerHeight);!t.dragged&&Math.hypot(t.x-t.x0,t.y-t.y0)>a*n&&(t.dragged=!0);let r=o*n,i=t.x-t.x0,s=t.y-t.y0,c=Math.hypot(i,s);!t.mouse&&c>r&&(t.x0=t.x-i/c*r,t.y0=t.y-s/c*r),this.touched()};up=e=>{this.fingers.delete(e.pointerId)&&(this.idle=0)};leave=e=>{e.pointerType===`mouse`&&!this.fingers.has(e.pointerId)&&(this.hover=null)};key=e=>{let t=e.key===` `||e.code===`Space`?`Space`:e.key;if(![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`].includes(t))return;let n=e.target;(!n||n.tagName!==`BUTTON`&&n.tagName!==`INPUT`&&n.tagName!==`TEXTAREA`)&&this.on&&(e.preventDefault(),e.type===`keydown`?(this.keys.add(t),this.touched()):(this.keys.delete(t),this.idle=0))};blur=()=>{this.keys.clear(),this.fingers.clear()};update(e){let t=this.on;if(this.on=this.o.enabled(),this.button.dataset.on=this.o.showRedraw()?`1`:`0`,!this.on){t&&this.rearm();return}let i=Math.min(e.dt,.1),a=0,s=0,c=!1,l=window.innerWidth,d=window.innerHeight,f=Math.min(l,d),p=this.fingers.values().next().value;for(let e of this.fingers.values())e.held+=i;if(p?(p.mouse?(a=(p.x-l/2)/(.42*l),s=-(p.y-d/2)/(.42*d),c=p.held>=r):(a=(p.x-p.x0)/(o*f),s=-(p.y-p.y0)/(o*f),c=!p.dragged&&p.held>=.25),this.fingers.size>=2&&(c=!0)):this.hover&&(a=(this.hover.x-l/2)/(.42*l),s=-(this.hover.y-d/2)/(.42*d)),this.keys.size>0){let e=+!!this.keys.has(`ArrowRight`)-!!this.keys.has(`ArrowLeft`),t=+!!this.keys.has(`ArrowUp`)-!!this.keys.has(`ArrowDown`);(e!==0||t!==0)&&(a=e,s=t),this.keys.has(`Space`)&&(c=!0)}let m=this.fingers.size>0||this.keys.size>0;m||(this.idle+=i);let h=m||this.idle<.6;h||(s=a=0,c=!1);let g=1-Math.exp(-i*(h?16:6));n.x+=(u(a)-n.x)*g,n.y+=(u(s)-n.y)*g,n.dash=c,n.active=h}dispose(){let e=this.o.layer;e.removeEventListener(`pointerdown`,this.down),e.removeEventListener(`pointermove`,this.move),e.removeEventListener(`pointerup`,this.up),e.removeEventListener(`pointercancel`,this.up),e.removeEventListener(`pointerleave`,this.leave),window.removeEventListener(`keydown`,this.key),window.removeEventListener(`keyup`,this.key),window.removeEventListener(`blur`,this.blur),this.button.remove()}};function u(e){let t=Math.min(1,Math.abs(e));return t<=i?0:Math.sign(e)*(t-i)/.88}export{l as FlightControl};