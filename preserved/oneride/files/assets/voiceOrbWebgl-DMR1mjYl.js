import{N as e,O as t,P as n,T as r,n as i,r as a,s as o,z as s}from"./three-vendor-CHsgQAIU.js";var c=`
  attribute float aSeed;
  uniform float uTime;
  uniform float uLevel;
  uniform float uPixelRatio;
  varying float vLift;
  varying float vSeed;

  // Cheap layered ripple: enough organic motion for a 2k-point sphere,
  // without pulling a full simplex-noise implementation into the chunk.
  float ripple(vec3 p, float t) {
    return sin(p.x * 3.1 + t) * sin(p.y * 2.7 + t * 1.3) * sin(p.z * 3.4 + t * 0.7)
      + 0.5 * sin(p.y * 6.0 - t * 1.9 + aSeed * 6.2831);
  }

  void main() {
    float speed = 0.6 + uLevel * 2.4;
    float lift = ripple(position, uTime * speed);
    float amplitude = 0.05 + uLevel * 0.32;
    vec3 displaced = position * (1.0 + lift * amplitude);
    vLift = lift;
    vSeed = aSeed;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    // About 2-5 CSS px at rest, larger while speaking; perspective shrinks
    // the far side so the sphere reads as a volume.
    float size = (2.4 + aSeed * 2.6) * (1.0 + uLevel * 0.9);
    gl_PointSize = size * uPixelRatio * (3.6 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`,l=`
  uniform vec3 uCool;
  uniform vec3 uWarm;
  uniform float uLevel;
  uniform float uOpacity;
  varying float vLift;
  varying float vSeed;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    float heat = clamp(vLift * 0.5 + 0.5, 0.0, 1.0) * (0.25 + uLevel * 0.75);
    vec3 color = mix(uCool, uWarm, heat);
    gl_FragColor = vec4(color, glow * (0.55 + 0.45 * vSeed) * uOpacity);
  }
`;function u(e){let t=new Float32Array(e*3),n=new Float32Array(e),r=Math.PI*(3-Math.sqrt(5));for(let i=0;i<e;i+=1){let a=1-i/(e-1)*2,o=Math.sqrt(1-a*a),s=r*i;t[i*3]=Math.cos(s)*o,t[i*3+1]=a,t[i*3+2]=Math.sin(s)*o,n[i]=Math.random()}return{positions:t,seeds:n}}function d(d,{getLevel:f,maxPixelRatio:p=1.75,compact:m=!1,onContextLost:h}={}){let g;try{g=new s({canvas:d,alpha:!0,antialias:!1,powerPreference:`low-power`})}catch{return null}let _=Math.min(window.devicePixelRatio||1,p);g.setPixelRatio(_),g.setClearColor(0,0);let v=new e,y=new r(38,1,.1,20);y.position.z=3.6;let{positions:b,seeds:x}=u(m?1200:2200),S=new a;S.setAttribute(`position`,new i(b,3)),S.setAttribute(`aSeed`,new i(x,1));let C={uTime:{value:0},uLevel:{value:0},uOpacity:{value:0},uPixelRatio:{value:_},uCool:{value:new o(`#67e0c1`)},uWarm:{value:new o(`#ff9c77`)}},w=new n({vertexShader:c,fragmentShader:l,uniforms:C,transparent:!0,depthWrite:!1,blending:2}),T=new t(S,w);v.add(T);let E={x:0,y:0},D=0,O=null,k=performance.now(),A=e=>{e.preventDefault(),P(),h?.()};d.addEventListener(`webglcontextlost`,A);let j=()=>{let{clientWidth:e,clientHeight:t}=d;e&&t&&(g.setSize(e,t,!1),y.aspect=e/t,y.updateProjectionMatrix())},M=e=>{O=window.requestAnimationFrame(M);let t=Math.min(.05,(e-k)/1e3);k=e;let n=f?.()??0;D+=(n-D)*(n>D?.35:.08),C.uLevel.value=D,C.uTime.value+=t,C.uOpacity.value=Math.min(1,C.uOpacity.value+t*1.5),T.rotation.y+=t*(.12+D*.5),T.rotation.x+=(E.y*.35-T.rotation.x)*.04,T.rotation.z+=(E.x*.2-T.rotation.z)*.04,g.render(v,y)};function N(){O===null&&(k=performance.now(),O=window.requestAnimationFrame(M))}function P(){O!==null&&window.cancelAnimationFrame(O),O=null}return{resize:j,start:N,stop:P,setPointer(e,t){E.x=e,E.y=t},dispose(){P(),d.removeEventListener(`webglcontextlost`,A),S.dispose(),w.dispose(),g.dispose()}}}export{d as createVoiceOrb};