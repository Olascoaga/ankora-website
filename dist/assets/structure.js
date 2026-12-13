// Interactive ribbon illustration. The gallery below retains the unmodified recordings.
import model from "./7aqf.js";

const add = (a,b) => a.map((v,i) => v+b[i]);
const sub = (a,b) => a.map((v,i) => v-b[i]);
const mul = (a,k) => a.map(v => v*k);
const dot = (a,b) => a.reduce((s,v,i) => s+v*b[i],0);
const unit = a => mul(a,1/(Math.hypot(...a)||1));
const cross = ([x,y,z],[u,v,w]) => [y*w-z*v,z*u-x*w,x*v-y*u];
const center = [41,-20,18];

// Uniform cubic B-spline. Split the trace at unobserved residues.
function curve(points,i,t) {
  const p = offset => points[Math.min(points.length-1, Math.max(0,i+offset))];
  return add(add(mul(p(-1),(1-t)**3/6), mul(p(0),(4-6*t*t+3*t**3)/6)),
    add(mul(p(1),(1+3*t+3*t*t-3*t**3)/6), mul(p(2),t**3/6)));
}

function geometry() {
  const data = [], indices = [];
  const sides = 12;
  const vertex = (p,n,color) => data.push(...sub(p,center), ...n, ...color);
  function join() {
    const b = data.length/9-sides, a = b-sides;
    for (let j=0; j<sides; j++) {
      const k=(j+1)%sides;
      indices.push(a+j,b+j,b+k,a+j,b+k,a+k);
    }
  }
  function ring(p,x,y,w,h,color,flat=false) {
    for (let j=0;j<sides;j++) {
      const a = (j+.5)*Math.PI*2/sides, c = Math.cos(a), s = Math.sin(a);
      const shape = v => flat ? Math.sign(v)*Math.sqrt(Math.abs(v)) : v;
      const u = shape(c), v = shape(s);
      vertex(add(p,add(mul(x,u*w),mul(y,v*h))),
        unit(add(mul(x,(flat?u**3:u)/w),mul(y,(flat?v**3:v)/h))), color);
    }
  }

  function ribbon(segment) {
    const points = segment.map(r=>r[2]);
    const axes = [], styles = [];
    segment.forEach(([seq,kind,p,o],i) => {
      const t = unit(sub(points[i+1]||p,points[i-1]||p));
      let v = sub(o,p);
      // For helices the ribbon width follows the local helix axis.
      if (kind==="H") v = sub(points[Math.min(i+2,points.length-1)],points[Math.max(0,i-2)]);
      v = unit(sub(v,mul(t,dot(v,t))));
      axes.push(i && dot(v,axes[i-1])<0 ? mul(v,-1) : v);
      const width = kind==="C" ? .29 : kind==="E" ? 1.34 : 1.52;
      // Approximate occlusion by local trace density.
      let density = 0;
      for (const [id,,q] of model.backbone) {
        if (Math.abs(seq-id)<=3) continue;
        const distance = sub(q,p);
        density+=Math.max(0,1-dot(distance,distance)/115);
      }
      const color = kind==="H" ? [1,.648,.297] : kind==="E" ? [1,.801,.53] : [.97,.714,.425];
      styles.push([width, kind==="C"?.29:.215, ...mul(color,1-Math.min(.34,density*.043))]);
    });
    for (let i=0;i<points.length-1;i++) {
      for (let j=0;j<8;j++) {
        const t=j/8, p=curve(points,i,t);
        const tangent=unit(sub(curve(points,i,t+.01),curve(points,i,t-.01)));
        const normal=unit(cross(tangent,curve(axes,i,t)));
        const x=unit(cross(normal,tangent));
        let [w,h,...color]=curve(styles,i,t);
        if (segment[i][1]==="E" && segment[i+1][1]!=="E") w=.24+1.84*(1-t);
        ring(p,x,normal,w,h,color,w>.45);
        if (i||j) join();
      }
    }
  }
  let part = [];
  for (const r of model.backbone) {
    if (part.length && r[0]!==part.at(-1)[0]+1) { ribbon(part); part=[]; }
    part.push(r);
  }
  ribbon(part);

  // RV2 sticks and spheres, highlighted in one color to distinguish the ligand.
  const mint=[.25,1,.86];
  for (const [a,b] of model.bonds) {
    const start=model.atoms[a], end=model.atoms[b], z=unit(sub(end,start));
    const x=unit(cross(z,[0,1,0])), y=cross(z,x);
    for (const p of [start,end]) ring(p,x,y,.23,.23,mint);
    join();
  }
  for (const p of Object.values(model.atoms)) {
    for (let k=0;k<=8;k++) {
      const lat = (k/8-.5)*Math.PI;
      for (let j=0;j<sides;j++) {
        const a=j*2*Math.PI/sides;
        const n=[Math.cos(lat)*Math.cos(a), Math.cos(lat)*Math.sin(a), Math.sin(lat)];
        vertex(add(p,mul(n,.41)),n,mint);
      }
      if (k) join();
    }
  }
  return {vertices:new Float32Array(data), indices: new Uint16Array(indices)};
}

