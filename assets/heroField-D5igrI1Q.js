import{WebGLRenderer as R,Scene as S,PerspectiveCamera as T,BufferGeometry as B,BufferAttribute as F,Color as z,ShaderMaterial as I,Vector2 as p,Points as O,Group as _,EllipseCurve as k,LineLoop as G,LineBasicMaterial as W,Clock as j}from"./three-Bgwg4Gxo.js";import{I as q}from"./index-D9tYrSF6.js";import"./gsap-BqEcbG5D.js";function X(i){const o=new R({antialias:!1,alpha:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(devicePixelRatio,1.75)),i.appendChild(o.domElement);const m=new S,n=new T(50,1,.1,100);n.position.z=9;const v=Math.round(9e3*q()),c=new Float32Array(v*3),f=new Float32Array(v);for(let e=0;e<v;e++){const t=Math.random()*Math.PI*2,u=Math.random()<.72,a=u?3.2+(Math.random()-.5)*1.6*Math.random():1+Math.random()*9;c[e*3]=Math.cos(t)*a*1.25,c[e*3+1]=Math.sin(t)*a,c[e*3+2]=(Math.random()-.5)*(u?1.4:6),f[e]=Math.random()}const l=new B;l.setAttribute("position",new F(c,3)),l.setAttribute("seed",new F(f,1));const d={uTime:{value:0},uMouse:{value:new p(0,0)},uPx:{value:o.getPixelRatio()},uColor:{value:new z(document.documentElement.dataset.theme==="light"?"#050505":"#f5f5f7")},uBlue:{value:new z("#B79CFF")}},h=new I({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime; uniform vec2 uMouse; uniform float uPx;
      attribute float seed; varying float vA; varying float vB;
      void main(){
        vec3 p = position;
        float t = uTime * (0.08 + seed * 0.12);
        float c = cos(t), s = sin(t);
        p.xy = mat2(c,-s,s,c) * p.xy;
        p.z += sin(uTime * 0.6 + seed * 20.0) * 0.25;
        vec2 d = p.xy - uMouse * vec2(6.5, 3.8);
        float f = exp(-dot(d,d) * 0.35);
        p.xy += normalize(d + 1e-4) * f * 1.4;
        vB = f;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.2 + seed * 2.2 + f * 3.0) * uPx * (8.0 / -mv.z);
        vA = 0.25 + seed * 0.55;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform vec3 uBlue; varying float vA; varying float vB;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(mix(uColor, uBlue, clamp(vB*1.6,0.0,1.0)), vA * smoothstep(0.5, 0.0, d));
      }`}),E=new O(l,h);m.add(E);const s=new _;for(let e=0;e<3;e++){const t=new k(0,0,4.4+e*1.3,3.4+e*1.1,0,Math.PI*2),u=new B().setFromPoints(t.getPoints(160)),a=new G(u,new W({color:e===1?8011007:9474200,transparent:!0,opacity:e===1?.5:.18}));a.rotation.x=.2*e,a.rotation.y=-.3+e*.25,s.add(a)}m.add(s);const w=new p,r=new p,g=e=>{const t=i.getBoundingClientRect();w.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height*2-1))};window.addEventListener("pointermove",g);const M=()=>{const e=i.clientWidth,t=i.clientHeight;o.setSize(e,t),n.aspect=e/t,n.updateProjectionMatrix()};M();const x=new ResizeObserver(M);x.observe(i);let y=!0;const P=new IntersectionObserver(([e])=>y=e.isIntersecting);P.observe(i);const b=new MutationObserver(()=>d.uColor.value.set(document.documentElement.dataset.theme==="light"?"#050505":"#f5f5f7"));b.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const L=new j;let C=0;const A=()=>{if(C=requestAnimationFrame(A),!y)return;const e=L.getElapsedTime();r.lerp(w,.06),d.uTime.value=e,d.uMouse.value.copy(r),s.rotation.z=e*.04,s.rotation.x=r.y*.25,s.rotation.y=r.x*.3,n.position.x=r.x*.5,n.position.y=r.y*.3,n.lookAt(0,0,0),o.render(m,n)};return A(),()=>{cancelAnimationFrame(C),x.disconnect(),P.disconnect(),b.disconnect(),window.removeEventListener("pointermove",g),l.dispose(),h.dispose(),o.dispose(),o.domElement.remove()}}export{X as mountHeroField};
