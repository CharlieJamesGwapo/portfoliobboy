import{N as e,O as t,P as n,T as r,b as i,d as a,f as o,m as s,n as c,r as l,s as u,y as ee,z as te}from"./three-vendor-CHsgQAIU.js";import{g as d}from"./index-DI_SMPGr.js";var ne=`
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vDepth;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    // Slow individual breathing so the constellation never looks frozen.
    float pulse = 1.0 + sin(uTime * 1.4 + aSeed * 6.2831) * 0.09;
    // gl_PointSize is in *framebuffer* pixels, not CSS pixels, so uPixelRatio
    // has to be applied here.
    //
    // The sprite carries its own glow (see the fragment shader), so its
    // diameter is the diameter of the *glow*, not of the dot — roughly 29 CSS
    // px for a satellite. SIZE_SCALE was calibrated against the 2D fallback by
    // matching lit-pixel coverage across the frame: too small and the graph
    // reads as sparse specks next to the 2D version it dissolves from, too
    // large and the additive blending sums every overlap into one white mass.
    const float SIZE_SCALE = 30.0;
    gl_PointSize = aSize * pulse * uPixelRatio * (SIZE_SCALE / -mvPosition.z);
    vDepth = clamp((-mvPosition.z - 2.2) / 3.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,re=`
  precision mediump float;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.08, d);
    float halo = pow(smoothstep(0.5, 0.0, d), 2.2);
    // Further nodes dim, which is the whole depth cue on an additive scene
    // with no fog and no lighting.
    //
    // These weights are held down on purpose. Under additive blending the
    // contributions of overlapping sprites sum, so values that look correct
    // for one isolated node clip to flat white wherever three of them meet —
    // and the graph's whole point is that nodes cluster.
    float alpha = (core * 0.6 + halo * 0.36) * mix(1.0, 0.35, vDepth) * uOpacity;
    vec3 color = vColor + core * 0.3;
    gl_FragColor = vec4(color * alpha, alpha);
  }
