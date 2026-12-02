import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{o as t,r as n}from"./react-vendor-CYMPeTu6.js";import{n as r,t as i}from"./r3f-vendor-CVYSle8U.js";import{a}from"./three-vendor-CHsgQAIU.js";import{l as o,n as s,r as c,t as l}from"./Leaderboard-Bh0dZ9hJ.js";import{I as u,N as d,c as f,k as p}from"./ArcadeLobby-pd9rUVaI.js";var m=e(t(),1),h=n(),g=[{tech:`Go`,label:`POS System — Go HTTP API`,code:`func (s *Server) handleOrder(w http.ResponseWriter, r *http.Request) {
  var req OrderRequest
  if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
    http.Error(w, "bad request", http.StatusBadRequest)
    return
  }
  order, err := s.store.CreateOrder(r.Context(), req)
  if err != nil {
    http.Error(w, err.Error(), http.StatusInternalServerError)
    return
  }
  w.Header().Set("Content-Type", "application/json")
  json.NewEncoder(w).Encode(order)
}`},{tech:`Python`,label:`Booking API — FastAPI + Pydantic`,code:`class Booking(BaseModel):
    guest_name: str
    room_id: int
    nights: int

@router.post("/bookings", response_model=BookingOut)
async def create_booking(payload: Booking, db: AsyncSession = Depends(get_db)):
    room = await db.get(Room, payload.room_id)
    if room is None:
        raise HTTPException(status_code=404, detail="room not found")
    booking = await crud.add_booking(db, payload)
    await db.commit()
    return booking`},{tech:`React`,label:`Dashboard — React Hooks`,code:`function useCounter(initial = 0) {
  const [count, setCount] = useState(initial)
  const increment = useCallback(() => setCount((c) => c + 1), [])
  const reset = useCallback(() => setCount(initial), [initial])
  return { count, increment, reset }
}

export default function Widget() {
  const { count, increment, reset } = useCounter()
  useEffect(() => { document.title = "Count: " + count }, [count])
  return <button onClick={increment}>Clicked {count}</button>
}`},{tech:`SQL`,label:`Analytics — SQL Report Query`,code:`SELECT
  c.name AS customer,
  COUNT(o.id) AS orders,
  SUM(o.total) AS revenue
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.created_at >= '2026-01-01'
GROUP BY c.id, c.name
HAVING SUM(o.total) > 1000
ORDER BY revenue DESC
LIMIT 20;`},{tech:`Docker`,label:`Infra — docker-compose.yml`,code:`services:
  api:
    build: ./api
    ports:
      - "8080:8080"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
    depends_on:
      - db
  db:
    image: postgres:16
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:`},{tech:`.NET`,label:`Billing Service — C# Controller`,code:`[ApiController]
[Route("api/invoices")]
public class InvoiceController : ControllerBase
{
    private readonly IInvoiceService _service;

    public InvoiceController(IInvoiceService service) => _service = service;

    [HttpGet("{id}")]
    public async Task<ActionResult<Invoice>> Get(int id)
    {
        var invoice = await _service.FindAsync(id);
        if (invoice is null) return NotFound();
        return Ok(invoice);
    }
}`}],_=class extends m.Component{constructor(e){super(e),this.state={failed:!1}}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){}render(){return this.state.failed?this.props.fallback:this.props.children}},v=[`</>`,`{}`,`()`,`=>`,`;`,`=`,`[]`];function y(e){let t=document.createElement(`canvas`);t.width=128,t.height=128;let n=t.getContext(`2d`);n.clearRect(0,0,128,128),n.font=`bold 56px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.shadowColor=`rgba(34,211,238,0.9)`,n.shadowBlur=18,n.fillStyle=`#7ee7ff`,n.fillText(e,64,64);let r=new a(t);return r.needsUpdate=!0,r}function b({texture:e,startX:t,startY:n,speed:i,drift:a,rotSpeed:o,scale:s}){let c=(0,m.useRef)(),l=(0,m.useRef)(Math.random()*Math.PI*2);return r((e,n)=>{let r=c.current;if(!r)return;let s=Math.min(n,.05);r.position.y+=i*s,l.current+=s,r.position.x=t+Math.sin(l.current*a)*.6,r.material.rotation+=o*s,r.position.y>7&&(r.position.y=-7,r.position.x=t)}),(0,h.jsx)(`sprite`,{ref:c,position:[t,n,-2],scale:[s,s,s],children:(0,h.jsx)(`spriteMaterial`,{map:e,transparent:!0,opacity:.55,depthWrite:!1,blending:2})})}function x(){let e=(0,m.useMemo)(()=>v.map(e=>y(e)),[]);(0,m.useEffect)(()=>()=>e.forEach(e=>e.dispose()),[e]);let t=(0,m.useMemo)(()=>{let t=[];for(let n=0;n<18;n++)t.push({id:n,texture:e[n%e.length],startX:(Math.random()-.5)*11,startY:(Math.random()-.5)*14,speed:.5+Math.random()*.8,drift:.4+Math.random()*.8,rotSpeed:(Math.random()-.5)*.6,scale:.8+Math.random()*.9});return t},[e]);return(0,h.jsx)(h.Fragment,{children:t.map(e=>(0,h.jsx)(b,{...e},e.id))})}function S(){return(0,h.jsx)(`div`,{className:`absolute inset-0 z-0 pointer-events-none bg-[#05060f]`,style:{backgroundImage:`radial-gradient(circle at 50% 40%, rgba(34,211,238,0.10), rgba(5,6,15,0) 60%)`},children:(0,h.jsx)(_,{fallback:null,children:(0,h.jsx)(i,{camera:{position:[0,0,8],fov:60},dpr:[1,2],gl:{alpha:!0},children:(0,h.jsx)(x,{})})})})}function C(){let e=(0,m.useRef)(null);return(0,m.useEffect)(()=>{let t=e.current;if(t)try{let e=d(p(),48),n=t.getContext(`2d`);n.clearRect(0,0,48,48),e&&n.drawImage(e,0,0,48,48)}catch{}},[]),(0,h.jsx)(`canvas`,{ref:e,width:48,height:48,className:`w-10 h-10 rounded-lg bg-black/40 border border-cyan-400/30`})}function w(e,t,n){let r=0,i=Math.min(t.length,e.length);for(let n=0;n<i;n++)t[n]===e[n]&&r++;let a=n>0?n/6e4:0,o=a>0?Math.max(0,Math.round(r/5/a)):0,s=t.length>0?Math.round(r/t.length*100):100,c=t.length===e.length&&t===e;return{correct:r,wpm:o,acc:s,complete:c}}function T({snippet:e,typed:t}){let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=`text-slate-500`;r<t.length?a=t[r]===i?`text-emerald-400`:`text-red-400 bg-red-500/25`:r===t.length&&(a=`text-cyan-200 bg-cyan-400/30 rounded-[2px]`);let o=i===`
`?`↵
`:i;n.push((0,h.jsx)(`span`,{className:a,children:o},r))}return(0,h.jsx)(`pre`,{className:`whitespace-pre-wrap break-words font-mono text-sm sm:text-base leading-relaxed m-0`,children:n})}function E({onExit:e,onContact:t,onOpenSettings:n,paused:r}){let[i,a]=(0,m.useState)(0),[l,d]=(0,m.useState)(``),[f,p]=(0,m.useState)(null),[_,v]=(0,m.useState)(0),[y,b]=(0,m.useState)(!1),[x,E]=(0,m.useState)(!1),[k,A]=(0,m.useState)([]),[j,M]=(0,m.useState)(()=>o()||``),[N,P]=(0,m.useState)(!1),[F,I]=(0,m.useState)(0),L=(0,m.useRef)(null),R=(0,m.useRef)(0),z=(0,m.useRef)(null),B=g[Math.min(i,g.length-1)];(0,m.useEffect)(()=>{try{c.init(),c.playMusic(`arcade`)}catch{}return()=>{try{c.stopMusic()}catch{}}},[]),(0,m.useEffect)(()=>{r?z.current=Date.now():z.current!=null&&(R.current+=Date.now()-z.current,z.current=null)},[r]),(0,m.useEffect)(()=>{if(f==null||y||x)return;let e=setInterval(()=>{r||v(Date.now())},200);return()=>clearInterval(e)},[f,y,x,r]);let V=(0,m.useMemo)(()=>f==null?0:Math.max(0,(y?_:Date.now())-f-R.current),[f,_,y]),H=(0,m.useMemo)(()=>w(B.code,l,V),[B.code,l,V]),U=(0,m.useRef)(0),W=(0,m.useCallback)(e=>{if(r||y||x)return;let t=e.target.value;f==null&&t.length>0&&(p(Date.now()),R.current=0);let n=B.code;if(t.length>U.current){let e=t.length-1;try{t[e]===n[e]?c.playSFX(`type`):c.playSFX(`error`)}catch{}}if(U.current=t.length,d(t),t.length===n.length&&t===n){let e=w(n,t,Math.max(0,Date.now()-(f??Date.now())-R.current));b(!0),v(Date.now());try{c.playSFX(`victory`)}catch{}A(t=>{let n=[...t];return n[i]={tech:B.tech,label:B.label,wpm:e.wpm,acc:e.acc},n})}},[r,y,x,f,B,i]),G=(0,m.useCallback)(()=>{if(i+1>=g.length){try{u(`halo`)}catch{}E(!0)}else a(e=>e+1),d(``),p(null),v(0),R.current=0,z.current=null,U.current=0,b(!1),setTimeout(()=>L.current?.focus(),0)},[i]);(0,m.useEffect)(()=>{!y&&!x&&setTimeout(()=>L.current?.focus(),0)},[i,y,x]);let K=(0,m.useMemo)(()=>{let e=k.filter(Boolean).map(e=>e.wpm);return e.length?Math.max(...e):0},[k]),q=(0,m.useCallback)(async()=>{let e=(j||`Player`).trim().slice(0,24)||`Player`;try{await s({player_name:e,score:K,time_seconds:0,boss_defeated:!1,game:`racer`})}catch{}P(!0),I(e=>e+1)},[j,K]),J=Math.floor(V/1e3),Y=`${Math.floor(J/60)}:${String(J%60).padStart(2,`0`)}`;return(0,h.jsxs)(`div`,{className:`fixed inset-0 z-[100] overflow-hidden bg-black text-white font-sans`,children:[(0,h.jsx)(S,{}),(0,h.jsx)(`button`,{onClick:e,className:`absolute top-3 left-3 z-40 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-sm font-semibold backdrop-blur`,children:`← Exit`}),(0,h.jsx)(`button`,{onClick:n,"aria-label":`Settings`,className:`absolute top-3 right-3 z-40 w-9 h-9 grid place-items-center rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-lg backdrop-blur`,children:`⚙`}),(0,h.jsxs)(`div`,{className:`absolute top-14 left-3 z-20 flex gap-2 text-xs sm:text-sm`,children:[(0,h.jsxs)(`div`,{className:`px-2.5 py-1 rounded-md bg-black/50 border border-cyan-400/30 backdrop-blur`,children:[(0,h.jsx)(`span`,{className:`text-cyan-300 font-bold`,children:H.wpm}),(0,h.jsx)(`span`,{className:`text-slate-400`,children:` WPM`})]}),(0,h.jsx)(`div`,{className:`px-2.5 py-1 rounded-md bg-black/50 border border-white/10 backdrop-blur`,children:(0,h.jsx)(`span`,{className:`text-emerald-300 font-mono`,children:Y})}),(0,h.jsxs)(`div`,{className:`px-2.5 py-1 rounded-md bg-black/50 border border-white/10 backdrop-blur`,children:[(0,h.jsxs)(`span`,{className:`text-amber-300 font-bold`,children:[H.acc,`%`]}),(0,h.jsx)(`span`,{className:`text-slate-400`,children:` acc`})]})]}),!x&&(0,h.jsxs)(`div`,{className:`absolute top-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-black/50 border border-white/10 text-sm font-bold backdrop-blur`,children:[`Round `,Math.min(i+1,g.length),`/`,g.length]}),(0,h.jsx)(`div`,{className:`absolute top-3 right-14 z-20`,children:(0,h.jsx)(C,{})}),(0,h.jsx)(`div`,{className:`absolute inset-0 z-10 flex items-center justify-center p-3 pt-24 pb-6 overflow-y-auto`,children:x?(0,h.jsx)(O,{results:k,bestWpm:K,name:j,setName:M,submitted:N,onSubmit:q,onContact:t,onExit:e,refreshSignal:F}):y?(0,h.jsx)(D,{tech:B.tech,label:B.label,wpm:k[i]?.wpm??H.wpm,acc:k[i]?.acc??H.acc,isLast:i+1>=g.length,onNext:G}):(0,h.jsxs)(`div`,{className:`w-full max-w-3xl`,children:[(0,h.jsx)(`div`,{className:`mb-2 text-center`,children:(0,h.jsx)(`span`,{className:`inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-semibold`,children:B.label})}),(0,h.jsx)(`div`,{className:`rounded-xl border border-white/10 bg-slate-950/80 backdrop-blur p-4 max-h-[42vh] overflow-y-auto shadow-2xl`,children:(0,h.jsx)(T,{snippet:B.code,typed:l})}),(0,h.jsx)(`textarea`,{ref:L,value:l,onChange:W,disabled:r,spellCheck:!1,autoCapitalize:`off`,autoCorrect:`off`,autoComplete:`off`,placeholder:`Start typing the code above…`,className:`mt-3 w-full h-28 sm:h-32 rounded-xl border border-cyan-400/30 bg-black/60 backdrop-blur p-3 font-mono text-sm text-cyan-100 outline-none focus:border-cyan-400 resize-none`}),(0,h.jsx)(`p`,{className:`mt-1 text-center text-xs text-slate-500`,children:r?`Paused`:`Match the snippet exactly. Newlines count.`})]})})]})}function D({tech:e,label:t,wpm:n,acc:r,isLast:i,onNext:a}){return(0,h.jsxs)(`div`,{className:`w-full max-w-md rounded-2xl border border-cyan-400/30 bg-slate-950/90 backdrop-blur p-6 text-center shadow-2xl`,children:[(0,h.jsx)(`div`,{className:`text-cyan-300 text-sm font-semibold tracking-wide uppercase`,children:`Round Complete`}),(0,h.jsxs)(`div`,{className:`mt-4 flex justify-center gap-6`,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`div`,{className:`text-4xl font-black text-cyan-300`,children:n}),(0,h.jsx)(`div`,{className:`text-xs text-slate-400`,children:`WPM`})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`div`,{className:`text-4xl font-black text-amber-300`,children:[r,`%`]}),(0,h.jsx)(`div`,{className:`text-xs text-slate-400`,children:`accuracy`})]})]}),(0,h.jsxs)(`div`,{className:`mt-5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4`,children:[(0,h.jsx)(`div`,{className:`text-xs text-emerald-300 font-semibold uppercase tracking-wide`,children:`Skill Unlocked`}),(0,h.jsx)(`div`,{className:`text-2xl font-bold text-white mt-1`,children:e}),(0,h.jsx)(`div`,{className:`text-xs text-slate-400 mt-0.5`,children:t})]}),(0,h.jsx)(`button`,{onClick:a,className:`mt-6 w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition`,children:i?`See Results →`:`Next Round →`})]})}function O({results:e,bestWpm:t,name:n,setName:r,submitted:i,onSubmit:a,onContact:o,onExit:s,refreshSignal:c}){return(0,h.jsxs)(`div`,{className:`w-full max-w-2xl rounded-2xl border border-cyan-400/30 bg-slate-950/90 backdrop-blur p-6 shadow-2xl`,children:[(0,h.jsx)(`h2`,{className:`text-center text-2xl sm:text-3xl font-black text-cyan-300`,children:`Race Complete!`}),(0,h.jsxs)(`p`,{className:`text-center text-slate-300 mt-1`,children:[`Best speed: `,(0,h.jsxs)(`span`,{className:`text-cyan-200 font-bold`,children:[t,` WPM`]})]}),(0,h.jsx)(`div`,{className:`mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3`,children:e.filter(Boolean).map((e,t)=>(0,h.jsxs)(`div`,{className:`rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-center`,children:[(0,h.jsx)(`div`,{className:`text-lg font-bold text-white`,children:e.tech}),(0,h.jsx)(`div`,{className:`text-[11px] text-slate-400 leading-tight mt-0.5`,children:e.label}),(0,h.jsxs)(`div`,{className:`text-xs text-cyan-300 mt-1`,children:[e.wpm,` WPM · `,e.acc,`%`]})]},t))}),(0,h.jsxs)(`p`,{className:`text-center text-slate-300 mt-5 text-sm`,children:[(0,h.jsx)(`span`,{className:`font-semibold text-white`,children:f.name}),` built these for real clients.`]}),(0,h.jsxs)(`div`,{className:`mt-4 flex flex-wrap justify-center gap-3`,children:[(0,h.jsx)(`button`,{onClick:o,className:`px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition`,children:`Contact Charlie`}),(0,h.jsx)(`button`,{onClick:s,className:`px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition`,children:`View Portfolio`})]}),(0,h.jsx)(`div`,{className:`mt-6 border-t border-white/10 pt-5`,children:i?(0,h.jsx)(`p`,{className:`text-center text-emerald-300 text-sm font-semibold`,children:`Score submitted!`}):(0,h.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-2 justify-center`,children:[(0,h.jsx)(`input`,{type:`text`,value:n,onChange:e=>r(e.target.value),maxLength:24,placeholder:`Your name`,className:`px-3 py-2 rounded-lg bg-black/50 border border-white/15 text-white outline-none focus:border-cyan-400 text-sm`}),(0,h.jsxs)(`button`,{onClick:a,className:`px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm transition`,children:[`Submit `,t,` WPM`]})]})}),(0,h.jsx)(`div`,{className:`mt-6`,children:(0,h.jsx)(l,{limit:10,game:`racer`,metric:`score`,refreshSignal:c,highlightName:n})})]})}export{E as default};