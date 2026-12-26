// Wet paint on the graphics card. Each Paint keeps a "trail" picture of where the
// brush has been (rg = push, b = wetness) and a drawing shader that reads it.
{
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const HEAD=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec2 R;uniform float t;uniform sampler2D T;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s/.9375;}
`;
const TRAIL=HEAD+`uniform vec2 A,B,V;uniform float F;
void main(){float k=R.x/R.y;vec2 q=v-texture(T,v).xy*.014;vec3 c=texture(T,q).xyz;
 vec2 e=vec2(.004,0.);float a=n(v*vec2(k,1.)*7.+t*.12);vec2 cu=vec2(n(v*vec2(k,1.)*7.+e.yx*20.+t*.12)-a,a-n(v*vec2(k,1.)*7.+e.xy*20.+t*.12))*9.;
 c.xy=c.xy*.972+cu*c.z*.05;c.z*=.988;
 vec2 s=vec2(k,1.),pa=(v-A)*s,ba=(B-A)*s;float m=clamp(dot(pa,ba)/max(dot(ba,ba),1e-7),0.,1.),d=length(pa-ba*m);
 float g=exp(-d*d/.0105)*F;c.xy=mix(c.xy,clamp(V,-2.,2.),g*.4);c.z=min(1.,c.z+g*.55);o=vec4(c,1.);}`;
const S=(gl,type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
window.Paint=class{
 constructor(cv,frag,scale=1){this.cv=cv;this.scale=scale;const gl=this.gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});
  if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))throw Error('no webgl');
  const mk=f=>{const p=gl.createProgram();gl.attachShader(p,S(gl,gl.VERTEX_SHADER,VS));gl.attachShader(p,S(gl,gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const a=gl.getActiveUniform(p,i);u[a.name]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}};
  this.show=mk(HEAD+frag);this.step=mk(TRAIL);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  this.tex=[];this.a=[.5,.5];this.b=[.5,.5];this.vel=[0,0];this.force=0;this.size();
  cv.addEventListener('webglcontextlost',()=>document.documentElement.classList.add('nogl'))}
 size(){const c=this.cv,d=Math.min(devicePixelRatio||1,1.6)*this.scale,w=Math.max(2,Math.round(c.clientWidth*d)),h=Math.max(2,Math.round(c.clientHeight*d));if(c.width===w&&c.height===h&&this.fb)return;c.width=w;c.height=h;
  const gl=this.gl,th=180,tw=Math.max(60,Math.round(th*w/h));this.fb?.forEach(f=>{gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)});this.tw=tw;this.th=th;
  this.fb=[0,1].map(()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,tw,th,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[k,x]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return{t,f}})}
 // slot 1.. : pictures the drawing shader can read, by name
 image(slot,name,src){const gl=this.gl,o=this.tex[slot]??={t:gl.createTexture()};o.name=name;gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);for(const[k,x]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x)}
 brush(x,y,f=1){const r=this.tw/this.th;this.vel=[(x-this.b[0])*26*r,(y-this.b[1])*26];this.b=[x,y];this.force=Math.min(1,f*(.15+Math.hypot(...this.vel)*1.2))}
 set(pr,vals){const gl=this.gl;for(const k in vals){const u=pr.u[k];if(!u)continue;const x=vals[k];u[1]===gl.SAMPLER_2D?gl.uniform1i(u[0],x):x.length===2?gl.uniform2f(u[0],x[0],x[1]):gl.uniform1f(u[0],x)}}
 draw(vals,time){const gl=this.gl;let[a,b]=this.fb;gl.activeTexture(gl.TEXTURE0);
  gl.useProgram(this.step.p);gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,this.tw,this.th);gl.bindTexture(gl.TEXTURE_2D,a.t);this.set(this.step,{T:0,R:[this.tw,this.th],t:time,A:this.a,B:this.b,V:this.vel,F:this.force});gl.drawArrays(gl.TRIANGLES,0,3);
  this.a=[...this.b];this.force*=.6;this.fb=[b,a];
  gl.useProgram(this.show.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,this.cv.width,this.cv.height);gl.bindTexture(gl.TEXTURE_2D,b.t);const s={T:0,R:[this.cv.width,this.cv.height],t:time,...vals};this.tex.forEach((x,i)=>x&&(s[x.name]=i));this.set(this.show,s);gl.drawArrays(gl.TRIANGLES,0,3)}
};
// The room: daylight, then evening bleeding in like wet pigment, then one light, then away.
window.ROOM=`uniform sampler2D D,E,N;uniform float a,b,x,i,z;
float fr(float p,float base,float q){return p*1.55-(base*.62+q*.7);}
float rim(float f){return exp(-pow((f-.012)/.03,2.))+.45*exp(-pow((f-.05)/.09,2.));}
void main(){vec4 T0=texture(T,v);float k=R.x/R.y;float q=fbm(v*vec2(k,1.)*2.4+3.)*.72+fbm(v*vec2(k,1.)*11.)*.28;q=smoothstep(.22,.78,q);
 float sw=max(1.02*k,1.53),sh=sw*1333./2000.;vec2 c=vec2(.492,.366),s=vec2((v.x-.5)*k/sw+c.x,(1.-v.y)/sh);s=c+(s-c)/z;vec2 aw=abs(s-c)-vec2(.142,.142);float keep=smoothstep(0.,.07,max(aw.x,aw.y));s-=vec2(T0.x,-T0.y)*.014*keep;s.y=1.-s.y;
 vec3 day=texture(D,s).rgb,du=texture(E,s).rgb,ni=texture(N,s).rgb;
 float ar=length((vec2(s.x,1.-s.y)-c)*vec2(1.5,1.))/.95;
 vec3 tur=vec3(.11,.80,.74),lap=vec3(.07,.15,.62),em=vec3(0.,.48,.34);
 float f1=fr(a,1.-v.x,q)+T0.z*1.3,m1=smoothstep(0.,.035,f1);vec3 col=mix(day,du,m1);col=mix(col,mix(lap,tur,smoothstep(.2,.8,v.x+q-.5)),rim(f1)*.62*(1.-step(1.4,a*1.55)));
 float f2=fr(b,clamp(1.-ar,0.,1.),q)-T0.z*.9*step(.001,b),m2=smoothstep(0.,.05,f2);col=mix(col,ni,m2);col=mix(col,mix(em,lap,q),rim(f2)*.5*step(.001,b)*(1.-smoothstep(.85,1.,b)*.6));
 col+=du*T0.z*.28*m2;
 vec3 ink=vec3(.004,.133,.169);float f4=fr(i,clamp(ar,0.,1.),q);col=mix(ink,col,smoothstep(0.,.05,f4));col=mix(col,tur,rim(f4)*.8*step(.001,i)*(1.-smoothstep(.9,1.,i)));
 float f3=fr(x,clamp(ar,0.,1.),q),al=1.-smoothstep(0.,.03,f3);col=mix(col,mix(tur,lap,smoothstep(.3,.7,q)),smoothstep(-.2,-.01,f3)*step(.001,x));
 o=vec4(col*al,al);}`;
// The footer: marbled paper, with the name floating in it.
window.MARBLE=`uniform sampler2D W;
void main(){vec4 T0=texture(T,v);float k=R.x/R.y;vec2 p=(v-T0.xy*.035)*vec2(k,1.)*1.7;float s=t*.035;
 vec2 q=vec2(fbm(p+s),fbm(p+vec2(5.2,1.3)-s)),r=vec2(fbm(p+3.4*q+vec2(1.7,9.2)+s*1.4),fbm(p+3.4*q+vec2(8.3,2.8)-s));float f=fbm(p+3.6*r);
 vec3 ink=vec3(.004,.10,.17),lap=vec3(.055,.13,.58),pea=vec3(0.,.36,.42),em=vec3(0.,.40,.28),tur=vec3(.11,.77,.72);
 vec3 c=mix(ink,lap,smoothstep(.32,.62,f));c=mix(c,pea,smoothstep(.45,.75,r.x));c=mix(c,em,smoothstep(.5,.78,q.y)*.85);
 float w=f*9.+r.y*5.;float ln=1.-smoothstep(0.,.10,abs(fract(w)-.5));c=mix(c,tur,ln*.55*smoothstep(.38,.6,r.y));c=mix(c,ink,(1.-smoothstep(0.,.06,abs(fract(w*.5+.2)-.5)))*.5);
 c=mix(c,tur,smoothstep(.15,.9,T0.z)*.55*(.5+.5*sin(f*30.)));
 c*=mix(1.,.72,smoothstep(.62,.95,v.y));
 vec2 d=(r-.5)*.012+T0.xy*.03;float m=texture(W,v-d).r;float veil=smoothstep(.60,.72,f)*.32;
 vec3 pa=mix(vec3(.945,.98,.965),tur,ln*.22);c=mix(c,pa,m*(1.-veil));
 float g=texture(W,v-d).g;c=mix(c,vec3(.824,.647,.29),g*.96);o=vec4(c,1.);}`;
}
