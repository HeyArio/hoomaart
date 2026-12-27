// Hooma's eye, a painting. It paints itself, stroke over stroke, while you come round to the spot it is
// meant to be seen from. Its colours are mixed from the works of the evening on show; no work is cut or copied.
{
const NOISE=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`,
LIDS=`float up(float u){u=min(abs(u),.999)*sign(u);return .47*pow(1.-pow(abs(u),2.1),.85)+.05*u;}float lo(float u){u=clamp(u,-.999,.999);return -.33*pow(1.-u*u,.9)+.05*u;}`;
// groups: 0 white, 1 iris, 2 skin, 3 light in the eye, 4 lashes, 5 the closing lid
const VS=`#version 300 es
layout(location=0) in vec2 q;layout(location=1) in vec4 a0;layout(location=2) in vec4 a1;layout(location=3) in vec3 aT;layout(location=4) in vec4 aU;layout(location=5) in vec3 aA;
uniform mat4 M;uniform vec3 C;uniform vec4 S;uniform vec4 B;uniform vec2 G;
out vec2 vQ,vE;out vec3 vT,vA;out vec4 vI;out vec2 vO;
${LIDS}
mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){float k=S.x,off=S.y,e=S.z,sd=a1.z,g=a1.w,l=a1.x,w=a1.y,bl=B.x;vec2 c=a0.xy;
 float gap=up(c.x)-lo(c.x),lift=G.y*.34*max(0.,1.-c.x*c.x);
 // the iris rides round a ball: it narrows as it turns away
 if(g>.5&&g<1.5){vec2 f=vec2(1.-1.1*G.x*G.x,1.-1.4*G.y*G.y);c=vec2(0,${.06})+G+(c-vec2(0,${.06}))*f;l*=mix(f.x,1.,abs(sin(a0.w)));}
 if(g>2.5&&g<3.5)c+=G*.62;
 if(aU.z>.5&&g<4.5)c.y+=lift-(gap+lift)*bl*.97;
 if(g>4.5){c.y+=lift-(gap+lift)*bl*aU.z;w*=smoothstep(0.,.2,bl);}
 vec3 P=vec3(c.x*k,(c.y-off)*k,-1.)*a0.z;float near=smoothstep(.25,1.5,length(P-C)),d=k*a0.z*near;
 vec2 o=vec2(q.x*l,q.y*w+aU.x*q.x*q.x);
 if(g>3.5&&g<4.5){o=vec2((q.x+1.)*l,q.y*w*mix(1.,.10,q.x*.5+.5)+aU.x*(q.x+1.)*(q.x+1.)*.25);o=r(a0.w)*o;if(aU.z>.5)o.y*=mix(1.,-.75,bl);}else o=r(a0.w)*o;
 vec3 p=vec3(o*d,0);p.xz=r((1.-e)*(sd-.5)*.9)*p.xz;vec3 m=normalize(-P),x=normalize(cross(vec3(0,1,0),m)),y=cross(m,x);gl_Position=M*vec4(P+x*p.x+y*p.y+m*p.z,1);
 vQ=q;vE=c+o;vT=aT;vA=aA;vI=vec4(sd,g,a1.x/a1.y,aU.w);vO=vec2(aU.y,lift);
}`;
const FS=`#version 300 es
precision highp float;in vec2 vQ,vE;in vec3 vT,vA;in vec4 vI;in vec2 vO;uniform vec4 B;uniform vec4 S;out vec4 o;${NOISE}${LIDS}
float ridge(float x,float y,float s){return .55*n(vec2(x*.05+s,y*5.+s))+.26*n(vec2(x*.09+s,y*12.+s))+.30*smoothstep(0.,.35,1.-abs(y));}
void main(){float g=vI.y,sd=vI.x*61.,x=vQ.x,y=vQ.y,R=vI.z,A=1.;
 // laid down from one end to the other, bristle by bristle
 float done=clamp((B.y-vO.x)/.13,0.,1.);A=min(A,(done*2.5-1.-x-.35*n(vec2(y*7.,sd)))*6.);
 float px=length(vec2(dFdx(y),dFdy(y)))+1e-5;
 if(g<3.5||g>4.5){float rag=.03+min(.9,1.7/R)*n(vec2(y*5.+sd,sign(x)*7.+sd));A=min(A,(1.-abs(x)-rag)*R/px);A=min(A,(1.-abs(y)-.24*n(vec2(x*R*.8+sd,sign(y)*5.)))/px);
  A=min(A,(n(vec2(x*R*.22+sd,y*9.+sd))-.50*smoothstep(.15,1.,x))*5.);}else A=min(A,(1.-abs(y))/px);
 float shade=vI.w;
 if(g<1.5){float U=up(vE.x)+vO.y,L=lo(vE.x);U-=(U-L)*B.x*.97;float e=min(U-vE.y,vE.y-L);A=min(A,e*90.);shade*=.40+.60*smoothstep(0.,.23,U-vE.y);shade*=.80+.20*smoothstep(0.,.12,vE.y-L);}
 if(g>2.5&&(g<3.5||g>4.5)){float U=up(vE.x)+vO.y;U-=(U-lo(vE.x))*B.x*.97;A=min(A,(g<3.5?U-vE.y:vE.y-U+.004)*90.);}
 if(g>2.5&&g<3.5)A*=1.-S.w;
 if(A<.02)discard;
 // the paint stands up: ridges left by the bristles catch the light from the upper left
 float H=ridge(x*R,y,sd),Hy=ridge(x*R,y+.07,sd);vec2 up2=vec2(dFdx(y),dFdy(y))/px;float li=clamp((H-Hy)/.07*dot(up2,vec2(-.5,.85)),-2.2,2.2);
 vec3 c=mix(vT,vA,smoothstep(.36,.66,n(vec2(x*R*.12+sd*3.,y*4.+sd))));c*=shade*(1.+li*(g>3.5&&g<4.5?0.:.10));c+=pow(max(0.,li*.5),3.)*.07*shade;
 o=vec4(c,clamp(A,0.,1.));}`;
const DV=`#version 300 es
layout(location=0) in vec2 q;uniform mat4 M;uniform vec4 D;uniform vec2 R;out vec2 v;void main(){v=q;gl_Position=M*vec4(D.x+q.x*R.x*1.1,D.y+q.y*R.y*1.1,D.z,1);}`,DF=`#version 300 es
precision highp float;in vec2 v;uniform vec4 K;out vec4 o;void main(){float r=length(v)*1.1,a=atan(v.y,v.x);if(r>1.+.018*sin(a*9.)+.012*sin(a*23.+1.))discard;o=vec4(K.rgb*K.a,K.a);}`;
const BV=`#version 300 es
layout(location=0) in vec2 q;out vec2 v;void main(){v=q;gl_Position=vec4(q,.9999,1);}`,BF=`#version 300 es
precision highp float;in vec2 v;uniform vec4 K;out vec4 o;void main(){vec2 p=(v-K.xy)*vec2(K.z,1);float r=length(p);vec3 c=mix(vec3(.036,.238,.255),vec3(.020,.150,.180),smoothstep(0.,1.05,r));c=mix(c,vec3(.013,.095,.122),smoothstep(.8,2.1,r));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)*.012;o=vec4(c,1);}`;
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o},
 sub=(a,b)=>a.map((v,i)=>v-b[i]),nor=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(c,t)=>{const z=nor(sub(c,t)),x=nor(crs([0,1,0],z)),y=crs(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,c),-dot(y,c),-dot(z,c),1])},
 persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])},hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),lum=c=>c[0]*.3+c[1]*.59+c[2]*.11,
 // the paint is mixed a little greyer than it comes out of the tube; only the iris keeps most of its colour
 calm=(c,k)=>{const l=lum(c);return c.map(v=>l+(v-l)*k)};
const FOV=Math.PI/6,PV=.06,PR=.190,PD=8.6,OFF=.10;
// every stroke: where, which way, how long and wide, in what colour, how near, and when it is laid
function plan(){let a=7;const R=()=>(a=(a*16807)%2147483647)/2147483647,L=[],even=(i,s)=>[(i*.7548776662+s)%1,(i*.5698402910+s*.37)%1],pick=a=>a[Math.floor(R()*a.length)],cu=v=>Math.max(-.999,Math.min(.999,v)),st=(v,a,b)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},
 up=u=>.47*Math.pow(1-Math.pow(Math.abs(cu(u)),2.1),.85)+.05*u,lo=u=>-.33*Math.pow(1-cu(u)**2,.9)+.05*u,sl=(f,u)=>Math.atan((f(cu(u+.02))-f(cu(u-.02)))/.04);
 // m: how much of the evening's own colour goes into the mix
 const put=(u,v,ang,l,w,c,d0,d1,g,f,o0,o1,m,b=0,z=0)=>L.push({u,v,a:ang,l,w,c:hex(c),d:d0+R()*(d1-d0),g,f,o:o0+R()*(o1-o0),m,b,z,s:R()});
 // the ground: long strokes that flow round the eye the way hair or water would, dark far out, lighter as they near it
 const ground=(n,U,V0,V1,f,Q)=>{for(let i=0;i<n;i++){const E=Q?even(i,U):[R(),R()],u=(E[0]*2-1)*U,v=V0+E[1]*(V1-V0),top=v>PV-.02,q=Math.pow(Math.abs(u)/1.08,2.2)+Math.pow(Math.abs(v-.03)/(top?.50:.37),2);if(q<.93||(f&&!f(u,v)))continue;
  const gu=2.2*Math.pow(Math.abs(u)/1.08,1.2)*Math.sign(u)/1.08,gv=2*(v-.03)/(top?.25:.137),an=Math.atan2(-gu,gv)+(R()-.5)*.22+.16*Math.sin(u*3+v*4),far=st(q,1,top?7:6),k=.7+far*.7,
  side=u>0?.86:1.04,c=Q?(far<.3?pick(['#0c6a6b','#0f7774']):far<.6?pick(['#07494f','#0a4d5c']):pick(['#042f39','#052b45'])):far<.14?pick(top?['#2fb5aa','#1a9f97','#55c9bd','#158f8a']:['#167f7c','#10706f','#25938b']):far<.38?pick(['#0f7977','#0c6a6c','#128079','#1d5a92']):far<.7?pick(['#075459','#08484f','#0b5e62','#143c80']):pick(['#04363f','#053f47','#032d36','#0c2a5e']);
  put(u,v,an,(Q?.17+R()*.10:.085+R()*.085)*k,(Q?.040+R()*.018:.013+R()*.012)*k,c,(Q?13.4:12)+far*2.5,(Q?13.9:13)+far*2.5,2,(.86+R()*.24)*(1.06-far*.38)*side,(Q?0:.05)+(1-far)*.16,(Q?.08:.14)+(1-far)*.22,Q?.12:.20,-(.012+R()*.02)*k*Math.sign(gv||1)*(1-far*.6))}};
 ground(1000,2.3,-1.15,1.3,0,1);ground(460,1.15,-2.4,2.4,(u,v)=>v>1.2||v<-1.05,1);ground(1500,2.2,-1.1,1.2);ground(900,1.1,-2.35,2.3,(u,v)=>v>1.1||v<-1);
 // the white: cool greys turning like a ball
 for(let i=0;i<700;i++){const Q=i<330,E=Q?even(i,.2):[R(),R()],u=E[0]*2-1,A=lo(u),b=up(u),v=A+(b-A)*(E[1]*1.1-.05),z=Math.min(1,(b-A)/.42),s=1-.42*st(Math.abs(u),.40,1);put(u,v,(v-.05)*-.9*Math.sign(u)*Math.abs(u)+(R()-.5)*(Q?.25:.4),(Q?.10+R()*.05:.050+R()*.06)*(.35+.65*z),(Q?.032+R()*.012:.010+R()*.012)*(.45+.55*z),Q?pick(['#d3e4e4','#dbeae8']):pick(['#eaf3f0','#dcebea','#cfe2e6','#e6efec','#c2d8e2']),Q?11.6:10.6,Q?12:11.5,0,s*(.95+R()*.08),Q?.28:.36,Q?.42:.52,Q?.03:.07,.006)}
 for(const s of[-1,1])for(let i=0;i<26;i++){const u=s*(.84+R()*.13),A=lo(u),b=up(u);put(u,A+(b-A)*R(),R()*3,.020+R()*.02,.007+R()*.005,pick(['#c79a96','#a9b9c4','#9fc4c2']),10.2,10.6,0,.8,.44,.52,.2)}
 // the iris: a wash, a dark rim painted round it, long fibres, then the bright ones where light gathers low
 const ray=(n,r0,r1,l0,l1,w0,w1,cs,d0,d1,f,o0,o1,m,tan)=>{for(let i=0;i<n;i++){const t=(i+R()*.9)/n*6.2832,r=r0+R()*(r1-r0);put(Math.cos(t)*r,PV+Math.sin(t)*r,t+(tan?1.5708:0)+(R()-.5)*(tan?.12:.16),l0+R()*(l1-l0),w0+R()*(w1-w0),pick(cs),d0,d1,1,f*(.86+.40*st(-Math.sin(t+.45),-.2,1)),o0,o1,m,tan?-.010:0)}};
 ray(260,.17,.32,.045,.07,.014,.022,['#0d5f78','#0c4a78','#0a6f78'],10,10.5,.9,.46,.56,.35);
 ray(150,.325,.352,.045,.07,.009,.015,['#062a4e','#07324a','#0a2360'],9.4,9.8,.8,.52,.60,.10,1);
 ray(330,.235,.31,.035,.062,.006,.011,['#1a9fa0','#2a78c8','#158a80','#2f9fd0'],8.9,9.4,1.02,.54,.68,.62);
 ray(250,.195,.265,.028,.052,.005,.009,['#5fe0d2','#8fe8dc','#57c9e8','#bff2e6'],8.7,8.9,1.05,.60,.74,.66);
 ray(110,.186,.200,.022,.036,.006,.010,['#04203c','#06243a'],8.62,8.7,.9,.60,.70,.05,1);
 // the skin of the upper lid, the crease above it, and both rims
 for(let i=0;i<300;i++){const h=R(),u=-.99+R()*2.02,k=1-Math.pow(Math.abs(cu(u*.93)),3);put(u,up(u)+.012+h*.105*k,sl(up,u)+(R()-.5)*.12,.055+R()*.045,.010+R()*.009,h>.72?pick(['#0f8f8b','#128a94']):pick(['#3fd0c2','#62dccf','#27b9ad','#8fe6da']),6.6,7.6,2,.92+R()*.2,.62,.80,.22,-.010)}
 for(let i=0;i<120;i++){const h=i/119,u=-.95+h*1.98,k=Math.sin(Math.min(1,h*1.02)*3.1);put(u,up(cu(u*.92))+.055+.075*k+(R()-.5)*.016,sl(up,u*.9),.055+R()*.045,.007+R()*.009,pick(['#142a8c','#1b3fc0','#0a2360','#0c3f6e']),6.2,6.6,2,.9+R()*.3,.72,.84,.12,-.012)}
 for(let i=0;i<150;i++){const u=-1.0+i/149*2.03;put(u,(Math.abs(u)>1?up(1*Math.sign(u))+(u-Math.sign(u))*.5:up(u))+R()*.012,sl(up,u),.035+R()*.03,.007+R()*.007,pick(['#052b3c','#08384a','#0a2360']),5.6,6.0,2,1,.74,.86,.05,-.006,1)}
 for(let i=0;i<170;i++){const h=R(),u=-.97+R()*1.95;put(u,lo(u)-.006-h*.055,sl(lo,u)+(R()-.5)*.1,.045+R()*.04,.007+R()*.008,h<.35?pick(['#8fe6da','#5fd6c9','#b5e6da']):pick(['#1cb0a4','#14827f','#0f7472']),6.8,7.6,2,.95,.66,.82,.20,.008)}
 for(let i=0;i<460;i++)put(-.98+even(i,.4)[0]*1.96,0,0,.07+R()*.05,.020+R()*.018,pick(['#3fd0c2','#27b9ad','#1aa79d','#62dccf']),6.1,6.5,5,.9+R()*.2,.62,.80,.2,-.008,even(i,.4)[1]);for(const p of L)if(p.g===5){p.v=up(p.u);p.a=sl(up,p.u)*(1-p.z)+sl(lo,p.u)*p.z}
 // lashes, each one flick of a thin brush
 for(let i=0;i<96;i++){const n=i%3,h=((i-n)/96+n*.0045+R()*.004),u=-.90+h*1.88,t=1.95-u*1.05+(n-1)*.10+(R()-.5)*.12,l=(.030+R()*.026+(n===1?.016:0))*(.55+.85*h)*(1-.5*Math.pow(Math.abs(u),6));put(u,up(u)+.002,t,l,.0062+R()*.0036,pick(['#021721','#041f2e','#081a48']),4.6,5.4,4,1,.84,.95,0,(u<-.1?.05:-.05)*(.5+R()),1)}
 for(let i=0;i<56;i++){const h=(i+R()*.7)/56,u=-.66+h*1.5,t=-1.65+u*.75+(R()-.5)*.3;put(u,lo(u)-.010,t,.014+R()*.012,.0034+R()*.002,pick(['#05283a','#08384a']),5,6,4,1,.84,.94,0,.006)}
 // the light in the eye goes on last
 for(const[u,v,l,w,t]of[[-.105,.196,.052,.017,.5],[-.090,.172,.046,.014,.45],[-.122,.216,.030,.011,.55],[.098,-.052,.026,.008,.6],[.112,-.038,.018,.006,.6]])put(u,v,t,l,w,'#ffffff',8.45,8.55,3,1.02,.93,.97,0,.004);
 return L}
window.HoomaEye=class{
 constructor(cv){const gl=this.gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl)throw Error('gl');this.cv=cv;this.q=1;this.L=plan();
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
  this.P=prog(VS,FS);this.D=prog(DV,DF);this.B=prog(BV,BF);const buf=(d,loc,n,st=0,off=0,div=0,b)=>{b??=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);if(d)gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,st,off);gl.vertexAttribDivisor(loc,div);return b};
  const S=[];for(let i=0;i<=6;i++)S.push(i/3-1,1,i/3-1,-1);this.L.sort((a,b)=>a.d-b.d);this.data=new Float32Array(this.L.length*18);
  this.va=gl.createVertexArray();gl.bindVertexArray(this.va);buf(new Float32Array(S),0,2);this.ib=buf(this.data,1,4,72,0,1);buf(0,2,4,72,16,1,this.ib);buf(0,3,3,72,32,1,this.ib);buf(0,4,4,72,44,1,this.ib);buf(0,5,3,72,60,1,this.ib);
  this.vd=gl.createVertexArray();gl.bindVertexArray(this.vd);buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]),0,2);gl.bindVertexArray(null)}
 // mix the paint: each stroke keeps its own light and dark, and takes its hue from the evening's works
 mix(works){const Z=40,c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),pal=[];c.width=c.height=Z;works.forEach(m=>{g.drawImage(m,0,0,Z,Z);try{pal.push(g.getImageData(0,0,Z,Z).data)}catch{}});
  let a=11;const R=()=>(a=(a*16807)%2147483647)/2147483647,own=p=>{const lt=lum(p.c);let best=p.c,top=-1e9;for(let t=0;t<20;t++){const d=pal[Math.floor(R()*pal.length)],i=Math.floor(R()*Z*Z)*4,v=[d[i]/255,d[i+1]/255,d[i+2]/255],s=Math.max(...v)-Math.min(...v),q=-Math.abs(lum(v)-lt)*1.6+s*(p.g===1?1.5:p.g?.4:-.3)-R()*.35;if(q>top){top=q;best=v}}const k=Math.min(2.4,Math.max(.4,lt/Math.max(.05,lum(best))));return best.map(v=>Math.min(1,v*k))},mx=(x,y,t)=>x.map((v,i)=>v+(y[i]-v)*t);
  this.L.forEach((p,i)=>{let c1=p.c,c2=p.c.map(v=>Math.min(1,v*(.80+R()*.44)));if(pal.length&&p.m){c1=mx(p.c,own(p),p.m);c2=mx(c2,own(p),p.m)}const k=p.g===1?.86:.80;c1=calm(c1,k);c2=calm(c2,k);this.data.set([p.u,p.v,p.d,p.a,p.l,p.w,p.s,p.g,...c1,p.b,p.o,p.z,p.f,...c2],i*18)});
  const gl=this.gl;gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);gl.bufferData(gl.ARRAY_BUFFER,this.data,gl.STATIC_DRAW)}
 size(){const c=this.cv,d=Math.min(devicePixelRatio||1,1.75)*this.q,w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}this.a=w/h}
 fit(){const h=Math.tan(FOV/2),tall=this.a<.8;return{h,k:Math.min(h*this.a*(tall?1.0:.70),h*1.25),off:tall?-.18:OFF,z:tall?6.6:8.2}}
 // where the pupil sits on the screen, 0..1 from the top left
 spot(){const{h,k,off}=this.fit();return[.5,.5-(PV-off)*k/h/2]}
 // e 0 loose .. 1 on the spot; paint 0 .. 1 how much is painted; into 0 .. 1 through the pupil; gx gy where it looks; blink 0..1
 draw({e,paint=1,into,gx,gy,blink,hole}){this.size();const gl=this.gl,{h,k,off,z}=this.fit(),f=(1-e)*.24;
  const pd=[gx*k,(PV+gy-off)*k,-1],dist=into>0?8.5*Math.pow(into,1.15):0;let c=[Math.sin(f)*z,(1-e)*.6,-8.2+Math.cos(f)*z+(8.2-z)*e],t=[0,(1-e)*.15,-8.2];
  if(into>0){const s=1-into;c=[c[0]*s+pd[0]*dist,c[1]*s+pd[1]*dist,-dist];t=[c[0]+t[0]*s+pd[0]*into*.6,c[1]+pd[1]*into*.6,c[2]-z]}
  const M=mul(persp(FOV,this.a,.05,60),look(c,t));gl.viewport(0,0,this.cv.width,this.cv.height);gl.colorMask(true,true,true,true);gl.clearColor(.035,.13,.155,1);gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
  let P=this.B;gl.useProgram(P.p);gl.depthMask(false);gl.uniform4f(P.u.K,0,(PV-off)*k/h*e,this.a,0);gl.bindVertexArray(this.vd);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);
  // edges are smoothed by coverage; the canvas itself stays solid until the pupil opens
  const strokes=()=>{const P=this.P;gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.M,false,M);gl.uniform3f(P.u.C,...c);gl.uniform4f(P.u.S,k,off,e,hole);gl.uniform4f(P.u.B,blink,paint*1.15,0,0);gl.uniform2f(P.u.G,gx,gy);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,hole>0);gl.bindVertexArray(this.va);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,14,this.L.length);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,true)};
  strokes();const r=PR*k*PD*Math.min(1,Math.max(0,(paint-.52)/.12));P=this.D;gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.M,false,M);gl.uniform4f(P.u.D,pd[0]*PD,pd[1]*PD,-PD,0);gl.uniform2f(P.u.R,r*(1-1.1*gx*gx),r*(1-1.4*gy*gy));gl.uniform4f(P.u.K,.020,.040,.075,1-hole);gl.bindVertexArray(this.vd);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
};
}
