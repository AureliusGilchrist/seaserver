(()=>{"use strict";var e,t,a,i,o,s={47908(e,t,a){function i(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}let{sin:o,cos:s,pow:n,sqrt:r,exp:h,PI:l,min:f,max:c,floor:d}=Math,x=e=>e<0?0:e>1?1:e,p=e=>{let t=x(e);return t*t*(3-2*t)},u=e=>t=>1-n(1-t,e),m=[{id:"sine",name:"Sine",hint:"Barely there, very soft",long:1,out:e=>o(e*l/2)},{id:"quad",name:"Quad",hint:"Soft, a little quicker",long:1,out:u(2)},{id:"cubic",name:"Cubic",hint:"Quick, then settles",long:1,out:u(3)},{id:"quint",name:"Quint",hint:"Fast, with a long glide",long:1.15,out:u(5)},{id:"expo",name:"Expo",hint:"Shoots off, then creeps in",long:1.25,out:e=>(1-n(2,-10*e))/(1-n(2,-10))},{id:"circ",name:"Circ",hint:"Round, like a thrown arc",long:1.1,out:e=>r(c(0,1-(e-1)*(e-1)))},{id:"back",name:"Back",hint:"Goes a bit too far and comes back",silly:!0,long:1.3,out:e=>1+3.2*n(e-1,3)+2.2*n(e-1,2)},{id:"elastic",name:"Elastic",hint:"Snaps past like a rubber cord and quivers",silly:!0,long:2.2,out:e=>e<=0?0:e>=1?1:n(2,-10*e)*o(2*l/3*(10*e-.75))+1},{id:"bounce",name:"Bounce",hint:"Drops like a ball and bounces",silly:!0,long:2,out:function(e){return e<.36363636363636365?7.5625*e*e:e<.7272727272727273?7.5625*(e-.5454545454545454)*(e-.5454545454545454)+.75:e<.9090909090909091?7.5625*(e-.8181818181818182)*(e-.8181818181818182)+.9375:7.5625*(e-.9545454545454546)*(e-.9545454545454546)+.984375}},{id:"spring",name:"Spring",hint:"Swings past twice, then rests",silly:!0,long:1.9,out:e=>1-h(-4.2*e)*s(4*l*e)*(1-n(e,4))},{id:"jelly",name:"Jelly",hint:"Wobbles on and on",silly:!0,long:2.6,out:e=>p(e/.16)*(1+.34*o(c(0,e-.08)/.92*5*l)*n(1-e,1.2))},{id:"rubber",name:"Rubber band",hint:"Stretches far out and is pulled back slowly",silly:!0,long:1.7,out:e=>u(3)(f(1,e/.5))+.42*n(o(l*x((e-.12)/.88)),2)},{id:"steps",name:"Stop motion",hint:"Moves in eight small jumps",silly:!0,long:1.4,out:e=>{let t=8*e,a=d(t);return f(1,(a+p((t-a)/.22))/8)}},{id:"hiccup",name:"Hiccup",hint:"Stumbles back three times on the way",silly:!0,long:1.8,out:e=>u(2)(e)-.26*n(c(0,o(6*l*e-1.1)),2)*(1-e*e)},{id:"yoyo",name:"Yo-yo",hint:"There, half way back, and there again",silly:!0,long:2.1,out:e=>e<.38?u(3)(e/.38):e<.66?1-.55*p((e-.38)/.28):.45+.55*p((e-.66)/.34)}];Object.fromEntries([{key:"easeClick",name:"Click effects",hint:"How an effect opens where you click"},{key:"easeCharge",name:"Click charges",hint:"How a held click fills up, and how it bursts out when you let go"},{key:"easeButton",name:"Buttons, sliders and actions",hint:"What plays on a pressed button, on a slider and when you like or add something"},{key:"easeTrail",name:"Mouse trails",hint:"How what follows the pointer comes and goes"},{key:"easePage",name:"Pages opening",hint:"Going from one page to the next, and into a series and back"},{key:"easeWindow",name:"Windows, menus and cards",hint:"Everything that comes in or goes out on a page"},{key:"easeHover",name:"Hover and small changes",hint:"What moves, grows or lights up under the pointer"},{key:"easeLoop",name:"Things that keep moving",hint:"Drifting, turning and swaying that never stops. Only the movement, never a glow"}].map(e=>e.key).map(e=>[e,"none"]));let{cos:v,sin:w,atan2:g,sqrt:y,exp:b,min:k,max:z,hypot:A,abs:T,PI:E}=Math,F=1/360,R=[.018,.04,.07];function S(e,t,a){var i,o;let s=arguments.length>3&&void 0!==arguments[3]&&arguments[3],n=new Float64Array(57),r={s:n,tx:18.5416,ty:-24.6092,tail:0,want:0,lean:!1},h=()=>{for(let e=0;e<8;e++)n.set([14.448,-19.176000000000002,g(-.799,.602),0,1.5,0],6*e)};h();let l=function(e,t,a,i,o,s,r){let h=arguments.length>7&&void 0!==arguments[7]?arguments[7]:1;return n.set([e,t,a,i,o,s,r,h],48)};l(0,0,0,1,0,6.3,0),n[55]=0;let f=function(e,t,a,i,o,s){let r=arguments.length>6&&void 0!==arguments[6]?arguments[6]:0;return n.set([t,a,g(o-a,i-t),A(i-t,o-a),s,r],6*e)},c=function(e,t,a,i,o,s){let n=arguments.length>6&&void 0!==arguments[6]?arguments[6]:0;return f(e,.602*t- -.799*a,-.799*t+.602*a,.602*i- -.799*o,-.799*i+.602*o,s,n)},d=(e,t,a,i,o,s,n)=>{for(let r=0;r<t;r++){let h=2*r*E/t,l=v(h),c=w(h);f(e+r,a+o*l,i+o*c,a+s*l,i+s*c,n)}},x=()=>{c(0,0,0,31,0,6.9*a.wide),c(1,32.4,5,26.4,.8,1.7,.07),c(2,32.4,-5,26.4,-.8,1.7,-.07),r.tail=1,r.lean=!0};switch(t*=a.pace,e){case"arrow":x();break;case"pointer":c(0,0,0,31,0,4.7*a.wide),c(1,8.5,4.6,29.2,1.3,2.6,.06),c(2,8.5,-4.6,29.2,-1.3,2.6,-.06),r.tail=+!!a.tailWhenWanted,r.want=1,r.lean=!0;break;case"text":f(0,0,10.8,0,-.6,2.2),f(1,0,-10.8,0,.6,2.2),f(2,3.5,11.9,.1,10.1,1.1,-.1),f(3,-3.5,11.9,-.1,10.1,1.1,.1),f(4,3.5,-11.9,.1,-10.1,1.1,.1),f(5,-3.5,-11.9,-.1,-10.1,1.1,-.1);break;case"wait":l(0,0,10,a.ring,0,6.3,-2.4*t);for(let e=0;e<3;e++){let a=-1.5*t+2.0944*e;f(e,2.2*v(a),2.2*w(a),7*v(a-.9),7*w(a-.9),2.4,.12)}r.want=.4;break;case"crosshair":d(0,4,0,0,3.2,14,3);break;case"not-allowed":l(0,0,10,.95,0,6.3,.785),f(0,-6.6,6.6,.5,-.5,3.4),f(1,6.6,-6.6,-.5,.5,3.4);break;case"grab":case"grabbing":{let t="grabbing"===e,a=t?[-4.4,-1.7,1.7,4.4]:[-9.5,-4,4,9.5],i=t?[-.2,2.2,2.2,-.2]:[3.5,10.5,10.5,3.5];for(let e=0;e<4;e++){let o=e<2?-1:1,s=e%3!=0;f(e,a[e],i[e],o*(s?1:2.4),-10.5,3.3,o*(t?s?.26:.4:s?.1:.2))}r.want=t?1:.35,r.tx=0,r.ty=-10;break}case"progress":x(),l(26,-5,5,.95,-3.4*t,4.6,-3.4*t+4.6);break;case"help":x(),l(25,-2.5,3.3,.8,-1.45,4.35,2.4),f(3,25,-6.7,25,-9.9,1.7),f(4,25,-12.4,25,-14.5,2.2);break;case"copy":x(),d(3,4,25,-5.5,5.2,-.3,2.3);break;case"alias":x(),l(25.5,-8,4.6,.8,1.35,2.2,1.2),f(3,31.4,-3.9,25.6,-3.6,3.4);break;case"context-menu":x();for(let e=0;e<3;e++)f(3+e,21.4,-2.1-3.6*e,30,-2.1-3.6*e,1.8);break;case"zoom-in":case"zoom-out":l(0,0,9,.95,0,6.3,2.2),f(0,19.5,-19.5,6.8,-6.8,4.2),d(3,"zoom-in"===e?4:2,0,0,4.8,-.3,2.2);break;case"cell":d(0,4,0,0,10.5,-.6,3.4);break;case"move":d(0,4,0,0,15,1.2,5.2);break;default:{let t={"ew-resize":0,"ns-resize":E/2,"nwse-resize":.75*E,"nesw-resize":E/4}[e],a={"e-resize":0,"ne-resize":E/4,"n-resize":E/2,"nw-resize":.75*E,"w-resize":E,"sw-resize":-.75*E,"s-resize":-E/2,"se-resize":-E/4}[e],i=t??a??0,o=v(i),s=w(i);void 0!==t?(f(0,15*o,15*s,-.8*o,-.8*s,5.4),f(1,-15*o,-15*s,.8*o,.8*s,5.4)):(f(0,13.5*o,13.5*s,-4.5*o,-4.5*s,5.8),f(1,-5.6*o-7.5*s,-5.6*s+7.5*o,-5.6*o+.5*s,-5.6*s-.5*o,2.2),f(2,-5.6*o+7.5*s,-5.6*s-7.5*o,-5.6*o-.5*s,-5.6*s+.5*o,2.2))}}return null==(i=a.own)||i.call(a,e,t,r,{to:f,arrow:x,none:h,ring:l,down:s}),n[56]=(null==(o=a.fit)?void 0:o.call(a,e))??1,r}class q{set(e){this.shape.set(e.shape),this.nodes.set(e.nodes),this.more.set(e.more),this.air.set(e.air)}mix(e,t,a){for(let i of["shape","nodes","more","air"])for(let o=0,s=e[i],n=t[i],r=this[i];o<r.length;o++)r[o]=s[o]+(n[o]-s[o])*a}constructor(){i(this,"shape",new Float64Array(57)),i(this,"nodes",new Float64Array(12)),i(this,"more",new Float64Array(7)),i(this,"air",new Float64Array(8))}}class _{chance(){return this.seed=16807*this.seed%0x7fffffff,this.seed/0x7fffffff}moved(e,t,a){let i=this.moves;if(i.length&&e<=i[i.length-1][0]){i[i.length-1][1]=t,i[i.length-1][2]=a;return}i.push([e,t,a]),i.length>256&&i.splice(0,128)}spot(e){let t=this.moves;if(!t.length)return[this.at.x,this.at.y];for(;t.length>1&&t[1][0]<=e;)t.shift();if(t.length<2||e<=t[0][0])return[t[0][1],t[0][2]];let a=t[0],i=t[1],o=z(a[0],i[0]-.02),s=k(z((e-o)/(i[0]-o),0),1);return[a[1]+(i[1]-a[1])*s,a[2]+(i[2]-a[2])*s]}begin(e){let t=S(this.state,e,this.kind),a=this.now;a.shape.set(t.s),this.vel.fill(0),this.tail=t.tail,a.more.set([e,0,t.want,0,0,0,0]);for(let e=0;e<6;e++){a.nodes[2*e]=this.old[2*e]=t.tx,a.nodes[2*e+1]=this.old[2*e+1]=t.ty-e*this.kind.link*t.tail;let i=this.kind.silk;i&&(a.nodes[2*e]=this.old[2*e]=t.tx+i.at[2*e]*t.tail,a.nodes[2*e+1]=this.old[2*e+1]=t.ty+i.at[2*e+1]*t.tail)}Object.assign(this.v,{x:0,y:0,press:0,want:0,lean:0});let[i,o]=this.spot(e);this.at={x:i,y:o},this.g={x:i,y:o},this.last=this.state,this.gust.fill(0),this.sparks.fill(0),this.turnsAt.fill(0),this.fire={v:1,d:0},this.rub=this.due=0,this.tug={x:0,y:0,e:0},this.wind(a),this.was.set(a),this.t=e}step(e){let t=S(this.state,e,this.kind,this.down),a=this.now,i=a.shape,o=t.s,s=this.v,n=a.more,[r,h]=this.spot(e-.01),l=this.size*a.shape[56],f=(r-this.at.x)/l,c=-(h-this.at.y)/l;this.at={x:r,y:h};let d=1-b(-(14*F));s.x+=(f/F-s.x)*d,s.y+=(c/F-s.y)*d,n[0]=e,n[3]+=(k(A(s.x,s.y)/1400,1)-n[3])*d;let x=(e,t,a,i)=>{s[t]+=(i*i*(a-n[e])-1.7*i*s[t])*F,n[e]+=s[t]*F};x(1,"press",+!!this.down,38),x(2,"want",t.want,16),x(4,"lean",t.lean?k(z(-((-(-.799*s.x)+.602*s.y)*22e-5),-.2),.2):0,17),this.tail+=(t.tail-this.tail)*(1-b(-(11*F))),this.last!==this.state&&(this.from.set(i),this.turned=e,this.last=this.state);let p=this.ease,u=p?p.e(k((e-this.turned)/p.s,1)):1;if(this.kind.silk||this.kind.keep){let e=e=>{i[e]=this.was.shape[e]=this.from[e]=o[e],this.vel[e]=0},t=e=>{o[e]=i[e],this.from[e]=i[e],this.vel[e]=0};for(let a=0;a<48;a+=6)for(let s of[2,4,5])i[a+3]<.4?e(a+s):0===o[a+3]&&t(a+s);i[55]*i[50]<.05?e(51):0===o[55]&&(t(51),o[53]=i[53])}for(let e=0;e<48;e++){let t=o[e];if(e%6==2){let a=p?this.from:i;for(;t-a[e]>E;)a[e]+=2*E,p||(this.was.shape[e]+=2*E);for(;t-a[e]<-E;)a[e]-=2*E,p||(this.was.shape[e]-=2*E)}if(p){let a=i[e];i[e]=this.from[e]+(t-this.from[e])*u,e%6>2&&e%6<5&&(i[e]=z(i[e],0)),e%6==2&&T(i[e]-a)>E&&(this.was.shape[e]+=i[e]>a?2*E:-2*E),this.vel[e]=0}else this.vel[e]+=(900*(t-i[e])-51*this.vel[e])*F,i[e]+=this.vel[e]*F}let m=1-b(-(20*F));for(let e=0;e<8;e++){let t=48+e;4===e||6===e||e<2&&i[55]<.05?(i[t]=o[t],T(this.was.shape[t]-o[t])>.5&&(this.was.shape[t]=o[t])):i[t]+=(o[t]-i[t])*m}i[56]=p?this.from[56]+(o[56]-this.from[56])*u:i[56]+(o[56]-i[56])*m;let g=a.nodes,q=this.old,_=v(n[4]),V=w(n[4]),B=this.kind.silk?i[0]+(i[3]-.2)*v(i[2]):t.tx,H=this.kind.silk?i[1]+(i[3]-.2)*w(i[2]):t.ty,L=_*B-V*H,N=V*B+_*H,O=n[2]*t.tail*!!t.lean,P=b(-10.2*F),X=this.kind.link*this.tail,U=this.kind.silk,M=1-k(z(n[1],0),1);if(U)for(let t=1;t<6;t++){let a=g[2*t],i=g[2*t+1],o=t/5,s=U.hold?this.tail:1,n=U.at[2*t]*s,r=U.at[2*t+1]*s,h=(U.hold?40:130)*o*w(2.1*e-3.4*o),l=A(n,r)+1e-6,d=L+_*n-V*r,x=N+V*n+_*r,p=b(-(U.hold?24:6)*F)*M,u=U.hold?.28*M:M;if(g[2*t]=a+(a-q[2*t])*p+((d-a)*(U.hold??64)+-r/l*h)*F*F*M-f*u,g[2*t+1]=i+(i-q[2*t+1])*p+((x-i)*(U.hold??64)+n/l*h-30)*F*F*M-c*u,U.stiff){let e=U.stiff*F*F*M,a=U.at[2*t]-U.at[2*t-2],i=U.at[2*t+1]-U.at[2*t-1];g[2*t]+=(g[2*t-2]+_*a-V*i-g[2*t])*e,g[2*t+1]+=(g[2*t-1]+V*a+_*i-g[2*t+1])*e}q[2*t]=a-f*u,q[2*t+1]=i-c*u}else for(let e=1;e<6;e++){let t=g[2*e],a=g[2*e+1],i=L+(.602*_- -.799*V)*this.kind.link*e,o=N+(.602*V+-.799*_)*this.kind.link*e;g[2*e]=t+(t-q[2*e])*P+(i-t)*O*5832*F*F-f,g[2*e+1]=a+(a-q[2*e+1])*P-760*F*F*(1-O)+(o-a)*O*5832*F*F-c,q[2*e]=t-f,q[2*e+1]=a-c}for(let e=0;e<9;e++){g[0]=L,g[1]=N;for(let e=0;e<5;e++){let t=g[2*e+2]-g[2*e],a=g[2*e+3]-g[2*e+1],i=y(t*t+a*a)+1e-4,o=(i-X)/i*(e?.5:1);e&&(g[2*e]+=t*o,g[2*e+1]+=a*o),g[2*e+2]-=t*o,g[2*e+3]-=a*o}}let C=this.glide>0?1-b(-F/this.glide):1,G=(r-this.g.x)*C,I=(h-this.g.y)*C;this.g.x+=G,this.g.y+=I,n[5]=this.g.x,n[6]=this.g.y;let W=this.gust,j=this.fire;for(let e=0;e<3;e++){let t=1-b(-F/R[e]);W[2*e]+=(G/F/l-W[2*e])*t,W[2*e+1]+=(-I/F/l-W[2*e+1])*t}if(j.d+=(81*(1-.5*n[3]-j.v)-9.9*j.d)*F,j.v+=j.d*F,this.wind(a),this.kind.sparks){let e=this.tug,t=1-b(-(60*F));e.x+=(f/F-e.x)*t,e.y+=(c/F-e.y)*t,e.e+=(A(e.x-s.x,e.y-s.y)*l-e.e)*F/.45,this.strike(a,F)}}wind(e){let t=this.gust,a=e.air,i=0,o=0,s=0,n=1;for(let e=0;e<3;e++){let r=-(.08*t[2*e])/3*.42,h=(95-.42*t[2*e+1])*.08/3,l=A(r,h)+1e-6,f=e?(.5+.5*(r*s+h*n)/l)**1.5:1;i+=r*f,o+=h*f,s=r/l,n=h/l,a[2*e]=i,a[2*e+1]=o}let r=z(A(a[0],a[1]),A(a[2],a[3]),A(a[4],a[5]))+.001,h=12.5*Math.tanh(r/12.5)/r;for(let e=0;e<6;e++)a[e]*=h;a[6]=this.fire.v,a[7]=k(this.rub,1)}strike(e,t){let a=e.nodes,i=this.old,o=this.turnsAt,s=this.sparks,n=this.kind.link*this.kind.link*z(this.tail*this.tail,.05),r=this.size*e.shape[56],h=0,l=0,f=1;for(let e=0;e<5;e++){let s=a[2*e+2]-a[2*e],r=a[2*e+3]-a[2*e+1],c=i[2*e+2]-i[2*e],d=i[2*e+3]-i[2*e+1];if(o[e]+=((e?r*c-s*d:0)/n/t-o[e])*(1-b(-(60*t))),e>1){let t=T(o[e]-o[e-1]);l+=t,t>h&&(h=t,f=e)}}let c=(1.3*z(this.tug.e/470-1,0)+k(z(l/75-1,0),.6)*k(this.tug.e/470,1))*k(z(2*this.tail-.6,0),1);this.rub+=(k(c,1)-this.rub)*(1-b(-t*(c>this.rub?40:5))),this.due=c>0?this.due+k(c,1.5)*(this.calm?26:52)*t:z(this.due-t,0);let d=0;this.due>3&&(d=2+Math.floor(2.99*this.chance()),this.due-=d);for(let e=0;e<28;e++){let o=8*e;if(s[o+7]>0&&s[o+6]<s[o+7]){let a=b(-3.6*t),i=26*w(17*s[o+6]+2.3*e);s[o]=s[o+2],s[o+1]=s[o+3],s[o+4]=s[o+4]*a+i*t*10,s[o+5]=s[o+5]*a+560*t,s[o+2]+=s[o+4]*t,s[o+3]+=s[o+5]*t,s[o+6]+=t}else if(d>0){d--;let e=-E/2+(this.chance()-.5)*4.4,n=(45+175*this.chance()**2)*y(r),h=this.chance(),l=this.g.x+(a[2*f]+(a[2*f+2]-a[2*f])*h)*r,c=this.g.y-(a[2*f+1]+(a[2*f+3]-a[2*f+1])*h)*r;s[o]=s[o+2]=l,s[o+1]=s[o+3]=c,s[o+4]=.5*(a[2*f]-i[2*f])/t*r+v(e)*n,s[o+5]=-.5*(a[2*f+1]-i[2*f+1])/t*r+w(e)*n;let x=A(s[o+4],s[o+5]),p=x>620?620/x:1;s[o+4]*=p,s[o+5]*=p,s[o+6]=0,s[o+7]=.22+.42*this.chance()}else s[o+7]=0}}frame(e){for((this.t<0||e-this.t>.5||e<this.t-.5)&&this.begin(e);this.t<e;)this.was.set(this.now),this.t+=F,this.step(this.t);let t=this.seen,a=this.out,i=t.more;t.mix(this.was,this.now,1-(this.t-e)/F);let o=v(i[4]),s=w(i[4]),n=1-.07*i[1],r=t.shape;for(let e=0;e<8;e++){let t=6*e,h=0===e&&T(r[t])+T(r[t+1])<1?1:e?1+(this.kind.swell??-.07)*i[1]:n;a.b.set([(o*r[t]-s*r[t+1])*h,(s*r[t]+o*r[t+1])*h,r[t+2]+i[4],r[t+3]*(e?h:n)],4*e),a.w[2*e]=r[t+4],a.w[2*e+1]=r[t+5]}a.r.set(r.subarray(48,52)),a.q.set(r.subarray(52,56)),a.n.set(t.nodes);for(let e=0;e<6;e++)a.n[2*e]+=t.nodes[0]*(n-1),a.n[2*e+1]+=t.nodes[1]*(n-1);a.l.set([i[0],i[1],i[2],i[3]]),a.f.set(t.air),a.fit=r[56],a.z=this.size*a.fit,a.dx=i[5],a.dy=i[6];let h=this.sparks,l=1-(this.t-e)/F;a.sparks=0;for(let e=0;e<28;e++){let t=8*e;h[t+7]>0&&h[t+6]<h[t+7]&&a.sp.set([h[t]+(h[t+2]-h[t])*l,h[t+1]+(h[t+3]-h[t+1])*l,h[t+4],h[t+5],1-h[t+6]/h[t+7]],5*a.sparks++)}return a}constructor(e){i(this,"state","arrow"),i(this,"down",!1),i(this,"glide",0),i(this,"size",1),i(this,"calm",!0),i(this,"gust",new Float64Array(6)),i(this,"fire",{v:1,d:0}),i(this,"sparks",new Float64Array(224)),i(this,"turnsAt",new Float64Array(6)),i(this,"rub",0),i(this,"tug",{x:0,y:0,e:0}),i(this,"due",0),i(this,"seed",20271),i(this,"ease",null),i(this,"now",new q),i(this,"was",new q),i(this,"seen",new q),i(this,"vel",new Float64Array(57)),i(this,"old",new Float64Array(12)),i(this,"from",new Float64Array(57)),i(this,"turned",-9),i(this,"last","arrow"),i(this,"v",{x:0,y:0,press:0,want:0,lean:0}),i(this,"tail",0),i(this,"t",-1),i(this,"at",{x:0,y:0}),i(this,"g",{x:0,y:0}),i(this,"moves",[]),i(this,"out",{b:new Float32Array(32),w:new Float32Array(16),r:new Float32Array(4),q:new Float32Array(4),n:new Float32Array(12),l:new Float32Array(4),f:new Float32Array(8),fit:1,z:1,dx:0,dy:0,sp:new Float32Array(140),sparks:0}),i(this,"kind",void 0),this.kind=e}}class V{picture(e,t,a,i,o,s,n){this.hand();let r=this.paint.gl,h=this.paint.canvas,l=this.ring[this.next];l.sync||((h.width<a||h.height<a)&&(h.width=Math.max(h.width,a),h.height=Math.max(h.height,a)),this.paint.draw(e,t,0,0,a,i,s,[-o/i,(o-a)/i])&&(r.bindBuffer(r.PIXEL_PACK_BUFFER,l.buf),l.size!==a*a*4&&(l.size=a*a*4,r.bufferData(r.PIXEL_PACK_BUFFER,l.size,r.STREAM_READ)),r.readPixels(0,0,a,a,r.RGBA,r.UNSIGNED_BYTE,0),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),l.sync=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),l.n=a,l.hot=o,l.glide=n,this.next=(this.next+1)%this.ring.length,this.look(5)))}look(e){clearTimeout(this.looking),this.looking=setTimeout(()=>{this.hand(),e>1&&this.ring.some(e=>e.sync)&&this.look(e-1)},2)}hand(){let e=this.paint.gl,t=null;for(let a=0;a<this.ring.length;a++){let i=this.ring[(this.next+a)%this.ring.length];if(i.sync){if(e.getSyncParameter(i.sync,e.SYNC_STATUS)!==e.SIGNALED)break;e.deleteSync(i.sync),i.sync=null,t&&this.all&&this.pass(t),t=i}}t&&this.pass(t)}pass(e){let t=this.paint.gl;this.got.length<e.size&&(this.got=new Uint8Array(e.size)),t.bindBuffer(t.PIXEL_PACK_BUFFER,e.buf),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,this.got,0,e.size),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let a=function(e,t,a,i,o){let s=-1,n=0,r=t,h=0,l=0,f=new Int16Array(t),c=new Int16Array(t);for(let a=0;a<t;a++){let i=(t-1-a)*t*4,o=0,d=t;for(;o<t&&!e[i+4*o+3];)o++;for(;d>o&&!e[i+4*d-1];)d--;f[a]=o,c[a]=d,o!==t&&(s<0&&(s=a),n=a+1,r=Math.min(r,o),h=Math.max(h,d),l+=d-o)}if(s<0)return null;let d=new Uint8Array(12+(n-s)*4+4*l),x=new DataView(d.buffer);x.setUint16(0,1,!0),x.setUint16(2,h-r,!0),x.setUint16(4,n-s,!0),x.setInt16(6,a-r,!0),x.setInt16(8,i-s,!0),x.setUint16(10,Math.round(1e3*o),!0);let p=12;for(let a=s;a<n;a++){let i=c[a]>f[a],o=i?f[a]:r,s=i?c[a]-o:0,n=(t-1-a)*t*4;x.setUint16(p,o-r,!0),x.setUint16(p+2,s,!0),d.set(e.subarray(n+4*o,n+(o+s)*4),p+4),p+=4+4*s}return d}(this.got,e.n,e.hot,e.hot,e.glide);a&&this.give(a)}end(){for(let e of(clearTimeout(this.looking),this.ring))this.paint.gl.deleteBuffer(e.buf),e.sync&&this.paint.gl.deleteSync(e.sync)}constructor(e,t,a=!1){i(this,"paint",void 0),i(this,"give",void 0),i(this,"all",void 0),i(this,"ring",void 0),i(this,"next",void 0),i(this,"got",void 0),i(this,"looking",void 0),this.paint=e,this.give=t,this.all=a,this.next=0,this.got=new Uint8Array(0),this.ring=Array.from({length:a?8:4},()=>({buf:e.gl.createBuffer(),size:0,sync:null,n:0,hot:0,glide:0}))}}let B=`
vec2 fxV2(float x) { return vec2(x, x); }
vec3 fxV3(float x) { return vec3(x, x, x); }
float fxSat(float x) { return clamp(x, 0.0, 1.0); }

// ── chance and noise (no sines: the same on every card)
float fxH1(float n) { n = fract(n * 0.1031); n *= n + 33.33; n *= n + n; return fract(n); }
float fxH2(vec2 p) { vec3 q = fract(vec3(p.x, p.y, p.x) * 0.1031); q += fxV3(dot(q, q.yzx + fxV3(33.33))); return fract((q.x + q.y) * q.z); }
float fxH3(vec3 p) { p = fract(p * 0.1031); p += fxV3(dot(p, p.zyx + fxV3(31.32))); return fract((p.x + p.y) * p.z); }
// A held click's own clock (click-hold-motion.ts live), seconds; 0 for all else. With it noise turns over where it is: each number of its lattice goes to and fro
// between 0 and 1, so fire boils and smoke rolls in a picture that otherwise stands.
FX_VAR float fxHeld = 0.0;
FX_VAR float fxLive = 0.0;
// How full a held click's charge is, 0 (a plain click, a press just now) to 1; let go it dies down in under half a second (click-hold-motion.ts charge). By it each effect's own
// material plays its own charging animation (the user, 2026-12-24: "growing to the built state of the final explosion", "make each charge burst and charging animation actually FIT
// the item", "make the charging animation an actual ANIMATION"): it starts from what the click shows and ends as the first moment of that effect's explosion.
FX_VAR float fxCh = 0.0;
/** A stage of it: 0 before the charge is a full, 1 from b on. */
float fxStage(float a, float b) { return smoothstep(a, b, fxCh); }
/** How full it was, by its own clock: rises with fxCh, and stays as it was when it is let go (fxCh dies). 0 for a plain click. */
float fxFull() { return fxSat((smoothstep(-0.25, 3.9, fxHeld) - 0.0105) * 1.0107); }
/** What goes along with a hollow Getsuga (fangmoon: k.z 9 says so): its sparks and its smoke turn from blue to red and black when it does. */
void fxHollow(inout vec3 c, inout vec3 c2) { float w = smoothstep(2.6, 2.95, fxHeld); c = mix(c, vec3(1.0, 0.13, 0.1), w); c2 = mix(c2, vec3(0.2, 0.0, 0.015), w); }
/** How far something has turned while it is held (the user: "speed them up until they're capped out"): a a second of the held clock at first, a + b from when it is full on, never faster. */
float fxSpin(float a, float b) { float h = max(fxHeld, 0.0), m = min(h, 3.9); return a * h + b * (m * m / 7.8 + h - m); }
// (Half of them set off up and half down, like a chessboard: as many are high as low at any time, so nothing gets brighter or darker by it.)
// s: 1 for up, -1 for down; z: how far they are, 0 to 2, which is back at the start. One sum, no branch: it is worked out at each corner of all noise there is.
vec4 fxNh(vec4 h, vec4 s, float z) { return abs(vec4(1.0, 1.0, 1.0, 1.0) - abs(h * s + (1.0 - z))); }
/** A piece's time: from -1 down it is a held one's, its time and its clock in one number (fx-piece.ts heldTime). */
float fxHold(float t) { fxHeld = 0.0; fxLive = 0.0; if (t > -1.0) return t; float v = -1.0 - t, n = floor(v * 0.5); fxHeld = n / 64.0; fxLive = 2.0 * fract(fxHeld * 0.16); return v - 2.0 * n; }
// The corners of a lattice's cell four at a time (fxH2 and fxH3, the same sums): written out one by one, all of it is copied to every place that asks for noise, and
// a woven piece took the page's driver 5 to 13 s to make (Scripts/fx-film/film.mjs link).
float fxNz(vec2 p, float z)
{
    vec2 i = floor(p), f = fract(p); f = f * f * (fxV2(3.0) - 2.0 * f);
    vec4 x = fract((i.x + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031), y = fract((i.y + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031), d = x * (y + 33.33) + y * (x + 33.33) + x * (x + 33.33), h = fxNh(fract((x + y + 2.0 * d) * (x + d)), vec4(-1.0, 1.0, 1.0, -1.0) * (1.0 - 4.0 * fract(0.5 * (i.x + i.y))), z);
    vec2 m = mix(h.xz, h.yw, f.x); return mix(m.x, m.y, f.y);
}
float fxN2(vec2 p) { return fxNz(p, fxLive); }
float fxN3(vec3 p)
{
    vec3 i = floor(p), f = fract(p); f = f * f * (fxV3(3.0) - 2.0 * f); vec2 z = fract((i.z + vec2(0.0, 1.0)) * 0.1031);
    vec4 x = fract((i.x + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031), y = fract((i.y + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031), e = y * (y + 31.32), d = x * (z.x + 31.32) + e + z.x * (x + 31.32), g = x * (z.y + 31.32) + e + z.y * (x + 31.32);
    vec4 s = vec4(-1.0, 1.0, 1.0, -1.0) * (1.0 - 4.0 * fract(0.5 * (i.x + i.y + i.z))), h = mix(fxNh(fract((x + y + 2.0 * d) * (z.x + d)), s, fxLive), fxNh(fract((x + y + 2.0 * g) * (z.y + g)), -s, fxLive), f.z); vec2 m = mix(h.xz, h.yw, f.x); return mix(m.x, m.y, f.y);
}
vec2 fxR(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
// How many layers finer than its own the noise has to go for the size a piece is drawn at (the user, 2026-12-23: "Please make the ending animation still detailed on
// the small scale, rather than just being a blurry mess as it blows up massively"): 0 up to 340 px across, one more each time that doubles. A released charge is
// up to two and a half times a click. The layers are threads (ridges), a little stronger than the last one under them, or nothing of them would be seen.
FX_VAR float fxFine = 0.0;
void fxSize(float px) { fxFine = clamp(log2(max(px, 1.0) / 170.0), 0.0, 3.0); }
float fxRidge(float n) { return 0.66 - abs(2.0 * n - 1.0); }
// (Its layers and the finer ones in one loop: what is in a loop once is there once.)
float fxF2(vec2 p)
{
    float v = 0.0, a = 0.5 / 0.97;
    FX_LOOP for (int i = 0; i < 8; i++)
    {
        float w = i < 5 ? 1.0 : fxSat(fxFine - float(i - 5)); if (w <= 0.0) break;
        float n = fxN2(p); v += a * w * (i < 5 ? n : fxRidge(n)); p = fxR(p, 0.6435) * 2.03 + vec2(3.1, 1.7); a = i == 4 ? 0.08 : a * (i < 4 ? 0.5 : 0.8);
    }
    return v;
}
float fxF3(vec3 p)
{
    float v = 0.0, a = 0.5 / 0.9375;
    FX_LOOP for (int i = 0; i < 7; i++)
    {
        float w = i < 4 ? 1.0 : fxSat(fxFine - float(i - 4)); if (w <= 0.0) break;
        float n = fxN3(p); v += a * w * (i < 4 ? n : fxRidge(n)); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a = i == 3 ? 0.09 : a * (i < 3 ? 0.5 : 0.8);
    }
    return v;
}
// What the two above cost is most of what a click costs, so (the user, 2026-12-23: "also some click effects are laggy; please fix") there are cheaper ones, each for
// where nothing is lost by it. Without the finer layers: for what only bends other noise, or is asked for so finely that they would be smaller than a pixel (from
// some sixteen in one of p on, in a piece that fills its square).
float fxB2(vec2 p)
{
    float v = 0.0, a = 0.5 / 0.97;
    FX_LOOP for (int i = 0; i < 5; i++) { v += a * fxN2(p); p = fxR(p, 0.6435) * 2.03 + vec2(3.1, 1.7); a *= 0.5; }
    return v;
}
float fxB3(vec3 p)
{
    float v = 0.0, a = 0.5 / 0.9375;
    FX_LOOP for (int i = 0; i < 4; i++) { v += a * fxN3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
    return v;
}
// fxF3 where z is time: the finer layers lie in the picture and turn over where they are. (Never where z goes across the picture, as out from the middle of a
// ring: there they would be drawn out into streaks. That is what fxF3 stays for.)
float fxG3(vec3 p)
{
    float v = fxB3(p), a = 0.09, z = 0.5 * (fxLive + 2.0 * p.z); vec2 q = p.xy * 16.98 + vec2(4.7, 2.9);
    FX_LOOP for (int i = 0; i < 3; i++)
    {
        float w = fxSat(fxFine - float(i)); if (w <= 0.0) break;
        v += a * w * fxRidge(fxNz(q, 2.0 * fract(z + 0.37 * float(i)))); q = fxR(q, 0.6435) * 2.03 + vec2(3.1, 1.7); a *= 0.8;
    }
    return v;
}

// Noise that goes straight from point to point of a lattice of triangles: its lines of one height are straight pieces with sharp turns, as cracks are.
// x its value (0..1), yz which way it rises, for a step of one in p.
vec3 fxShards(vec2 p)
{
    vec2 q = p + fxV2((p.x + p.y) * 0.3660254), i = floor(q), f = q - i, m = f.x > f.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    float h0 = fxH2(i), h1 = fxH2(i + m), h2 = fxH2(i + fxV2(1.0)), lo = min(f.x, f.y), hi = max(f.x, f.y), g1 = h1 - h0, g2 = h2 - h1, gx = f.x > f.y ? g1 : g2, gy = f.x > f.y ? g2 : g1;
    return vec3(h0 * (1.0 - hi) + h1 * (hi - lo) + h2 * lo, gx + (gx + gy) * 0.3660254, gy + (gx + gy) * 0.3660254);
}
// How much of a thin line is here: d from its middle, w half its width, px a pixel. Thinner than a pixel it gets fainter, not broken.
float fxHair(float d, float w, float px) { float m = max(w, px * 0.6); return smoothstep(m + px * 0.7, max(m - px * 0.7, 0.0), d) * min(1.0, 0.25 + w / px); }
// Cracks as ice, glass and stone have them (the user, 2026-12-23: "don't just make that basic ass voronoi grid for ice, make it ACTUALLY seem like it"): long ones
// first, the next end where they meet those, the finest only here and there; each thick in one place and a hair in another. x: the crack, y: the pale sheet it goes
// down into on one side, z: which plate this is (0..1), w: how far the nearest crack is. w0: half a long one's width; it and px in p's own measure.
vec4 fxCracks(vec2 p, float w0, float px)
{
    vec3 j = fxShards(p * 4.7 + vec2(9.1, 2.7)), a = fxShards(p), b = fxShards(p * 1.7 + vec2(31.7, 11.3)), c = fxShards(p * 4.1 + vec2(3.9, 47.1));
    float ja = 0.09 * (j.x - 0.5), va = a.x - 0.5 + ja, vb = b.x - 0.5 + 1.3 * ja, vc = c.x - 0.5, n = fxN2(p * 1.3 + fxV2(17.0)), n2 = fxN2(p * 5.3);
    float da = abs(va) / max(length(a.yz + 0.42 * j.yz), 0.06), db = abs(vb) / max(length(1.7 * b.yz + 0.55 * j.yz), 0.06), dc = abs(vc) / max(length(4.1 * c.yz), 0.06);
    float ib = step(0.0, va), ic = step(0.0, vb * va) * smoothstep(0.42, 0.56, n);
    float x = max(fxHair(da, w0 * (0.3 + 1.5 * n2 * n), px), max(ib * fxHair(db, w0 * 0.75 * (0.2 + 1.4 * n2 * (1.0 - n)), px), 0.7 * ic * fxHair(dc, w0 * 0.3, px)));
    float y = max(ib * exp(-da * 7.0), ib * step(vb, 0.0) * exp(-db * 9.0) * 0.8) * (0.25 + 1.1 * n * n2) + 0.3 * ic * step(0.0, vc) * exp(-dc * 16.0);
    return vec4(x, y, fxSat(0.62 * fxN2(p * 0.9 + fxV2(5.0)) + 0.2 * ib + 0.16 * ib * step(0.0, vb) + 0.12 * step(0.0, vc) - 0.05), min(da, min(ib > 0.5 ? db : 9.0, ic > 0.1 ? dc : 9.0)));
}
// Frost as it grows on cold glass: feathers, each a bent stem with barbs at sixty degrees, and barbs on those. g: how far they are grown (0..1); px a pixel, in p.
float fxFrost(vec2 p, float g, float px)
{
    vec2 ce = floor(p), f = p - ce; float v = 0.0;
    FX_LOOP for (int j = -1; j <= 1; j++) FX_LOOP for (int i = -1; i <= 1; i++)
    {
        vec2 b = vec2(float(i), float(j)), id = ce + b; float h1 = fxH2(id), h2 = fxH2(id + fxV2(37.0)), h3 = fxH2(id + fxV2(71.0)), le = 1.3 * g * (0.55 + 0.45 * h2);
        vec2 o = fxR(f - b - vec2(h1, h2), 6.2831853 * h3); o.y += 0.5 * (h1 - 0.5) * o.x * o.x;
        float s = o.x / max(le, 0.01); if (s > 0.0 && s < 1.0)
        {
            float ay = abs(o.y), re = 0.44 * le * pow(1.0 - s, 0.8) * smoothstep(0.0, 0.2, s) * (0.7 + 0.6 * fxN2(vec2(o.x * 11.0, o.y > 0.0 ? h1 * 50.0 : h2 * 50.0))), z = o.x - ay * (0.5 + 0.3 * h2) + 0.012 * sin(o.x * 60.0 + 9.0 * h1), q = 27.0 + 14.0 * h1, k = ay / max(re * (0.55 + 0.9 * fxH2(vec2(floor(z * q), o.y > 0.0 ? h1 : h2) * 31.0)), 0.001);
            float ba = abs(fract(z * q) - 0.5) / q * 0.866, bb = abs(fract((ay * 1.155 - abs(fract(z * q) - 0.5) / q * 1.6) * q * 2.6) - 0.5) / (q * 2.6);
            v = max(v, max(fxHair(ay, 0.008 * (1.0 - s), px), k < 1.0 ? max(fxHair(ba, 0.0042 * (1.0 - k), px) * (1.0 - 0.6 * k), 0.55 * fxHair(bb, 0.002, px) * (1.0 - k) * smoothstep(0.38 / q, 0.05 / q, ba)) : 0.0));
        }
    }
    return v;
}

// Threads: noise folded into bright lines, sharper the higher s.
float fxThread(float n, float s) { return pow(fxSat(1.0 - abs(2.0 * n - 1.0)), s); }
// Specks a pixel or so wide, thick in one place and thin in another (de, 0..1), each going out in its own time (o, 0..1): dust, embers, spray. z of them in one of p.
float fxSpecks(vec2 p, float z, float de, float o, float px)
{
    vec2 g = p * z, i = floor(g); float h = fxH2(i), b = fract(h * 57.0);
    return step(h, de) * smoothstep(px * z * 1.2, 0.0, length(g - i - fxV2(0.5) - 0.8 * (vec2(fract(h * 91.0), fract(h * 173.0)) - fxV2(0.5))) - 0.15 * b * b * b) * (0.3 + 0.7 * b * b) * (1.0 - smoothstep(0.3 + 0.4 * b, 0.6 + 0.4 * b, o));
}
// Motes that rise, each by itself (the user, 2026-12-24: "make the particles independent please"; fxSpecks is one sheet of them, that moves as one): each has a pace of its own, a sway, a size, a moment to shine. tm: their clock; de: how many, fa: how
// fast they get fewer to both sides of p.x = 0; T: which ones.
float fxMotes(vec2 p, float tm, float T, float de, float fa, float px)
{
    float s = 0.0;
    FX_LOOP for (int l = 0; l < 3; l++)
    {
        float g = float(l), cw = 0.058 - 0.013 * g, c0 = floor(p.x / cw);
        FX_LOOP for (int m = 0; m < 3; m++)
        {
            float ci = c0 + float(m) - 1.0, h1 = fxH2(vec2(ci, 3.0 + 17.0 * g + T)), h2 = fxH2(vec2(ci, 29.0 + 17.0 * g + T)), sp = 0.09 + 0.1 * h2, yy = p.y - tm * (0.12 + 0.55 * h1 * h1 + 0.09 * g) + 9.0 * h2, j = floor(yy / sp), e1 = fxH2(vec2(ci + 7.0 * j, 5.0 + g + T)), e2 = fxH2(vec2(ci - 3.0 * j, 41.0 + g + T)), e3 = fract(e1 * 57.0 + e2 * 13.0);
            if (e3 > de * exp(-abs(ci + 0.5) * cw * fa)) continue;
            vec2 at = vec2((ci + 0.5 + 0.66 * (e1 - 0.5) + 0.34 * sin(tm * (0.9 + 2.1 * e2) + 6.2832 * e1)) * cw, (j + 0.5 + 0.3 * sin(tm * (0.7 + 1.8 * e1) + 6.2832 * e2)) * sp); float rr = 0.002 + 0.0046 * e2 * e2 * e2;
            s += smoothstep(rr + px * 0.6, rr * 0.3, length(vec2(p.x - at.x, yy - at.y))) * (0.35 + 0.65 * e1) * (0.68 + 0.32 * sin(tm * (0.6 + e2) + 6.2832 * e3));
        }
    }
    return s;
}

// ── colour (worked out in light, handed over as the screen's values)
vec3 fxLin(vec3 c) { return c * (c * (c * 0.305306011 + fxV3(0.682171111)) + fxV3(0.012522878)); }
// A piece's colours as its hue code has them (lib/fx/hue.ts says how; turned() there does the same sums).
vec3 fxTurn(vec3 c, float n)
{
    n -= 1.0;
    float tint = step(511.5, n), m = n - 512.0 * tint, k = floor(m / 64.0 + 0.001), by = (m - k * 64.0) / 64.0;
    float hi = max(c.x, max(c.y, c.z)), d = hi - min(c.x, min(c.y, c.z)), q = max(d, 1e-5);
    float h = hi == c.x ? (c.y - c.z) / q / 6.0 : hi == c.y ? ((c.z - c.x) / q + 2.0) / 6.0 : ((c.x - c.y) / q + 4.0) / 6.0;
    float light = smoothstep(0.72, 1.0, hi), deep = mix(d * (k + 1.0) / 7.0, hi * k / 7.0 * (1.0 - 0.62 * light), tint);
    h = mix(h + by, by, tint);
    vec3 w = clamp(abs(fract(fxV3(h) + vec3(1.0, 0.6666667, 0.3333333)) * 6.0 - fxV3(3.0)) - fxV3(1.0), fxV3(0.0), fxV3(1.0));
    return fxV3(hi) - deep * (fxV3(1.0) - w);
}
vec3 fxOut(vec3 c) { c = max(c, fxV3(0.0)); return max(1.055 * pow(c, fxV3(0.416666667)) - fxV3(0.055), fxV3(0.0)); }
// A soft shoulder: bright light goes white without clipping to flat patches.
vec3 fxTone(vec3 c) { return (c * (2.51 * c + fxV3(0.03))) / (c * (2.43 * c + fxV3(0.59)) + fxV3(0.14)); }
// How hot light looks: from its deep colour (dl) over its own (cl) to the white (w) of its middle; all in light, not screen values.
vec3 fxHeat(float q, vec3 cl, vec3 dl, vec3 w) { q = max(q, 0.0); float s = q * q; return dl * 2.0 * q + cl * 2.6 * s + w * 3.4 * s * s * s; }
// Something laid over what is there (x its light, m how much of it covers), and light put on top.
void fxLay(inout vec3 L, inout float A, vec3 x, float m) { m = fxSat(m); L = L * (1.0 - m) + x * m; A = m + A * (1.0 - m); }
void fxGlow(inout vec3 L, inout float A, vec3 x, float m) { L += x; A = max(A, fxSat(m)); }

// ── distance shapes (p in object space; y up)
float fxBox(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + fxV3(r); return length(max(q, fxV3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float fxCap(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = fxSat(dot(pa, ba) / dot(ba, ba)); return length(pa - ba * h) - r; }
// A capsule whose ends differ (r at a, q at b).
float fxCone(vec3 p, vec3 a, vec3 b, float r, float q) { vec3 pa = p - a, ba = b - a; float h = fxSat(dot(pa, ba) / dot(ba, ba)); return length(pa - ba * h) - mix(r, q, h); }
float fxCyl(vec3 p, float h, float r) { vec2 d = vec2(length(p.xz) - r, abs(p.y) - h); return min(max(d.x, d.y), 0.0) + length(max(d, fxV2(0.0))); }
float fxTor(vec3 p, float R, float r) { return length(vec2(length(p.xy) - R, p.z)) - r; }
float fxEll(vec3 p, vec3 r) { float k = length(p / r); return k * (k - 1.0) / max(length(p / (r * r)), 1e-4); }
float fxSmin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float fxSmax(float a, float b, float k) { return -fxSmin(-a, -b, k); }
// A flat shape (its distance d) given a thickness h, edges rounded by r.
float fxExt(float d, float z, float h, float r) { vec2 w = vec2(d + r, abs(z) - h + r); return min(max(w.x, w.y), 0.0) + length(max(w, fxV2(0.0))) - r; }
float fxBox2(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, fxV2(0.0))) + min(max(d.x, d.y), 0.0); }
float fxEll2(vec2 p, vec2 r) { float k = length(p / r); return (k - 1.0) * min(r.x, r.y); }
float fxSeg2(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; return length(pa - ba * fxSat(dot(pa, ba) / dot(ba, ba))); }
float fxTri2(vec2 p, float r) { float k = 1.7320508; p.x = abs(p.x) - r; p.y = p.y + r / k; if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5; p.x -= clamp(p.x, -2.0 * r, 0.0); return -length(p) * sign(p.y); }
// A lens shape between two points (a leaf, a petal, a flame): w its half width.
float fxLens2(vec2 p, float h, float w) { p = abs(p); float b = (h * h - w * w) / (2.0 * w); float R = b + w; return (p.y * b > (p.x + b) * h && b > 0.0) ? length(p - vec2(0.0, h)) : length(p + vec2(b, 0.0)) - R; }
float fxHeart2(vec2 p) { p.x = abs(p.x); p.y += 0.55; if (p.y + p.x > 1.0) return length(p - vec2(0.25, 0.75)) - 0.35355; float m = 0.5 * max(p.x + p.y, 0.0); return sqrt(min(dot(p - vec2(0.0, 1.0), p - vec2(0.0, 1.0)), dot(p - fxV2(m), p - fxV2(m)))) * sign(p.x - p.y); }
// n-fold copies round z.
vec2 fxFold(vec2 p, float n) { float a = atan2(p.x, p.y), s = 6.2831853 / n; a = a - s * floor(a / s + 0.5); float l = length(p); return vec2(sin(a), cos(a)) * l; }
float fxStar2(vec2 p, float n, float r, float q) { p = fxFold(p, n); p.x = abs(p.x); float an = 3.14159265 / n; vec2 a = vec2(0.0, r), b = vec2(sin(an), cos(an)) * q; vec2 e = b - a, w = p - a; float s = sign(e.x * w.y - e.y * w.x); return s * length(w - e * fxSat(dot(w, e) / dot(e, e))); }

// ── the objects' own settings, set before one is drawn: their two colours and a movement (0..1, going round)
FX_VAR vec3 fxC;
FX_VAR vec3 fxC2;
FX_VAR float fxQ;
// The clock (s), for what goes on moving while nothing else of it changes: a slider that is held. It goes round every thousand seconds.
FX_VAR float fxT;
// How far out the square goes that this is drawn on, in squares of its own (spans.ts). 1: just that.
FX_VAR vec2 fxSp;

// A held click that is moved (the user, 2026-12-23: "when you drag your mouse when you're charging the click, it'll be affected by the movement, all of the
// animations"): its picture is drawn out along the way the hand came, and eddies run down that tail. u: a place on its quad, in half sizes h; d: the bow it
// follows from its middle to its edge, the point it turns towards and its end, in the longer half of its square with all its room (click-hold-motion.ts pull).
// Gives the place of the picture that is seen there. It never folds: the bow is run through more slowly than one gets along it.
// The well that has the page then (the same day: "kinda like a black hole to the page, but make it look good with voronoi effects, as well as affecting the
// actual animation itself") has the picture too: it is wound round at its heart, and further out it is seen as through the facets of a Voronoi glass.
vec2 fxDrag(vec2 u, vec2 h, vec4 d)
{
    float big = max(h.x * fxSp.x, h.y * fxSp.y), own = max(h.x, h.y), far = max(length(d.xy), length(d.zw)) * big / own;
    if (far < 0.003) return u;
    vec2 p = u * h / own, q = p * 2.4;
    float w = smoothstep(0.0, 1.0 + far, length(p));
    vec2 e = vec2(fxN2(q + vec2(fxHeld * 1.3, 3.1)), fxN2(q + vec2(7.7, 5.0 - fxHeld * 1.1))) - fxV2(0.5);
    float m = min(far, 1.0);
    vec2 s = p - (2.0 * w * (1.0 - w) * d.xy + w * w * d.zw) * (big / own) - e * (0.34 * m * w);
    float r2 = dot(s, s), sum = 0.0001;
    s = fxR(s, 0.85 * m * exp(-1.6 * r2));
    vec2 c = s * 3.1, at = floor(c), sh = fxV2(0.0);
    FX_LOOP for (int i = 0; i < 9; i++)
    {
        vec2 id = at + vec2(float(i - 3 * (i / 3)) - 1.0, float(i / 3) - 1.0), v = c - id - fxV2(0.15) - 0.7 * vec2(fxH2(id + fxV2(40.0)), fxH2(id + fxV2(71.3)));
        float k = exp(-14.0 * dot(v, v));
        sum += k;
        sh += v * (k * (fxH2(id + fxV2(23.7)) * 1.5 - 0.4));
    }
    return (s + sh / sum * (0.32 * m * smoothstep(0.02, 0.5, r2))) * own / h;
}

// Nothing themed adds light to what is under it (RULE, the user, 2026-12-23: "I don't want any themed animations to have that please"). As much of a piece as
// is light (add of it) gets a cover of its own instead, as thick as it shines, and a deeper shade of its colour the fainter it is: over black it looks as it
// always did, over anything bright it stands there like a thing. What is no light, or a little of it, covers all it lies on.
vec4 fxPlain(vec4 r, inout float add)
{
    float s = fxSat(add), a = fxSat(r.w), m = fxSat(max(max(r.x, r.y), r.z)), o = a * (1.0 - smoothstep(0.35, 1.0, s));
    add = 0.0;
    if (s < 0.001 || a <= 0.0) return r;
    float x = max(o + (1.0 - o) * (1.0 - pow(max(1.0 - a * s * m, 0.0), 2.4)), a * m);
    return vec4(r.xyz * (a / max(x, 0.0001)), x);
}

// Less of it, in its own colour (after fxPlain: before it, what is thin turns to dark shreds).
vec4 fxFade(vec4 r, float a) { return vec4(r.xyz, r.w * a); }

// A mouse trail lies on top of the page as a thing does (the user, 2026-12-23, with a picture of white letters shining through one: "It is not on top -- it's
// compositing on what looks like "overlay" ... I don't want any of that for the trails"). What there is of it hides what is behind, all but its very rim, and
// its colour goes as much deeper as its cover is thicker: on black it is what it was.
vec4 fxFirm(vec4 r)
{
    float a = fxSat(r.w), x = 1.0 - pow(1.0 - a, 4.5);
    return a <= 0.0 ? r : vec4(max(r.xyz, fxV3(0.0)) * (a / max(x, 0.0001)), x);
}

// How much there is to see of a piece here (0..1): r its colour and cover, add how much of it is light.
float fxSeen(vec4 r, float add) { return fxSat(r.w) * mix(1.0, fxSat(max(max(r.x, r.y), r.z)), fxSat(add)); }
// Its cover, ending where its light has run out: along its own shape, wherever that is, and never along its square (the user, 2026-12-22: "I want
// it all fully rendered -- no clipping or fading on the edges please"). to: how little is nothing (spans.ts).
float fxEnd(vec4 r, float add, float to) { return fxSat(r.w) * smoothstep(to, to * 3.0 + 0.04, fxSeen(r, add)); }
// A cover as the game has to have it, which mixes in linear light: there 0.03 of white over black shows as 0.19, and all that is faint, the ends of every
// glow, stood round a piece like a box (seen 2026-12-22). So the faint of it is as faint as on the page; from a third on it is what it was.
float fxFaint(float a) { a = fxSat(a); return a * mix(pow(a, 1.2), 1.0, smoothstep(0.0, 0.35, a)); }

// A piece added to an object: its distance, colour (screen values) and surface:
//   0.0 to 0.99 plain, that rough;  1.0 to 1.99 metal, that rough;  2.0 to 2.99 glows;  3.0 to 3.99 gem, glass
float fxU(float d, float e, vec3 c, float k, inout vec4 s) { if (e < d) { s = vec4(c, k); return e; } return d; }

// A piece of a ribbon: the quadratic curve from (-hc, 0) over (k.x, k.y) to (hc, 0), px round the middle of its chord; k.z is how far along the
// ribbon it begins, px, and its half width is what h.y has over the bend. t and sd are its age at both ends (0..1). q: where along and across, in
// half widths, the age there, and its share where two pieces meet. They are cut by the same edge; lap: how far over it they go, px (a hair for what
// covers, half a px for light, which then takes its share q.w: the two make one). 0: not on it.
float fxRib(vec2 u, vec2 h, vec3 k, float t, float sd, float lap, inout vec4 q)
{
    float W = max(h.y - abs(k.y) * 0.25, 0.5), hc = max(h.x - W, 0.01), best = 1e9, f = 0.0;
    vec2 p = u * h + vec2(0.0, k.y * 0.25), A = vec2(-hc, 0.0), C = vec2(k.x, k.y), B = vec2(hc, 0.0), a1 = C - A, b1 = B - C;
    if (dot(b1, b1) < 1.0) { b1 = a1 / max(length(a1), 1.0); B = C + b1; }
    if (dot(a1, a1) < 1.0) { a1 = b1 / max(length(b1), 1.0); A = C - a1; }
    FX_LOOP for (int i = 0; i < 9; i++)
    {
        float g = float(i) * 0.125;
        vec2 d = A + (2.0 * g) * a1 + (g * g) * (b1 - a1) - p;
        if (dot(d, d) < best) { best = dot(d, d); f = g; }
    }
    FX_LOOP for (int i = 0; i < 4; i++)
    {
        vec2 d = A + (2.0 * f) * a1 + (f * f) * (b1 - a1) - p, v = 2.0 * mix(a1, b1, f);
        f = clamp(f - clamp(dot(d, v) / max(dot(v, v), 1e-3), -0.2, 0.2), -0.5, 1.5);
    }
    float over = f < 0.5 ? dot(p - A, a1) / max(length(a1), 1e-3) : dot(B - p, b1) / max(length(b1), 1e-3);
    // The pieces lap by 0.04 px (no pinholes), a hair past the join and not on it: joins are at half px, a pixel's own middle, where both pieces drew it and
    // a thin line ran across the trail (the user's picture, 2026-12-22). With a wide lap they fade into each other instead.
    if (lap > 0.1 ? (f < 0.12 || f > 0.88) && over < -lap : (f < 0.12 && over < 0.06 - lap) || (f > 0.88 && over < -0.06 - lap)) return 0.0;
    float share = f < 0.12 || f > 0.88 ? clamp(0.5 + over, 0.0, 1.0) : 1.0;
    f = clamp(f, 0.0, 1.0);
    vec2 d = p - (A + (2.0 * f) * a1 + (f * f) * (b1 - a1)), v = normalize(mix(a1, b1, f) + vec2(1e-4, 0.0));
    float y = (v.x * d.y - v.y * d.x) / W, len = (4.0 * hc + length(a1) + length(b1)) / 3.0, age = mix(t < 8.0 ? t : fract(t), sd, f), x = (k.z + f * len) / W;
    // Where the stroke begins it comes to a point, like any stroke.
    y /= max(sqrt(fxSat(x / 1.6)), 0.02);
    // And where it ends at a hand that rests: from 8 on, t's whole numbers are four times the px from here to its tip (trail.ts). Under 8 it is the age
    // alone: the stroke goes on, or its tip is new.
    if (t >= 8.0) y /= max(sqrt(fxSat(((floor(t) - 8.0) * 0.25 - f * len) / (1.6 * W))), 0.02);
    if (abs(y) >= 1.0 || age >= 1.0) return 0.0;
    q = vec4(x, y, age, share);
    return W;
}

// Blut Vene as the anime draws it (the user, 2026-12-23: "mimic it from the anime and make it hyperrealistic"): no tree and no bolt, but bands, even in width, blunt at
// their ends, side by side; broken into lengths that lie a little out of line, two of them coming together or parting, softly. They run along p.y, one to a step of 1 in
// p.x. Where the middle of band c is at height y (id: its number round the edge; ba: they stand in twos on one stem at p.y = 0):
float fxBlutAt(float y, float c, float id, float ba)
{
    float pa = c - 2.0 * floor(c * 0.5), g = id - pa, u = y * 0.46 + 11.0 * fxH1(g * 2.3), i = floor(u), m = mix(step(0.60, fxH1(i * 1.73 + g * 5.1)), step(0.60, fxH1(i * 1.73 + 1.73 + g * 5.1)), smoothstep(0.15, 0.85, u - i)), f0 = 0.1 + 2.4 * fxH1(g * 6.1 + 2.0);
    m = mix(m, smoothstep(f0 + 1.3, f0, y) * step(0.42, fxH1(g * 8.3 + 1.0)), ba); return c + 0.5 + (pa < 0.5 ? 0.5 : -0.5) * m + 0.13 * sin(y * 0.9 + id * 2.1) + 0.05 * sin(y * 2.1 + id * 4.7);
}
// k: how many go round (even, on their stems; 0: they only lie side by side), another place each time, where they begin, how far they reach. g: half a band's width, a pixel, how wide a step of
// p.x is there, how many bands there are to each side (0: no end); all in p.y's measure. x: the band, y: the light it throws into the skin, z: how far along it, w: across (-1..1).
vec4 fxBlut(vec2 p, vec4 k, vec4 g)
{
    vec4 o = vec4(0.0, 0.0, 0.0, 0.0); float ce = floor(p.x), y = p.y, ba = step(0.5, k.x), be = 99.0; if (y > k.w + 0.8 || y < k.z - 0.8 || k.w < 0.05) return o;
    FX_LOOP for (int i = 0; i < 5; i++)
    {
        float c = ce + float(i) - 2.0, id = (k.x > 0.5 ? c - k.x * floor(c / k.x) : c) + k.y, si = g.w > 0.5 ? abs(c + 0.5) / g.w : 0.0; if (si > 1.0) continue;
        float h0 = fxH1(id * 3.31), h1 = fxH1(id * 7.17 + 3.0), x0 = fxBlutAt(y, c, id, ba), sl = (fxBlutAt(y + 0.05, c, id, ba) - x0) * 20.0 * g.z, fq = 0.26 + 0.22 * h1, u = y * fq + 7.0 * h0, pc = floor(u), fr = u - pc, hp = fxH1(pc * 2.7 + id * 1.9), h2 = fxH1(pc * 4.1 + id * 3.7 + 5.0), no = 0.60 * si * si, gp = 0.030 + 0.040 * h2;
        // (A length that isn't there: how far to the one before it or after it, so that their light ends by itself.)
        float at = hp < no ? min(fxH1(pc * 2.7 + 2.7 + id * 1.9) < no ? 9.0 : 1.0 - fr, fxH1(pc * 2.7 - 2.7 + id * 1.9) < no ? 9.0 : fr) + gp : abs(fr - 0.5) - 0.5 + gp;
        float w = g.x * (0.80 + 0.35 * hp) * (0.72 + 0.40 * fxN2(vec2(y * 1.7, id)) + 0.16 * fxN2(vec2(y * 8.0, id + 0.4 * step(0.0, p.x - x0)))), dv = ((p.x - x0) * g.z - (h2 - 0.5) * 0.40 * g.x) / sqrt(1.0 + sl * sl), en = max(max(at / fq, y - mix(k.w - 1.3 * h0, k.w * (0.40 + 0.60 * h0), ba)), k.z + mix(1.3 * h1, step(0.66, h1) * k.w * (0.15 + 1.1 * (h1 - 0.66)), ba) - y), ro = 0.85 * w;
        vec2 q = vec2(abs(dv) - w + ro, en + ro); float d = length(max(q, fxV2(0.0))) + min(max(q.x, q.y), 0.0) - ro, m = max(d, 0.0);
        o.x = max(o.x, smoothstep(0.7 * g.y, -0.7 * g.y, d) * min(1.0, 0.3 + w / g.y)); o.y = max(o.y, 0.62 * exp(-m / (1.3 * g.x)) + 0.38 * exp(-m / (4.2 * g.x)));
        if (d < be) { be = d; o.z = y / g.x + 17.0 * (abs(x0 - floor(x0 + 0.5)) < 0.16 ? floor(id * 0.5) : id); o.w = clamp(dv / w, -1.0, 1.0); }
    }
    return o;
}
// The skin over what glows in the flesh: how much of the light comes up through it here. Fine plates with darker creases, pores, relief lit from above, uneven flesh; plates of about 1.
float fxSkin(vec2 p)
{
    vec3 k = fxShards(p); vec2 q = p * 1.55; return (0.60 + 0.40 * smoothstep(0.0, 0.10, abs(k.x - 0.5))) * (0.35 + 1.3 * fxF2(p * 0.30)) * (1.0 + 1.1 * (fxN2(q) - fxN2(q + vec2(-0.20, 0.32))) + 0.20 * clamp(k.y - k.z, -1.0, 1.0)) * (1.0 - 0.55 * smoothstep(0.78, 0.90, fxN2(p * 1.75 + fxV2(9.0))));
}
// What is in a band: stretches of it deep, stretches bright, a few white, all sliding along; blood that streams lengthwise in threads and clots, a few ticks across it, round and wet. How hot it is.
// mo: how far it has run, px: a pixel; in half widths.
float fxBlutIn(vec4 v, float mo, float px)
{
    float l = v.z - mo, a = v.w, se = smoothstep(0.60, 0.15, px), b = 0.72 * fxN2(vec2(l * 0.17, 3.7)) + 0.28 * fxN2(vec2(l * 0.62, 9.0 + 0.9 * a)), w = fxN2(vec2(l * 0.45, 21.0)) - 0.5, g = fxF2(vec2(a * 1.3 + 1.6 * w + 4.0, l * 0.60)), th = fxThread(fxN2(vec2(a * 3.4 + 2.6 * w + 9.0 * g, l * 0.42)), 3.0), ti = fxThread(fxN2(vec2(a * 0.7 + 2.0, l * 4.2)), 4.0), n = sqrt(max(1.0 - a * a, 0.0)), sp = exp(-pow((a + 0.36 + 0.16 * w) * 5.5, 2.0)) * smoothstep(0.34, 0.62, fxN2(vec2(l * 0.85, 31.0)));
    float q = mix(mix(0.46, 0.20, smoothstep(0.50, 0.34, b)), 0.78, smoothstep(0.62, 0.76, b)); return q * mix(1.0, 0.18 + 1.05 * g + 0.55 * th * (0.4 + g) + 0.14 * ti, se) * (0.50 + 0.55 * n) + 0.42 * sp * n * se + 0.07 * smoothstep(0.75, 0.97, abs(a)) * se;
}
// Flakes that have come off something: small, square, each turned its own way. z: how many to 1, de: how many places hold one, o: how far gone they are.
float fxFlakes(vec2 p, float z, float de, float o, float px)
{
    vec2 g = p * z, i = floor(g); float h = fxH2(i), h2 = fxH2(i + fxV2(7.7)); if (h > de) return 0.0;
    vec2 v = abs(fxR(g - i - fxV2(0.5) - (vec2(h2, fract(h * 531.0)) - fxV2(0.5)) * 0.4, 6.28 * fract(h * 917.0))) - vec2(0.07, 0.17) * (0.45 + 0.55 * h2) * (1.0 - o); return smoothstep(px * z, -px * z, max(v.x, v.y)) * step(o, 0.99);
}
// BUTTONS LIT AT THE SAME TIME MELT INTO ONE SHAPE (the user, 2026-12-24: "please blend them together if one is above another, to make it like a voxel in that regard
// but dont actually turn it into a voxel please"): where two outlines come near each other they are one, with a soft throat between them, like two drops that touch.
// Every material draws along fxEdge, so it is done there and in fxGone, and no material knows of it. What is told of the others (themes/buttons/near.ts; the game:
// SenshiFxPiece.ush), in rooms: how many (up to 3); the middle from this one's and half the size; the corners' radius, how far it is there (0..1), 1 = one of the
// two lies inside the other. fxByS: how far this one is there itself.
FX_VAR float fxByN = 0.0;
FX_VAR float fxByS = 1.0;
FX_VAR vec4 fxByA = vec4(0.0, 0.0, 0.0, 0.0);
FX_VAR vec4 fxByB = vec4(0.0, 0.0, 0.0, 0.0);
FX_VAR vec4 fxByC = vec4(0.0, 0.0, 0.0, 0.0);
FX_VAR vec3 fxByAr = vec3(0.0, 0.0, 0.0);
FX_VAR vec3 fxByBr = vec3(0.0, 0.0, 0.0);
FX_VAR vec3 fxByCr = vec3(0.0, 0.0, 0.0);
// a: how far outside its own edge the point is; d, n: the same of the joined shape, and its way out; w: how much of what is here is this one's.
// Up to the middle between the two each draws all of it, and past it only a little way, thinning out: over what the other draws there, so there is no seam and
// it doesn't matter which lies on top. One that goes sinks away, and the throat lets go. (One loop, not one after the other: it is copied to wherever it is asked for.)
void fxMeet(vec2 p, float a, inout float d, inout vec2 n, inout float w)
{
    FX_LOOP for (int i = 0; i < 3; i++)
    {
        if (float(i) + 0.5 > fxByN) break;
        vec4 o = i == 0 ? fxByA : i == 1 ? fxByB : fxByC; vec3 m = i == 0 ? fxByAr : i == 1 ? fxByBr : fxByCr;
        vec2 v = p - o.xy, si = vec2(v.x < 0.0 ? -1.0 : 1.0, v.y < 0.0 ? -1.0 : 1.0), q = abs(v) - max(o.zw - fxV2(m.x), fxV2(0.0)), g = max(q, fxV2(0.0)); float l = length(g), f = l + min(max(q.x, q.y), 0.0) - m.x, K = 0.62;
        if (m.z > 0.5)
        {
            // One lies inside the other: neither changes its outline. The inner one has the other's face to itself and ends at its edge, the outer one stays off the inner one.
            w *= 1.0 - smoothstep(0.0, 0.13, (m.z < 1.5 ? f : -f) - 1.2 * (1.0 - m.y));
        }
        else
        {
            g = (l > 1e-4 ? g / l : q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * si;
            // (Well inside the other there is nothing of it.)
            f = (f < -0.3 ? -0.6 - f : f) + 1.2 * (1.0 - m.y);
            // The throat: where the two edges face each other. Along two that go the same way it runs on straight, or a row of tabs would get a hump at every gap; a
            // narrow gap between two is filled whole.
            float x = a + 1.2 * (1.0 - fxByS) - f, lo = min(d, f), h = max(K - abs(d - f), 0.0) / K, c = 1.0 - dot(n, g), more = 0.25 * K * h * h * smoothstep(1.0, 0.35, lo) * (smoothstep(0.0, 0.9, c) + 0.8 * smoothstep(1.2, 2.0, c));
            w *= (1.0 - smoothstep(0.0, 0.13, x)) * mix(1.0, smoothstep(1.0, 0.78, a), smoothstep(0.0, 0.1, x));
            n = normalize(mix(g, n, clamp(0.5 + 0.5 * (f - d) / K, 0.0, 1.0)) + vec2(1e-5, 0.0)); d = lo - more;
        }
    }
}

// A button's outline (themes/buttons/button.ts has the same sums). p: from its middle, y down, b half its size, r its corners' radius, all in rooms (what is
// round it, the effect's place, is one room wide). Gives how far outside its edge p is, how far along it (0..1, clockwise from the left end of its top;
// measured a little outside, so that square corners have a length too), how long it is, and n, the way out.
vec3 fxRim(vec2 p, vec2 b, float r, inout vec2 n)
{
    vec2 e = max(b - fxV2(r), fxV2(0.0)), q = clamp(p, -e, e), v = p - q; float l = length(v), d = l - r;
    if (l > 1e-4) n = v / l;
    else
    {
        vec2 m = e - abs(p);
        if (m.x < m.y) { n = vec2(p.x < 0.0 ? -1.0 : 1.0, 0.0); q.x = n.x * e.x; d = -m.x - r; }
        else { n = vec2(0.0, p.y < 0.0 ? -1.0 : 1.0); q.y = n.y * e.y; d = -m.y - r; }
    }
    float w = 2.0 * e.x, g = 2.0 * e.y, c = 1.5707963 * (r + 0.3), L = 2.0 * (w + g) + 4.0 * c, an = atan2(n.x, -n.y); if (an < -1e-4) an += 6.2831853;
    float s = an < 1.5706 ? q.x + e.x : an < 3.1414 ? w + q.y + e.y : an < 4.7122 ? w + g + e.x - q.x : 2.0 * w + g + e.y - q.y;
    return vec3(d, (s + c * an / 1.5707963) / L, L);
}
// The same, with the outlines of the others lit now melted into it (fxMeet).
vec3 fxEdge(vec2 p, vec2 b, float r, inout vec2 n)
{
    vec3 E = fxRim(p, b, r, n); if (fxByN < 0.5) return E;
    float d = E.x, w = 1.0; fxMeet(p, E.x, d, n, w); return vec3(d, E.y, E.z);
}
// How much of what is at p is this button's, and not another's.
float fxMine(vec2 p, vec2 b, float r)
{
    vec2 q = abs(p) - max(b - fxV2(r), fxV2(0.0)), n = vec2(1.0, 0.0); float a = length(max(q, fxV2(0.0))) + min(max(q.x, q.y), 0.0) - r, d = a, w = 1.0;
    fxMeet(p, a, d, n, w); return w;
}
// How much of a button's effect is to be drawn at a point: its own share, where it has melted together with another (fxMine), and what is left of its pointing half on its way out, 1 while the pointer is there (the user, 2026-12-23: "Make sure you add in the animations for
// fading in button effects please -- and fading out."). It draws itself back round the edge, both ways, to where the pointer left: what stands out farthest goes
// first, and it frays into threads as it goes. k.z is under 0 then: themes/buttons/button.ts goneCode has how far (0..254) and where to (32 places) in it.
float fxGone(vec2 u, vec2 h, vec3 k, float sd)
{
    float mine = fxByN < 0.5 ? 1.0 : fxMine(u * h / (k.x * h.y), h / (k.x * h.y) - fxV2(1.0), k.y); if (k.z >= 0.0 || mine <= 0.0) return mine;
    float RM = k.x * h.y, n = -floor(k.z) - 1.0, to = floor(n / 256.0), g = (n - 256.0 * to) / 254.0; vec2 p = u * h / RM, w = fxV2(0.0);
    vec3 E = fxRim(p, h / RM - fxV2(1.0), k.y, w); if (E.x >= 1.0) return 0.0;
    vec2 ci = vec2(cos(E.y * 6.2831853), sin(E.y * 6.2831853)) * E.z / 6.2831853; float s = 2.0 * abs(fract(E.y - to / 32.0 + 0.5) - 0.5), d = max(E.x, 0.0);
    // The threads lie along the edge, pulled in at their own speeds, thinner towards their ends, a little wavy.
    float n0 = fxF3(vec3(ci * 1.6, 40.0 * sd)), n1 = fxF3(vec3(ci * 3.2, 3.0 * d + 7.0 * sd)), th = d * 10.0 + 7.0 * (n1 - 0.5) + 4.0 * n0, n2 = fxN3(vec3(ci * 0.9, th + 11.0 * sd)), n3 = fxN3(vec3(ci * 2.2 + fxV2(5.0), 2.3 * th));
    float v = 1.0 - s - 0.26 * d - mix(-0.50, 1.36, g) + 0.26 * (n0 - 0.5) + 0.30 * (n1 - 0.5) + 0.42 * (n2 - 0.5) + 0.20 * (n3 - 0.5);
    return mine * mix(1.0, smoothstep(-0.03, 0.09, v), smoothstep(0.0, 0.10, g));
}
`;var H=a(71772),L=a(14537),N=a(45834),O=a(69347),P=a(66195),X=a(24035),U=a(37401),M=a(52733),C=a(1779),G=a(2937),I=a(72803),W=a(83035),j=a(43369),D=a(6741),K=a(81599),Q=a(57933),$=a(33093),Y=a(70644),J=a(90543),Z=a(50611),ee=a(67680),et=a(58216),ea=a(43260),ei=a(7269),eo=a(71957);let es=e=>[C.r,e,C.S].join("\n"),en={"blood-chains":{kind:{pace:1,wide:1,tailWhenWanted:!0,link:2.6,ring:.8,own:function(e,t,a,i){if("arrow"===e||"text"===e||"copy"===e||"context-menu"===e)i.ring(.7223999999999999,-.9588,9.1,2,-.85,0,-1.2*t,0);else if("pointer"===e)i.none(),i.arrow(),a.tail=.45,a.want=1,i.ring(.7223999999999999,-.9588,9.1,2,-.85,6.3,-1.2*t);else if("grab"===e||"grabbing"===e){let o="grabbing"===e,s=o?2.4:5.6,n=s+(o?6.2:4.2);i.none();for(let e=0;e<3;e++){let t=-E/2+(e-1)*2.0944*(o?1:.8),a=v(t),r=w(t);i.to(e,s*a,s*r,n*a,n*r,2.5,.05)}i.ring(0,0,o?8.1:9.2,.8,o?E/2:E/2+.8,o?6.3:4.68,-1.2*t),a.want=o?1:.3,a.tx=0,a.ty=-9}else"wait"===e&&(a.s[52]=-.84*t);if(a.lean)for(let e of[1,2])a.s[6*e+3]=0},sparks:!0,fit:e=>({text:.68,wait:.86,crosshair:.83,"not-allowed":.7,grab:.86,grabbing:.73,move:.77,cell:.7,"zoom-in":.55,"zoom-out":.55,"ew-resize":.78,"ns-resize":.78,"nwse-resize":.8,"nesw-resize":.8,"nw-resize":.88,"ne-resize":.88,"sw-resize":.88,"se-resize":.88,"w-resize":.96,"e-resize":.96,"n-resize":.96,"s-resize":.96})[e]??.58},draw:N.q},hogyoku:{kind:{pace:.8,wide:1.02,tailWhenWanted:!1,link:2.6,ring:.62,fit:e=>({pointer:.8,text:.65,wait:.82,crosshair:.81,"not-allowed":.64,grab:.81,grabbing:.75,move:.75,cell:.7,"zoom-in":.52,"zoom-out":.52,"ew-resize":.75,"ns-resize":.75,"nwse-resize":.79,"nesw-resize":.79,"nw-resize":.88,"ne-resize":.88,"sw-resize":.88,"se-resize":.88,"w-resize":.96,"e-resize":.96,"n-resize":.96,"s-resize":.96})[e]??.58},draw:U.P},snow:{kind:eo.G.snow,draw:ee.M},phone:{kind:eo.G.phone,draw:es(K.x)},back:{kind:eo.G.back,draw:es(H.I)},scatter:{kind:eo.G.scatter,draw:es($.x)},ties:{kind:eo.G.ties,draw:es(et._)},night:{kind:eo.G.night,draw:es(j.L)},rods:{kind:eo.G.rods,draw:es(Q.h)},body:{kind:eo.G.body,draw:es(O.$)},shop:{kind:eo.G.shop,draw:es(Z.f)},bells:{kind:eo.G.bells,draw:es(L.z)},two:{kind:eo.G.two,draw:es(ei.l)},took:{kind:eo.G.took,draw:es(ea.s)},bow:{kind:eo.G.bow,draw:es(P.b)},names:{kind:eo.G.names,draw:es(W.X)},fire:{kind:eo.G.fire,draw:es(X.Z)},hurry:{kind:eo.G.hurry,draw:es(M.H)},measured:{kind:eo.G.measured,draw:es(I.l)},shadow:{kind:eo.G.shadow,draw:es(J.x)},seen:{kind:eo.G.seen,draw:es(Y.G)},later:{kind:eo.G.later,draw:es(G.R)}},er=null;function eh(e){let t=en[e].draw,a=[D.k,t,/void pDraw/.test(t)?"":D.T].join("\n"),i=new Set,o=[],s=e=>{for(let[,t]of e.matchAll(/\b(fx\w+)\s*\(/g)){let e=function(){if(er)return er;for(let e of(er={},B.matchAll(/^(?:float|vec[234]|void) (\w+)\(/gm))){let t=0,a=B.indexOf("{",e.index);do t+="{"===B[a]?1:"}"===B[a]?-1:0,a++;while(t);er[e[1]]=B.slice(e.index,a)}return er}()[t];!e||i.has(t)||(i.add(t),s(e.slice(e.indexOf("{"))),o.push(e))}};return s(a),`${o.join("\n")}
${a}`}let el=`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`,ef=["uB","uW","uR","uQ","uN","uL","uF","uAt","uG"],ec=`
void main()
{
    pB0 = uB[0]; pB1 = uB[1]; pB2 = uB[2]; pB3 = uB[3]; pB4 = uB[4]; pB5 = uB[5]; pB6 = uB[6]; pB7 = uB[7]; pW0 = uW[0]; pW1 = uW[1]; pW2 = uW[2]; pW3 = uW[3];
    pR = uR; pQ = uQ; pN0 = uN[0]; pN1 = uN[1]; pN2 = uN[2]; pL = uL; pF0 = uF[0]; pF1 = uF[1]; pG = uG;
    pDraw(gl_FragCoord.xy * uAt.z + uAt.xy, uAt.z); o = vec4(sqrt(clamp(pC, 0.0, 1.0)), pA);
}`,ed=`#version 300 es
precision highp float; precision highp sampler3D; uniform sampler2D uS; uniform sampler3D uT; uniform ivec3 uK; uniform float uTone; out vec4 o;
void main() { ivec2 p = (ivec2(gl_FragCoord.xy) - uK.yz) * uK.x; vec4 s = vec4(0.0); for (int y = 0; y < uK.x; y++) for (int x = 0; x < uK.x; x++) { vec4 c = texelFetch(uS, p + ivec2(x, y), 0); s += vec4(c.rgb * c.rgb, c.a); } s /= float(uK.x * uK.x); vec3 c = s.a > 0.001 ? pow(clamp(s.rgb / s.a, 0.0, 1.0), vec3(1.0 / 2.2)) : vec3(0.0); if (uTone > 0.5) c = texture(uT, (c * (uTone - 1.0) + 0.5) / uTone).rgb; o = vec4(c * s.a, s.a); }`;class ex{shader(e,t){let a=this.gl,i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}link(e){let t=this.gl,a=t.createProgram(),i=this.shader(t.FRAGMENT_SHADER,e);return t.attachShader(a,this.vs),t.attachShader(a,i),t.linkProgram(a),a}prog(e){let t=this.gl,a=this.progs.get(e);if(!a&&(a={p:this.link(`${this.head}uniform vec4 uB[8]; uniform vec4 uW[4]; uniform vec4 uR; uniform vec4 uQ; uniform vec4 uN[3]; uniform vec4 uL; uniform vec4 uF[2]; uniform vec4 uAt; uniform float uG; out vec4 o;
${this.code(e)}
${ec}`),at:{},ok:!1},this.progs.set(e,a),this.par))return null;if(!a.ok){if(this.par&&!t.getProgramParameter(a.p,this.par.COMPLETION_STATUS_KHR))return null;if(!t.getProgramParameter(a.p,t.LINK_STATUS))throw Error(`${e}: ${t.getProgramInfoLog(a.p)} ${t.getAttachedShaders(a.p).map(e=>t.getShaderInfoLog(e)).join("\n").slice(0,900)}`);for(let e of ef)a.at[e]=t.getUniformLocation(a.p,e);a.ok=!0}return a}ready(e){return!!this.prog(e)}tone(e,t,a){let i=this.gl,o=this.tones.get(e);if(((null==o?void 0:o.code)??0)===t||(o&&(i.deleteTexture(o.tex),this.tones.delete(e)),!t))return;let s=a(),n=i.createTexture();for(let[e,t]of(i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_3D,n),i.texImage3D(i.TEXTURE_3D,0,i.RGBA8,24,24,24,0,i.RGBA,i.UNSIGNED_BYTE,s),[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE]]))i.texParameteri(i.TEXTURE_3D,e,t);this.tones.set(e,{code:t,tex:n})}draw(e,t,a,i,o,s){let n=arguments.length>6&&void 0!==arguments[6]&&arguments[6],r=arguments.length>7&&void 0!==arguments[7]?arguments[7]:[-20,20-o/s],h=this.prog(e),l=this.gl;if(!h)return!1;let f=s*t.fit,c=f<1.9?4:f<2.9?3:2,d=o*c;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.tex),this.size<d&&(this.size=d,l.deleteTexture(this.tex),this.tex=l.createTexture(),l.bindTexture(l.TEXTURE_2D,this.tex),l.texStorage2D(l.TEXTURE_2D,1,l.RGBA8,d,d),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.NEAREST),l.bindFramebuffer(l.FRAMEBUFFER,this.fb),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,this.tex,0)),l.disable(l.BLEND),l.bindFramebuffer(l.FRAMEBUFFER,this.fb),l.viewport(0,0,d,d),l.useProgram(h.p);let x=h.at;l.uniform4fv(x.uB,t.b),l.uniform4fv(x.uW,t.w),l.uniform4fv(x.uR,t.r),l.uniform4fv(x.uQ,t.q),l.uniform4fv(x.uN,t.n),l.uniform4fv(x.uL,t.l),l.uniform4fv(x.uF,t.f),l.uniform4f(x.uAt,r[0]/t.fit,r[1]/t.fit,1/(f*c),0),l.uniform1f(x.uG,+!!n),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(a,i,o,o),l.useProgram(this.down);let p=this.tones.get(e);return l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_3D,(null==p?void 0:p.tex)??null),l.uniform1f(this.downAt.tone,24*!!p),l.uniform3i(this.downAt.k,c,a,i),l.drawArrays(l.TRIANGLES,0,3),!0}constructor(e,t,a){i(this,"canvas",void 0),i(this,"head",void 0),i(this,"code",void 0),i(this,"gl",void 0),i(this,"down",void 0),i(this,"progs",void 0),i(this,"tex",void 0),i(this,"fb",void 0),i(this,"size",void 0),i(this,"vs",void 0),i(this,"par",void 0),i(this,"downAt",void 0),i(this,"tones",void 0),this.canvas=e,this.head=t,this.code=a,this.progs=new Map,this.size=0,this.tones=new Map;const o=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,desynchronized:!1});if(!o)throw Error("no WebGL 2 here");this.gl=o,this.par=o.getExtension("KHR_parallel_shader_compile"),this.vs=this.shader(o.VERTEX_SHADER,el),this.down=this.link(ed),this.downAt={k:o.getUniformLocation(this.down,"uK"),tone:o.getUniformLocation(this.down,"uTone")},o.useProgram(this.down),o.uniform1i(o.getUniformLocation(this.down,"uT"),1),this.tex=o.createTexture(),this.fb=o.createFramebuffer(),o.bindVertexArray(o.createVertexArray())}}class ep{feel(e,t){var a;let i,o=this.life;this.calm=t,o.calm=0!==t,o.size=e.size,o.glide=1===t?0:e.glide,o.ease=1===t?null:(a=e.ease,(i=m.find(e=>e.id===a))?{e:i.out,s:.28*i.long}:null)}over(e){var t;this.state=e,this.stirred=(null==(t=this.last)?void 0:t.t)??-9,e?this.life.state=e:this.spark(null)}tick(e){this.zero??(this.zero=e.t);let t=this.last,a={...e,t:e.t-this.zero};t&&a.x===t.x&&a.y===t.y&&a.down===t.down||(this.stirred=a.t),this.last=a,this.life.moved(a.t,a.x/a.scale,a.y/a.scale),this.life.down=a.down,this.asked||(this.asked=!0,this.soon(()=>{this.asked=!1,this.draw()}))}draw(){let e=this.last,t=this.life;if(this.paint.gl.isContextLost())throw Error("the graphics card was taken away");if(!this.state||1===this.calm&&e.t-this.stirred>=1.2){Math.abs(e.t-this.said)>=.2&&(this.said=e.t,this.give(new Uint8Array(2)));return}let a=t.frame(e.t),i=e.scale*t.size,o=Math.round(20*i);1===this.calm&&(a.sparks=0),this.game.picture(this.id,a,Math.ceil(56*i)+2,i,o,!this.calm,t.glide),this.spark(a)}spark(e){var t,a;let i=(null==e?void 0:e.sparks)??0;(i||this.lit)&&(this.lit=i>0,this.sparks({sparks:i,sp:e?e.sp.slice(0,5*i):new Float32Array(0),z:(null==e?void 0:e.z)??1,ox:(null==(t=this.last)?void 0:t.ox)??0,oy:(null==(a=this.last)?void 0:a.oy)??0}))}constructor(e,t,a,o,s){i(this,"id",void 0),i(this,"paint",void 0),i(this,"give",void 0),i(this,"sparks",void 0),i(this,"soon",void 0),i(this,"life",void 0),i(this,"game",void 0),i(this,"last",void 0),i(this,"zero",void 0),i(this,"state",void 0),i(this,"calm",void 0),i(this,"stirred",void 0),i(this,"said",void 0),i(this,"asked",void 0),i(this,"lit",void 0),this.id=e,this.paint=t,this.give=a,this.sparks=o,this.soon=s,this.last=null,this.zero=null,this.state=null,this.calm=0,this.stirred=-9,this.said=-9,this.asked=!1,this.lit=!1,this.life=new _(en[e].kind),this.game=new V(t,a,!0)}}let eu=null,em=!1;function ev(e){if(!em){let t;em=!0,eu=null,t={t:"broken",why:String((null==e?void 0:e.message)??e)},self.postMessage(t)}}let ew=e=>function(){for(var t=arguments.length,a=Array(t),i=0;i<t;i++)a[i]=arguments[i];if(!em)try{e(...a)}catch(e){ev(e)}},eg=null,ey=new MessageChannel;ey.port1.onmessage=ew(()=>{let e=eg;eg=null,null==e||e()});let eb=e=>{eg=e,ey.port2.postMessage(0)};self.onmessage=ew(e=>{let t=e.data;"open"===t.t?function(e){let{id:t,url:a,code:i,table:o,feel:s,calm:n}=e,r=new ex(new OffscreenCanvas(1,1),"#version 300 es\nprecision highp float; precision highp int;\n#define FX_VAR\n#define FX_LOOP\nfloat atan2(float y, float x) { return atan(abs(y) < 1e-6 ? 1e-6 : y, x); }\n",eh),h=new WebSocket(a);h.binaryType="arraybuffer",o&&r.tone(t,i,()=>o),(eu=new ep(t,r,e=>{h.readyState===WebSocket.OPEN&&h.bufferedAmount<1048576&&h.send(e)},e=>{let t;return t={t:"sparks",...e},self.postMessage(t)},eb)).feel(s,n),h.onmessage=ew(e=>{let t=function(e){let t=new DataView(e);return t.byteLength<40||2!==t.getUint16(0,!0)?null:{down:(1&t.getUint16(2,!0))!=0,t:t.getFloat64(8,!0),x:t.getFloat32(16,!0),y:t.getFloat32(20,!0),scale:t.getFloat32(24,!0)||1,ox:t.getFloat32(28,!0),oy:t.getFloat32(32,!0)}}(e.data);t&&(null==eu||eu.tick(t))}),h.onclose=()=>ev("the game has closed the line");let l=ew(()=>{if(r.ready(t)&&h.readyState===WebSocket.OPEN)self.postMessage({t:"ready"});else setTimeout(l,40)});l()}(t):"feel"===t.t?null==eu||eu.feel(t.feel,t.calm):null==eu||eu.over(t.state)})}},n={};function r(e){var t=n[e];if(void 0!==t)return t.exports;var a=n[e]={exports:{}};return s[e](a,a.exports,r),a.exports}r.m=s,r.x=()=>{var e=r.O(void 0,["34468"],()=>r(47908));return r.O(e)},r.d=(e,t)=>{for(var a in t)r.o(t,a)&&!r.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:t[a]})},r.f={},r.e=e=>Promise.all(Object.keys(r.f).reduce((t,a)=>(r.f[a](e,t),t),[])),r.u=e=>"static/js/async/"+e+".5af68fdd.js",r.miniCssF=e=>""+e+".css",r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),e=[],r.O=(t,a,i,o)=>{if(a){o=o||0;for(var s=e.length;s>0&&e[s-1][2]>o;s--)e[s]=e[s-1];e[s]=[a,i,o];return}for(var n=1/0,s=0;s<e.length;s++){for(var[a,i,o]=e[s],h=!0,l=0;l<a.length;l++)(!1&o||n>=o)&&Object.keys(r.O).every(e=>r.O[e](a[l]))?a.splice(l--,1):(h=!1,o<n&&(n=o));if(h){e.splice(s--,1);var f=i();void 0!==f&&(t=f)}}return t},r.p="/",t=r.x,r.x=()=>r.e("34468").then(t),a={98789:1},r.f.i=(e,t)=>{a[e]||importScripts(r.p+r.u(e))},o=(i=self.webpackChunkseanime_web=self.webpackChunkseanime_web||[]).push.bind(i),i.push=e=>{var[t,i,s]=e;for(var n in i)r.o(i,n)&&(r.m[n]=i[n]);for(s&&s(r);t.length;)a[t.pop()]=1;o(e)},r.x()})();