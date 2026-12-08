/* Self-contained WebGL2 liquid-glass renderer. See README usage below. */
const VERTEX = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv; out vec4 outColor;
uniform vec2 uSize; uniform float uTime; uniform vec2 uPointer;
uniform int uCount; uniform vec4 uRects[12]; uniform vec4 uRadii[12];
uniform float uRim,uBend,uDisp,uZoom,uHighlight;
float sdRound(vec2 p, vec2 b, vec4 r){
 float rad=(p.x>0. ? (p.y>0.?r.y:r.z) : (p.y>0.?r.x:r.w));
 vec2 q=abs(p)-b+rad; return min(max(q.x,q.y),0.)+length(max(q,0.))-rad;
}
vec3 bg(vec2 px){ vec2 q=px/uSize; float t=uTime;
 vec3 c=vec3(.025,.035,.075); vec2 a=vec2(.18+.07*sin(t*.23),.25+.08*cos(t*.19));
 vec2 b=vec2(.82+.08*cos(t*.17),.72+.08*sin(t*.21));
 c+=vec3(.13,.21,.48)*exp(-length((q-a)*vec2(1.,1.25))*4.2);
 c+=vec3(.30,.09,.35)*exp(-length((q-b)*vec2(1.2,1.))*4.6);
 c+=vec3(.04,.24,.29)*exp(-length((q-vec2(.52,.96))*vec2(1.5,1.))*4.);
 return c; }