function renderer(gl) {
  const program=gl.createProgram();
  function shader(type,source) {
    const s=gl.createShader(type);
    gl.shaderSource(s,source);
    gl.compileShader(s);
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 pos, normal, tint;
    uniform mat3 view;
    uniform vec2 scale;
    varying vec3 color, n;
    varying float depth;
    void main() {
      vec3 p=view*pos;
      n=view*normal; color=tint; depth=p.z;
      gl_Position=vec4(p.xy*scale,-p.z/80.,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec3 color, n;
    varying float depth;
    void main() {
      vec3 N=normalize(n);
      vec3 L=normalize(vec3(-.44,.76,.6));
      float diff=max(dot(N,L),0.);
      float spec=pow(max(dot(N,normalize(L+vec3(.0,.0,1.))),.0),26.);
      float rim=pow(1.-clamp(N.z,0.,1.),3.);
      float edge=max(dot(N,normalize(vec3(.91,.5,-.45))),0.);
      vec3 rgb=color*(.30+diff*.83+.42*edge)+vec3(1.,.92,.79)*(.28*spec+.19*rim);
      gl_FragColor=vec4(rgb*clamp(.84+depth*.012,.47,1.2),1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error("3D preview unavailable");
  gl.useProgram(program);
  const {vertices,indices}=geometry();
  function buffer(type,array) {
    gl.bindBuffer(type,gl.createBuffer());
    gl.bufferData(type,array,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,vertices);
  buffer(gl.ELEMENT_ARRAY_BUFFER,indices);
  ["pos","normal","tint"].forEach((name,i)=>{
    const id=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(id,3,gl.FLOAT,false,36,12*i);
  });
  const view=gl.getUniformLocation(program,"view"), scale=gl.getUniformLocation(program,"scale");
  gl.enable(gl.DEPTH_TEST);
  return (x,y,z,sx,sy)=>{
    gl.viewport(0,0,gl.canvas.width,gl.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(view,false,[0,1,2].flatMap(i=>[x[i],y[i],z[i]]));
    gl.uniform2f(scale,sx,sy);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  };
}

const canvas=document.querySelector("#protein");
const gl=canvas.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power"});
if (gl) {
  const frame=canvas.parentElement;
  const control=frame.querySelector(".rotate");
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false, playing=!motion.matches, angle=0, tilt=0, last=0, job=0;
  let draw;
  const rad=Math.PI/180;
  function paint() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w||!h||!draw) return;
    const d=Math.min(devicePixelRatio||1,2);
    if (canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)) {
      canvas.width=Math.round(w*d);
      canvas.height=Math.round(h*d);
    }
    const yaw=(-14+angle)*rad, pitch=(21+tilt)*rad, roll=36*rad;
    const right=[Math.cos(yaw),0,-Math.sin(yaw)];
    const up=[Math.sin(yaw)*Math.sin(pitch), Math.cos(pitch), Math.cos(yaw)*Math.sin(pitch)];
    const x=add(mul(right,Math.cos(roll)),mul(up,Math.sin(roll)));
    const y=sub(mul(up,Math.cos(roll)),mul(right,Math.sin(roll)));
    // Keep even the most distant trace atom in frame at all rotations.
    const r=Math.min(w/78,h/77);
    draw(x,y,cross(x,y),2*r/w,2*r/h);
  }
  function tick(now) {
    if (now-last>=32) {
      if(last) angle+=Math.min(60,now-last)*.008;
      last=now;
      paint();
    }
    job=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(job);
    last=0;
    control.setAttribute("aria-pressed",String(playing));
    if (playing && visible && !document.hidden && draw) job=requestAnimationFrame(tick);
  }
  function init() {
    try { draw=renderer(gl); } catch { return; }
    frame.classList.add("ready");
    control.hidden=false;
    canvas.tabIndex=0;
    paint();
    sync();
  }
  canvas.addEventListener("webglcontextlost",e=>{
    e.preventDefault();
    draw=null;
    control.hidden=true;
    canvas.tabIndex=-1;
    frame.classList.remove("ready");
    sync();
  });
  canvas.addEventListener("webglcontextrestored",init);
  init();
  new ResizeObserver(paint).observe(frame);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(frame);
  document.addEventListener("visibilitychange",sync);
  motion.addEventListener("change",()=>{playing=!motion.matches;sync();});
  control.addEventListener("click",()=>{playing=!playing;sync();});
  function rotate(dx,dy) {
    playing=false;
    angle+=dx;
    tilt=Math.max(-85,Math.min(85,tilt+dy));
    sync();
    paint();
  }
  canvas.addEventListener("keydown",e=>{
    const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
    if (delta) { e.preventDefault(); rotate(...delta); }
  });
  let prev;
  canvas.addEventListener("pointerdown",e=>{
    if (e.isPrimary && e.button===0) {
      canvas.setPointerCapture(e.pointerId);
      prev=e;
    }
  });
  canvas.addEventListener("pointermove",e=>{
    if (prev && canvas.hasPointerCapture(e.pointerId)) {
      rotate((prev.clientX-e.clientX)*.48,(e.clientY-prev.clientY)*.42);
      prev=e;
    }
  });
  canvas.addEventListener("lostpointercapture",()=>{prev=null;});
}