`,f=e=>Math.min(1,Math.max(0,e));function p(p,ie,ae={}){let{maxPixelRatio:oe=1.6,onContextLost:se}=ae,{nodes:m,edges:h,core:ce}=ie,g;try{g=new te({canvas:p,alpha:!0,antialias:oe<=1.25,depth:!1,stencil:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0})}catch{return null}g.setClearColor(0,0);let _=new e,v=new r(60,1,.1,40);v.position.set(0,0,4.35);let y=new s;_.add(y);let b=m.length,x=new Float32Array(b*3),S=new Float32Array(b),C=new Float32Array(b),w=new Float32Array(b*3);for(let e=0;e<b;e+=1){let t=m[e];x[e*3]=t.x,x[e*3+1]=t.y,x[e*3+2]=t.z,S[e]=(t.core?9:6.5)*t.size,C[e]=t.seed;let n=t.core?d.coral:d.mint;w[e*3]=n[0],w[e*3+1]=n[1],w[e*3+2]=n[2]}let T=new l;T.setAttribute(`position`,new c(x,3)),T.setAttribute(`aSize`,new c(S,1)),T.setAttribute(`aSeed`,new c(C,1)),T.setAttribute(`aColor`,new c(w,3));let E=new n({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uOpacity:{value:1}},vertexShader:ne,fragmentShader:re,transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),D=new t(T,E);D.frustumCulled=!1,y.add(D);let O=new Float32Array(h.length*6),k=new Float32Array(h.length*6),le=new u(...d.mint),ue=new u(...d.coral);h.forEach((e,t)=>{for(let n=0;n<2;n+=1){let r=m[e[n]],i=t*6+n*3;O[i]=r.x,O[i+1]=r.y,O[i+2]=r.z;let a=e[n]===ce?ue:le;k[i]=a.r,k[i+1]=a.g,k[i+2]=a.b}});let A=new l;A.setAttribute(`position`,new o(O,3)),A.setAttribute(`color`,new o(k,3));let j=new ee({vertexColors:!0,transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1,blending:2}),M=new i(A,j);M.frustumCulled=!1,y.add(M);let N=h.map((e,t)=>({edge:e,speed:.09+t%5*.018,offset:t*.37%1})),P=new Float32Array(N.length*3),F=new Float32Array(N.length),I=new Float32Array(N.length),L=new Float32Array(N.length*3);for(let e=0;e<N.length;e+=1)F[e]=1,I[e]=0,L[e*3]=d.signal[0],L[e*3+1]=d.signal[1],L[e*3+2]=d.signal[2];let R=new l,z=new c(P,3);z.setUsage(a),R.setAttribute(`position`,z),R.setAttribute(`aSize`,new c(F,1)),R.setAttribute(`aSeed`,new c(I,1)),R.setAttribute(`aColor`,new c(L,3));let B=E.clone();B.uniforms={uTime:E.uniforms.uTime,uPixelRatio:E.uniforms.uPixelRatio,uOpacity:{value:.95}};let V=new t(R,B);V.frustumCulled=!1,y.add(V);let H=new Float32Array(660),U=new Float32Array(220),W=new Float32Array(220),G=new Float32Array(660),K=2654435769,q=()=>{K=K+1831565813>>>0;let e=Math.imul(K^K>>>15,1|K);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};for(let e=0;e<220;e+=1){let t=q()*Math.PI*2,n=Math.acos(2*q()-1),r=1.05+q()*1.1;H[e*3]=Math.cos(t)*Math.sin(n)*r*1.3,H[e*3+1]=Math.cos(n)*r*.75,H[e*3+2]=Math.sin(t)*Math.sin(n)*r,U[e]=.35+q()*.5,W[e]=q();let i=.32+q()*.22;G[e*3]=d.mint[0]*i,G[e*3+1]=d.mint[1]*i,G[e*3+2]=d.mint[2]*i}let J=new l;J.setAttribute(`position`,new c(H,3)),J.setAttribute(`aSize`,new c(U,1)),J.setAttribute(`aSeed`,new c(W,1)),J.setAttribute(`aColor`,new c(G,3));let Y=E.clone();Y.uniforms={uTime:E.uniforms.uTime,uPixelRatio:E.uniforms.uPixelRatio,uOpacity:{value:0}};let de=new t(J,Y);de.frustumCulled=!1,y.add(de);let fe=(e,t,n)=>{let r=new Float32Array(768);for(let t=0;t<128;t+=1)for(let n=0;n<2;n+=1){let i=(t+n)/128*Math.PI*2,a=t*6+n*3;r[a]=Math.cos(i)*e,r[a+1]=0,r[a+2]=Math.sin(i)*e}let a=new l;a.setAttribute(`position`,new o(r,3));let s=new ee({color:new u(...d.mint),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:2}),c=new i(a,s);return c.rotation.set(t,0,n),c.frustumCulled=!1,y.add(c),{ring:c,geometry:a,material:s,baseTiltX:t,baseTiltZ:n}},X=[fe(1.45,1.18,.22),fe(1.86,1.42,-.34)],Z=0,Q={x:0,y:0},$=1,pe=()=>{let e=p.getBoundingClientRect();if(!e.width||!e.height)return;$=Math.min(window.devicePixelRatio||1,oe),g.setPixelRatio($),g.setSize(e.width,e.height,!1),v.aspect=e.width/e.height,v.updateProjectionMatrix(),E.uniforms.uPixelRatio.value=$;let t=v.position.z*Math.tan(v.fov*Math.PI/360),n=Math.min(t*v.aspect,t);y.scale.setScalar(.8*n)},me=()=>{E.uniforms.uTime.value=Z;let e=Math.sin(Z*.12)*.3+Q.x*.42,t=-.08+Q.y*.2;y.rotation.set(t,e,0),X[0].ring.rotation.y=Z*.11,X[1].ring.rotation.y=-Z*.07;for(let e=0;e<N.length;e+=1){let t=N[e],n=m[t.edge[0]],r=m[t.edge[1]],i=(Z*t.speed+t.offset)%1;P[e*3]=n.x+(r.x-n.x)*i,P[e*3+1]=n.y+(r.y-n.y)*i,P[e*3+2]=n.z+(r.z-n.z)*i}z.needsUpdate=!0,g.render(_,v)},he=e=>{e.preventDefault(),se?.()};return p.addEventListener(`webglcontextlost`,he),pe(),{render:me,resize:pe,setTime:e=>{Z=e},setPointer:(e,t)=>{Q.x=e,Q.y=t},setOpacity:e=>{let t=f(e);E.uniforms.uOpacity.value=t,B.uniforms.uOpacity.value=t*.95,j.opacity=.3*t;let n=f((t-.45)/.55);Y.uniforms.uOpacity.value=n*.75,X[0].material.opacity=n*.16,X[1].material.opacity=n*.11},dispose:()=>{p.removeEventListener(`webglcontextlost`,he),T.dispose(),A.dispose(),R.dispose(),J.dispose(),X.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),E.dispose(),B.dispose(),Y.dispose(),j.dispose(),g.dispose(),g.forceContextLoss?.()}}}export{p as createHeroWebGL};