void main(){ vec2 px=uv*uSize; vec3 base=bg(px); float best=1e6; int which=-1; float d=0.;
 for(int i=0;i<12;i++){ if(i>=uCount) break; vec4 r=uRects[i]; vec2 center=r.xy+r.zw*.5;
  vec4 rad=uRadii[i]; float di=sdRound(px-center,r.zw*.5,rad);
  if(di<best){best=di;which=i;d=di;} }
 if(which<0){outColor=vec4(base,1.);return;}
 vec4 rect=uRects[which], radii=uRadii[which]; vec2 center=rect.xy+rect.zw*.5, halfSize=rect.zw*.5;
 float shadowD=sdRound(px-(center+vec2(0.,5.)),halfSize+vec2(1.),radii+vec4(1.));
 float shadow=exp(-max(shadowD,0.)*.11)*.17;
 if(d>1.){ outColor=vec4(base*(1.-shadow),1.); return; }
 float inside=max(-d,0.); float t=clamp(inside/max(uRim,1.),0.,1.);
 float m=1.-sqrt(max(1.-(1.-t)*(1.-t),0.));
 float eps=1.5; vec2 grad=vec2(sdRound(px+vec2(eps,0.)-center,halfSize+vec2(1.5),radii+vec4(1.5))-sdRound(px-vec2(eps,0.)-center,halfSize+vec2(1.5),radii+vec4(1.5)),sdRound(px+vec2(0.,eps)-center,halfSize+vec2(1.5),radii+vec4(1.5))-sdRound(px-vec2(0.,eps)-center,halfSize+vec2(1.5),radii+vec4(1.5)));
 vec2 n=normalize(grad+vec2(1e-5)); vec2 offset=-n*m*uRim*uBend;
 vec2 samplePos=center+(px-center)/uZoom;
 vec3 col=vec3(bg(samplePos+offset*(1.-uDisp)).r,bg(samplePos+offset).g,bg(samplePos+offset*(1.+uDisp)).b);
 col-=max(col-vec3(.58),vec3(0.))*.7;
 vec2 lightDir=normalize(uPointer-px+vec2(1e-4)); float facing=pow(max(dot(n,lightDir),0.),5.);
 float opposite=pow(max(dot(-n,lightDir),0.),5.);
 float edge=1.-smoothstep(.25,1.25,abs(d)); col+=vec3(1.)*(edge*(uHighlight*(.50*facing+.17*opposite)));
 float aa=1.-smoothstep(-1.,1.,d); col=mix(base,col,aa); outColor=vec4(col,1.);
}`;

export function createLiquidGlass(area, options = {}) {
  if (!area) throw new Error('createLiquidGlass requires an area element');
  const defaults={rimWidth:38,bend:1.4,dispersion:.22,zoom:1.06,highlight:.9};
  let opts={...defaults,...options}, canvas, gl, raf=0, visible=true, dead=false, lastKey='', pointer={x:0,y:0};
  const style=area.style; if(getComputedStyle(area).position==='static') style.position='relative';
  style.isolation='isolate';
  const cssFallback=()=>{ area.querySelectorAll('[data-glass]').forEach(el=>{el.style.background='rgba(255,255,255,.08)';el.style.backdropFilter='blur(18px) saturate(1.6)';el.style.webkitBackdropFilter='blur(18px) saturate(1.6)';el.style.boxShadow='inset 0 1px rgba(255,255,255,.45)'; }); };
  const setup=()=>{
   canvas=document.createElement('canvas'); Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',zIndex:'-1',pointerEvents:'none'}); area.prepend(canvas);
   gl=canvas.getContext('webgl2',{alpha:false,antialias:true}); if(!gl){canvas.remove();canvas=null;cssFallback();return false;}
   const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
   const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,VERTEX));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,FRAGMENT));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));gl.useProgram(program);
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
   const uni=n=>gl.getUniformLocation(program,n); const U={size:uni('uSize'),time:uni('uTime'),pointer:uni('uPointer'),count:uni('uCount'),rects:uni('uRects[0]'),radii:uni('uRadii[0]'),rim:uni('uRim'),bend:uni('uBend'),disp:uni('uDisp'),zoom:uni('uZoom'),high:uni('uHighlight')};
   const resize=()=>{const r=area.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.max(1,Math.round(r.width*dpr));canvas.height=Math.max(1,Math.round(r.height*dpr));gl.viewport(0,0,canvas.width,canvas.height);};
   const observer=new ResizeObserver(resize);observer.observe(area);resize();
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const draw=(now)=>{if(dead)return;if(!visible||document.hidden){raf=requestAnimationFrame(draw);return;}const box=area.getBoundingClientRect(),scale=canvas.width/Math.max(1,box.width);const els=[...area.querySelectorAll('[data-glass]')].slice(0,12);const rs=[],rr=[];
    els.forEach(el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el); el.style.background='transparent';el.style.backdropFilter='none';el.style.webkitBackdropFilter='none';const x=r.left-box.left,y=r.top-box.top;rs.push(x,box.height-y-r.height,r.width,r.height);const parse=v=>{v=parseFloat(v)||0;return v>0&&v<=1?v*Math.min(r.width,r.height):v;};const vals=cs.borderTopLeftRadius.split(/\s+/).map(parse),tr=cs.borderTopRightRadius.split(/\s+/).map(parse),br=cs.borderBottomRightRadius.split(/\s+/).map(parse),bl=cs.borderBottomLeftRadius.split(/\s+/).map(parse);rr.push(vals[0]||0,tr[0]||0,br[0]||0,bl[0]||0);});
    const key=[box.width,box.height,...rs,...rr,pointer.x,pointer.y,...Object.values(opts)].join(','); if(reduce&&key===lastKey){raf=requestAnimationFrame(draw);return;} lastKey=key;
    gl.uniform2f(U.size,canvas.width,canvas.height);gl.uniform1f(U.time,reduce?0:now*.001);gl.uniform2f(U.pointer,pointer.x*scale,(box.height-pointer.y)*scale);gl.uniform1i(U.count,els.length);gl.uniform4fv(U.rects,new Float32Array(rs.map((v,i)=>i%4<2?v*scale:(i%4===2?v*scale:v*scale))));gl.uniform4fv(U.radii,new Float32Array(rr.map(v=>v*scale)));gl.uniform1f(U.rim,opts.rimWidth*scale);gl.uniform1f(U.bend,opts.bend);gl.uniform1f(U.disp,opts.dispersion);gl.uniform1f(U.zoom,opts.zoom);gl.uniform1f(U.high,opts.highlight);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(draw);};
   const onPointer=e=>{const r=area.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};};area.addEventListener('pointermove',onPointer);const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;});io.observe(area);
   raf=requestAnimationFrame(draw);
   return {resize,observer,io,onPointer,U};
  };
  let internals;
  try{internals=setup();}catch(err){canvas?.remove();canvas=null;gl=null;cssFallback();}
  const visibility=()=>{if(!document.hidden&&visible&&!dead&&!raf)raf=requestAnimationFrame(()=>{});};document.addEventListener('visibilitychange',visibility);
  return {set(next={}){opts={...opts,...next};lastKey='';return this;},refresh(){lastKey='';if(internals)internals.resize();return this;},destroy(){dead=true;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',visibility);if(internals){internals.observer.disconnect();internals.io.disconnect();area.removeEventListener('pointermove',internals.onPointer);}canvas?.remove();area.querySelectorAll('[data-glass]').forEach(el=>{el.style.removeProperty('background');el.style.removeProperty('backdrop-filter');el.style.removeProperty('-webkit-backdrop-filter');});}};
}
