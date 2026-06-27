import React, { useState, useEffect, useMemo, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

// ── ÍCONOS SVG ────────────────────────────────────────────────────────────────
const IconResumen    = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="12" width="4" height="9" rx="1" fill={color} opacity="0.5"/><rect x="10" y="7" width="4" height="14" rx="1" fill={color} opacity="0.75"/><rect x="17" y="3" width="4" height="18" rx="1" fill={color}/><line x1="3" y1="21" x2="21" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>;
const IconCatarata   = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M8 3C8 3 6 7 6 10C6 13 8 14 8 14" stroke={color} strokeWidth="2" strokeLinecap="round"/><path d="M12 2C12 2 10 8 10 12C10 16 12 18 12 18" stroke={color} strokeWidth="2.5" strokeLinecap="round"/><path d="M16 4C16 4 14 8 14 11C14 14 16 15 16 15" stroke={color} strokeWidth="2" strokeLinecap="round"/><path d="M4 18C6 16 10 19 12 18C14 17 18 20 20 18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><ellipse cx="12" cy="21" rx="6" ry="2" fill={color} opacity="0.25"/></svg>;
const IconCafe       = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M12 3C10 3 7 5 7 8C7 11 9 12 9 15C9 17 11 19 12 19C13 19 15 17 15 15C15 12 17 11 17 8C17 5 14 3 12 3Z" stroke={color} strokeWidth="1.5" fill={color} opacity="0.12"/><path d="M9 8C9 6 10.5 4.5 12 4.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><circle cx="12" cy="11" r="2" fill={color} opacity="0.5"/><path d="M7 21L17 21" stroke={color} strokeWidth="2" strokeLinecap="round"/><path d="M9 19L9 21M15 19L15 21" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>;
const IconPerros     = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="13" rx="6" ry="5" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/><circle cx="12" cy="8" r="3.5" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/><path d="M8.5 5.5C7 3 5 3.5 5 5C5 6.5 7 7 8.5 6.5" fill={color} opacity="0.7"/><path d="M15.5 5.5C17 3 19 3.5 19 5C19 6.5 17 7 15.5 6.5" fill={color} opacity="0.7"/><circle cx="10.5" cy="8" r="0.8" fill={color}/><circle cx="13.5" cy="8" r="0.8" fill={color}/><path d="M11 10C11.5 10.8 12.5 10.8 13 10" stroke={color} strokeWidth="1" strokeLinecap="round"/><path d="M8 16L6 20M10 17L9 21M16 16L18 20M14 17L15 21" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>;
const IconJean       = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7" r="3.5" fill={color} opacity="0.25" stroke={color} strokeWidth="1.5"/><path d="M5 21C5 16 8 14 12 14C16 14 19 16 19 21" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill={color} opacity="0.12"/></svg>;
const IconVictorius  = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="12" height="15" rx="2" fill={color} opacity="0.12" stroke={color} strokeWidth="1.5"/><path d="M9 8L15 8M9 11L15 11M9 14L12 14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M10 2C10 1 14 1 14 2L14 4C14 4.5 13 5 12 5C11 5 10 4.5 10 4Z" fill={color} opacity="0.6"/><path d="M8 19L8 22L12 21L16 22L16 19" fill={color} opacity="0.25" stroke={color} strokeWidth="1"/></svg>;

const IconPrestamos = ({size=20,color="currentColor"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M12 3L4 7v5c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V7L12 3Z" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5"/><path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ICONOS = { dashboard:IconResumen, catarata:IconCatarata, cafe:IconCafe, perros:IconPerros, jean:IconJean, victorius:IconVictorius, prestamos:IconPrestamos };

// ── PALETA ────────────────────────────────────────────────────────────────────
const C = {
  bg:"#0a0c10", surface:"#111318", card:"#181c24", card2:"#1e2230",
  border:"#252a38", border2:"#2e3448", text:"#e2e8f0", muted:"#64748b",
  azul:"#1e40af", azulL:"#3b82f6", azulGlow:"#60a5fa",
  rojo:"#991b1b", rojoL:"#ef4444", rojoGlow:"#f87171",
  success:"#22c55e", warning:"#f59e0b",
  perro:"#8b5cf6", cafeL:"#d97706", cafe:"#b45309",
};
const VICT_COLOR = "#e2b96a";

const MODULOS = [
  { id:"dashboard",  icon:"◈",  label:"Resumen",   color:C.azulL    },
  { id:"catarata",   icon:"💧", label:"Catarata",  color:C.azulGlow },
  { id:"cafe",       icon:"☕", label:"Café",      color:C.cafeL    },
  { id:"perros",     icon:"🐕", label:"Perros",    color:C.perro    },
  { id:"jean",       icon:"👤", label:"Jean",      color:C.success  },
  { id:"victorius",  icon:"🏆", label:"Vict.",     color:VICT_COLOR },
  { id:"prestamos",  icon:"🤝", label:"Préstamos", color:C.azulGlow },
];

// ── CATEGORÍAS ────────────────────────────────────────────────────────────────
const CAT = {
  catarata:{ ingresos:["Tours (entrada)","Comidas","Parqueo","Alquiler del espacio"], gastos:["Pago a guía","Insumos y mantenimiento","Publicidad y marketing","Impuestos / contador","Compra de equipo","Otro gasto"] },
  cafe:    { ingresos:["Venta de café procesado"], gastos:["Insumos (fertilizantes, pesticidas)","Mano de obra (recolección, poda)","Mantenimiento de maquinaria","Impuestos / contador","Otro gasto"] },
  perros:  { ingresos:["Venta de cachorros","Servicio de monta"], gastos:["Veterinario y medicamentos","Alimentación","Vacunas y desparasitación","Transporte de animales","Equipos y accesorios","Otro gasto"] },
};
const JEAN_CATS_DEFAULT = ["Alimentación","Aseo personal","Combustible","Mejoras del carro","Ropa","Viajes","Salud","Entretenimiento"];
const JEAN_CATS_FIJOS   = ["Seguro","Membresías / suscripciones","Préstamo","Cuota","Otro fijo"];
const ACTS_PERROS  = ["Limpieza de nido","Atención telefónica","Entrega de cachorro","Visita veterinaria","Alimentación y cuidado","Preparación para monta","Otra actividad"];
const ACTS_CAFE    = ["Poda","Fertilización","Fumigación","Recolección","Transporte","Clasificación","Otra actividad"];
const ACTS_CAT     = ["Guiar tour","Mantenimiento sendero","Reservas / WhatsApp","Limpieza general","Otra actividad"];
const TIPOS_LIBRE  = ["Día libre completo","Medio día libre","Vacaciones","Día enfermo","Trámites personales","Ocio / viaje / paseo"];
const LABORES_HOGAR= ["Limpieza del hogar","Cocinar","Mandados / compras","Mantenimiento de la casa","Jardinería personal","Otra labor"];
const VICT_TAMAÑOS = ["250g","500g","1kg"];
const VICT_GASTOS  = ["Etiquetas","Bolsas / empaque","Transporte / envío","Pago a tostadora","Otro gasto"];
const VICT_CANALES = ["Venta directa","WhatsApp / pedidos","Feria o mercado","Envío a domicilio"];

// ── STORAGE ───────────────────────────────────────────────────────────────────
const SK = { reg:"fv4_reg", cam:"fv4_cam", cos:"fv4_cos", cfg:"fv4_cfg", sal:"fv4_sal", pre:"fv4_pre" };
const TARIFA_HORA = 2000; // ₡ por hora trabajada — configurable

// ── SALARIO HELPERS ──────────────────────────────────────────────────────────
// salarios = { catarata: { acumulado, pagado }, cafe: {...}, perros: {...}, victorius: {...} }
function salarioDeuda(modulo, salarios) {
  const s = salarios?.[modulo] || { acumulado:0, pagado:0 };
  return Math.max(0, (s.acumulado||0) - (s.pagado||0));
}
function salarioAcumulado(modulo, salarios) {
  return salarios?.[modulo]?.acumulado || 0;
}
function salarioPagado(modulo, salarios) {
  return salarios?.[modulo]?.pagado || 0;
}
async function dbGet(k){ try{ const r=await window.storage.get(k); return r?JSON.parse(r.value):null; }catch{ return null; } }
async function dbSet(k,v){ try{ await window.storage.set(k,JSON.stringify(v)); }catch{} }

// ── UTILS ─────────────────────────────────────────────────────────────────────
const uid  = () => Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const hoy  = () => new Date().toISOString().slice(0,10);
const fmt  = (n) => `₡${Math.round(n||0).toLocaleString("es-CR")}`;
const fmtH = (h) => { const t=Number(h||0),hh=Math.floor(t),mm=Math.round((t-hh)*60); if(!hh&&!mm) return "0h"; if(!hh) return `${mm}m`; if(!mm) return `${hh}h`; return `${hh}h ${mm}m`; };
const hDec = (h,m) => Number(h||0)+(Number(m||0)/60);

function semISO(f){ const d=new Date(f+"T12:00:00"); d.setDate(d.getDate()+4-(d.getDay()||7)); const y=d.getFullYear(),s=new Date(y,0,1); return `${y}-S${String(Math.ceil((((d-s)/86400000)+1)/7)).padStart(2,"0")}`; }

function getPeriodos(regs){ const A=new Set(),M=new Set(),S=new Set(); regs.forEach(r=>{ A.add(r.fecha.slice(0,4)); M.add(r.fecha.slice(0,7)); S.add(semISO(r.fecha)); }); return { anios:[...A].sort().reverse(), meses:[...M].sort().reverse(), semanas:[...S].sort().reverse() }; }

function filtrarP(regs,tipo,val){
  if(!val||val==="todos") return regs;
  if(tipo==="anio") return regs.filter(r=>r.fecha.startsWith(val));
  if(tipo==="mes")  return regs.filter(r=>r.fecha.startsWith(val));
  if(tipo==="sem")  return regs.filter(r=>semISO(r.fecha)===val);
  if(tipo==="dia")  return regs.filter(r=>r.fecha===val);
  return regs;
}

function calcM(regs, hExtras=[]){
  const norm = regs.filter(r=>!r.soloHoras&&!r.tipoVida);
  const ing  = norm.filter(r=>r.tipo==="ingreso").reduce((s,r)=>s+r.monto,0);
  const gas  = norm.filter(r=>r.tipo==="gasto").reduce((s,r)=>s+r.monto,0);
  const util = ing-gas;
  const hReg = regs.filter(r=>r.horas>0&&!r.tipoVida).reduce((s,r)=>s+r.horas,0);
  const hExt = hExtras.reduce((s,h)=>s+h.horas,0);
  const totalH = hReg+hExt;
  const porHora = totalH>0&&util>0 ? util/totalH : null;
  return {ing,gas,util,totalH,porHora};
}

// ── ESTILOS BASE ──────────────────────────────────────────────────────────────
const inp = { background:C.card2, border:`1.5px solid ${C.border2}`, borderRadius:10, color:C.text, fontSize:14, padding:"11px 14px", width:"100%", boxSizing:"border-box", outline:"none", fontFamily:"inherit" };
const lbl = { display:"block", fontSize:10, color:C.muted, marginBottom:5, fontWeight:700, textTransform:"uppercase", letterSpacing:1 };

// ── COMPONENTES BASE ──────────────────────────────────────────────────────────
function Card({ children, style, glow }){ return <div style={{background:C.card,borderRadius:16,padding:"18px 20px",border:`1.5px solid ${glow?C.azul:C.border}`,boxShadow:glow?`0 0 20px rgba(30,64,175,0.15)`:"none",...style}}>{children}</div>; }

function Pill({ label, valor, color, sub }){ return <div style={{background:C.card,borderRadius:14,padding:"16px 14px",borderLeft:`3px solid ${color}`,border:`1.5px solid ${C.border}`}}><div style={{fontSize:10,color:C.muted,marginBottom:5,textTransform:"uppercase",letterSpacing:1}}>{label}</div><div style={{fontSize:17,fontWeight:800,color,fontFamily:"monospace",letterSpacing:-0.5}}>{valor}</div>{sub&&<div style={{fontSize:11,color:C.muted,marginTop:3}}>{sub}</div>}</div>; }

function Btn({ children, onClick, color=C.azulL, outline, small, danger, disabled, full, style }){ const bg=danger?C.rojo:outline?"transparent":color, cl=danger?"#fff":outline?color:"#fff", bd=danger?C.rojo:color; return <button onClick={onClick} disabled={disabled} style={{background:bg,color:cl,border:`1.5px solid ${bd}`,borderRadius:10,padding:small?"8px 16px":full?"13px 20px":"12px 22px",fontWeight:700,fontSize:small?12:14,cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",opacity:disabled?0.45:1,width:full?"100%":undefined,transition:"all 0.15s",...style}}>{children}</button>; }

function Badge({ children, color }){ return <span style={{background:`${color}22`,color,border:`1px solid ${color}44`,borderRadius:6,fontSize:10,padding:"2px 7px",fontWeight:700}}>{children}</span>; }

function Toast({ msg, type="success", onClose }){ useEffect(()=>{ const t=setTimeout(onClose,3000); return()=>clearTimeout(t); },[]); return <div style={{position:"fixed",bottom:100,left:"50%",transform:"translateX(-50%)",background:type==="error"?C.rojo:type==="warning"?C.warning:C.azulL,color:"#fff",padding:"12px 28px",borderRadius:14,fontWeight:700,fontSize:14,zIndex:999,boxShadow:"0 4px 24px rgba(0,0,0,0.5)",whiteSpace:"nowrap"}}>{msg}</div>; }

function Modal({ title, onClose, children, accent }){ return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",zIndex:100,display:"flex",alignItems:"flex-end"}} onClick={e=>e.target===e.currentTarget&&onClose()}><div style={{background:C.surface,width:"100%",borderRadius:"22px 22px 0 0",padding:"24px 20px 32px",maxHeight:"92vh",overflowY:"auto",border:`1.5px solid ${accent||C.border}`,borderBottom:"none"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><span style={{fontWeight:800,fontSize:17,color:C.text}}>{title}</span><button onClick={onClose} style={{background:C.card2,border:`1px solid ${C.border}`,color:C.muted,fontSize:18,cursor:"pointer",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button></div>{children}</div></div>; }

function Confirm({ msg, onSi, onNo }){ return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}><div style={{background:C.card,borderRadius:20,padding:28,maxWidth:320,width:"100%",border:`1.5px solid ${C.rojo}`}}><div style={{color:C.text,fontSize:15,fontWeight:600,marginBottom:20,textAlign:"center"}}>{msg}</div><div style={{display:"flex",gap:10}}><Btn onClick={onNo} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={onSi} danger style={{flex:1}}>Eliminar</Btn></div></div></div>; }

// ── SELECTOR PERÍODO ──────────────────────────────────────────────────────────
function SelectorPeriodo({ registros, pTipo, pVal, onChange }){
  const { anios, meses, semanas } = useMemo(()=>getPeriodos(registros),[registros]);
  return <div style={{marginBottom:16}}>
    <div style={{display:"flex",gap:4,marginBottom:10,background:C.card2,borderRadius:10,padding:4}}>
      {[["todos","Todo"],["anio","Año"],["mes","Mes"],["sem","Sem"],["dia","Día"]].map(([k,l])=>(
        <button key={k} onClick={()=>onChange(k,"todos")} style={{flex:1,padding:"6px 0",borderRadius:7,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,background:pTipo===k?C.azul:"transparent",color:pTipo===k?"#fff":C.muted}}>{l}</button>
      ))}
    </div>
    {pTipo==="anio"&&anios.length>0&&<select onChange={e=>onChange("anio",e.target.value)} value={pVal} style={inp}><option value="todos">Todos los años</option>{anios.map(o=><option key={o}>{o}</option>)}</select>}
    {pTipo==="mes"&&meses.length>0&&<select onChange={e=>onChange("mes",e.target.value)} value={pVal} style={inp}><option value="todos">Todos los meses</option>{meses.map(o=><option key={o}>{o}</option>)}</select>}
    {pTipo==="sem"&&semanas.length>0&&<select onChange={e=>onChange("sem",e.target.value)} value={pVal} style={inp}><option value="todos">Todas las semanas</option>{semanas.map(o=><option key={o}>{o}</option>)}</select>}
    {pTipo==="dia"&&<input type="date" defaultValue={hoy()} onChange={e=>onChange("dia",e.target.value)} style={inp}/>}
  </div>;
}

// ── FORMULARIO HORAS ──────────────────────────────────────────────────────────
function FormHoras({ modulo, color, camadas=[], cosechas=[], onGuardar, onCerrar }){
  const [fecha,   setFecha]   = useState(hoy());
  const [horasH,  setHorasH]  = useState("");
  const [horasM,  setHorasM]  = useState("");
  const [activ,   setActiv]   = useState("");
  const [nota,    setNota]    = useState("");
  const [camada,  setCamada]  = useState(camadas[0]?.id||"");
  const [cosecha, setCosecha] = useState(cosechas.filter(c=>!c.cerrada)[0]?.id||"");
  const ACTS = modulo==="cafe"?ACTS_CAFE:modulo==="perros"?ACTS_PERROS:ACTS_CAT;
  const ok = Number(horasH)>0||Number(horasM)>0;
  const guardar = () => {
    if(!ok) return;
    onGuardar({ id:uid(), modulo, tipo:"horas", soloHoras:true, fecha, horas:hDec(horasH,horasM), actividad:activ||ACTS[0], nota, camadaId:modulo==="perros"?camada:null, cosechaId:modulo==="cafe"?cosecha:null, monto:0 });
  };
  return <div style={{display:"flex",flexDirection:"column",gap:14}}>
    <div style={{background:`${color}15`,border:`1px solid ${color}44`,borderRadius:10,padding:"10px 14px"}}><div style={{color,fontWeight:700,fontSize:13}}>⏱ Solo horas — sin dinero</div><div style={{color:C.muted,fontSize:12,marginTop:2}}>Días que trabajaste sin ingreso ni gasto.</div></div>
    <div><label style={lbl}>Fecha</label><input type="date" value={fecha} onChange={e=>setFecha(e.target.value)} style={inp}/></div>
    {modulo==="cafe"&&cosechas.filter(c=>!c.cerrada).length>0&&<div><label style={lbl}>Cosecha</label><select value={cosecha} onChange={e=>setCosecha(e.target.value)} style={inp}>{cosechas.filter(c=>!c.cerrada).map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>}
    {modulo==="perros"&&camadas.filter(c=>!c.cerrada).length>0&&<div><label style={lbl}>Camada</label><select value={camada} onChange={e=>setCamada(e.target.value)} style={inp}>{camadas.filter(c=>!c.cerrada).map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>}
    <div><label style={lbl}>Actividad</label><select value={activ||ACTS[0]} onChange={e=>setActiv(e.target.value)} style={inp}>{ACTS.map(a=><option key={a}>{a}</option>)}</select></div>
    <div><label style={lbl}>Tiempo trabajado</label>
      <div style={{display:"flex",gap:8}}>
        <div style={{flex:1}}><input type="number" placeholder="0" value={horasH} onChange={e=>setHorasH(e.target.value)} style={{...inp,textAlign:"center"}} min="0"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>horas</div></div>
        <div style={{flex:1}}><input type="number" placeholder="0" value={horasM} onChange={e=>setHorasM(Math.min(59,Number(e.target.value)))} style={{...inp,textAlign:"center"}} min="0" max="59"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>minutos</div></div>
      </div>
    </div>
    <div><label style={lbl}>Nota (opcional)</label><input type="text" placeholder="ej: podar parcela Peregrino..." value={nota} onChange={e=>setNota(e.target.value)} style={inp}/></div>
    <div style={{display:"flex",gap:10}}><Btn onClick={onCerrar} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardar} color={color} style={{flex:2}} disabled={!ok}>Registrar horas</Btn></div>
  </div>;
}

// ── FORMULARIO REGISTRO ───────────────────────────────────────────────────────
function FormReg({ modulo, color, cats={}, camadas=[], cosechas=[], onGuardar, onCerrar, editando, jeanCats=[] }){
  const [tipo,     setTipo]    = useState(editando?.tipo==="ingreso"||editando?.esEntrada?"ingreso":"gasto");
  const [fecha,    setFecha]   = useState(editando?.fecha||hoy());
  const [cat,      setCat]     = useState(editando?.categoria||"");
  const [monto,    setMonto]   = useState(editando?.monto||"");
  const [horasH,   setHorasH]  = useState(editando?.horas?Math.floor(editando.horas):"");
  const [horasM,   setHorasM]  = useState(editando?.horas?Math.round((editando.horas%1)*60):"");
  const [nota,     setNota]    = useState(editando?.nota||"");
  const [turistas, setTuristas]= useState(editando?.turistas||"");
  const [kg,       setKg]      = useState(editando?.kg||"");
  const [cachorros,setCachorros]=useState(editando?.cachorros||"");
  const [camada,   setCamada]  = useState(editando?.camadaId||camadas[0]?.id||"");
  const [cosecha,  setCosecha] = useState(editando?.cosechaId||cosechas.filter(c=>!c.cerrada)[0]?.id||"");
  const [activ,    setActiv]   = useState(editando?.actividad||ACTS_PERROS[0]);
  const [esFijo,   setEsFijo]  = useState(editando?.esFijo||false);
  const [catCustom,setCatCustom]=useState("");
  const esJean = modulo==="jean";

  const getCats = () => {
    if(esJean) return tipo==="ingreso" ? ["Salario desde negocios","Trabajo externo","Otro ingreso"] : esFijo ? JEAN_CATS_FIJOS : [...(jeanCats.length?jeanCats:JEAN_CATS_DEFAULT),"Otro"];
    return tipo==="ingreso"?(cats.ingresos||[]):(cats.gastos||[]);
  };

  useEffect(()=>{ const c=getCats(); if(c.length) setCat(c[0]); setCatCustom(""); },[tipo,esFijo]);

  const esOtro = cat.toLowerCase().startsWith("otro")||cat.toLowerCase().includes("otra");
  const ok = monto&&!isNaN(Number(monto))&&Number(monto)>0;

  const guardar = () => {
    if(!ok) return;
    const catFinal = esOtro&&catCustom.trim() ? catCustom.trim() : cat;
    onGuardar({ id:editando?.id||uid(), modulo, tipo:esJean?tipo:tipo, fecha, categoria:catFinal, monto:Number(monto), horas:hDec(horasH,horasM), nota,
      turistas:modulo==="catarata"&&catFinal==="Tours (entrada)"?Number(turistas)||0:null,
      kg:modulo==="cafe"&&tipo==="ingreso"?Number(kg)||0:null,
      cachorros:modulo==="perros"&&catFinal==="Venta de cachorros"?Number(cachorros)||0:null,
      camadaId:modulo==="perros"?camada:null, cosechaId:modulo==="cafe"?cosecha:null,
      actividad:modulo==="perros"?activ:null, esFijo:esJean?esFijo:false,
    });
  };

  const btnT = (activo,c) => ({flex:1,padding:"10px",border:`1.5px solid ${c}`,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:13,background:activo?c:"transparent",color:activo?"#fff":c,transition:"all 0.15s"});

  return <div style={{display:"flex",flexDirection:"column",gap:14}}>
    <div style={{display:"flex",gap:8}}>
      <button style={btnT(tipo==="ingreso",C.success)} onClick={()=>setTipo("ingreso")}>⬆ {esJean?"Entrada":"Ingreso"}</button>
      <button style={btnT(tipo==="gasto",C.rojoL)} onClick={()=>setTipo("gasto")}>⬇ Gasto</button>
    </div>
    <div><label style={lbl}>Fecha</label><input type="date" value={fecha} onChange={e=>setFecha(e.target.value)} style={inp}/></div>
    {modulo==="cafe"&&cosechas.filter(c=>!c.cerrada).length>0&&<div><label style={lbl}>Cosecha</label><select value={cosecha} onChange={e=>setCosecha(e.target.value)} style={inp}>{cosechas.filter(c=>!c.cerrada).map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>}
    {modulo==="perros"&&camadas.filter(c=>!c.cerrada).length>0&&<div><label style={lbl}>Camada</label><select value={camada} onChange={e=>setCamada(e.target.value)} style={inp}>{camadas.filter(c=>!c.cerrada).map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></div>}
    {modulo==="perros"&&<div><label style={lbl}>Actividad</label><select value={activ} onChange={e=>setActiv(e.target.value)} style={inp}>{ACTS_PERROS.map(a=><option key={a}>{a}</option>)}</select></div>}
    {esJean&&tipo==="gasto"&&<div style={{display:"flex",gap:10,alignItems:"center",padding:"10px 14px",background:C.card2,borderRadius:10,border:`1.5px solid ${esFijo?C.rojoL:C.border}`}}><input type="checkbox" id="fijo" checked={esFijo} onChange={e=>setEsFijo(e.target.checked)} style={{width:16,height:16,accentColor:C.rojoL}}/><label htmlFor="fijo" style={{color:esFijo?C.rojoL:C.text,fontSize:13,cursor:"pointer",fontWeight:600}}>Gasto fijo mensual</label></div>}
    <div><label style={lbl}>Categoría</label>
      <select value={cat} onChange={e=>{ setCat(e.target.value); setCatCustom(""); }} style={inp}>{getCats().map(c=><option key={c}>{c}</option>)}</select>
      {esOtro&&<input autoFocus type="text" placeholder="Escribí el nombre exacto..." value={catCustom} onChange={e=>setCatCustom(e.target.value)} style={{...inp,marginTop:8,border:`1.5px solid ${color}`}}/>}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      <div><label style={lbl}>Monto (₡)</label><input type="number" placeholder="0" value={monto} onChange={e=>setMonto(e.target.value)} style={inp} min="0"/></div>
      {!esJean&&<div><label style={lbl}>Tiempo invertido</label>
        <div style={{display:"flex",gap:6}}>
          <div style={{flex:1}}><input type="number" placeholder="0" value={horasH} onChange={e=>setHorasH(e.target.value)} style={{...inp,textAlign:"center"}} min="0"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>h</div></div>
          <div style={{flex:1}}><input type="number" placeholder="0" value={horasM} onChange={e=>setHorasM(Math.min(59,Number(e.target.value)))} style={{...inp,textAlign:"center"}} min="0" max="59"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>min</div></div>
        </div>
      </div>}
    </div>
    {modulo==="catarata"&&cat==="Tours (entrada)"&&tipo==="ingreso"&&<div><label style={lbl}>N° turistas</label><input type="number" placeholder="0" value={turistas} onChange={e=>setTuristas(e.target.value)} style={inp} min="0"/></div>}
    {modulo==="cafe"&&tipo==="ingreso"&&<div><label style={lbl}>Kg vendidos</label><input type="number" placeholder="0" value={kg} onChange={e=>setKg(e.target.value)} style={inp} min="0" step="0.1"/></div>}
    {modulo==="perros"&&cat==="Venta de cachorros"&&tipo==="ingreso"&&<div><label style={lbl}>Cachorros vendidos</label><input type="number" placeholder="0" value={cachorros} onChange={e=>setCachorros(e.target.value)} style={inp} min="0"/></div>}
    <div><label style={lbl}>Nota (opcional)</label><input type="text" placeholder="Descripción..." value={nota} onChange={e=>setNota(e.target.value)} style={inp}/></div>
    <div style={{display:"flex",gap:10}}><Btn onClick={onCerrar} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardar} color={color} style={{flex:2}} disabled={!ok}>{editando?"Guardar cambios":"Registrar"}</Btn></div>
  </div>;
}

// ── LISTA REGISTROS ───────────────────────────────────────────────────────────
function ListaRegs({ registros, color, modulo, onEditar, onEliminar }){
  const [pTipo,setPTipo]=useState("mes");
  const [pVal, setPVal] =useState(new Date().toISOString().slice(0,7));
  const [fTipo,setFTipo]=useState("todos");
  const [buscar,setBuscar]=useState("");
  const [confirm,setConfirm]=useState(null);

  const filtrados = useMemo(()=>{
    let r = filtrarP(registros.filter(x=>!x.tipoVida), pTipo, pVal);
    if(fTipo!=="todos") r=r.filter(x=>x.tipo===fTipo);
    if(buscar) r=r.filter(x=>[x.categoria,x.nota,x.actividad].join(" ").toLowerCase().includes(buscar.toLowerCase()));
    return r.sort((a,b)=>b.fecha.localeCompare(a.fecha));
  },[registros,pTipo,pVal,fTipo,buscar]);

  const m = calcM(filtrados);

  return <div>
    <SelectorPeriodo registros={registros} pTipo={pTipo} pVal={pVal} onChange={(t,v)=>{ setPTipo(t); setPVal(v); }}/>
    <input type="text" placeholder="🔍 Buscar..." value={buscar} onChange={e=>setBuscar(e.target.value)} style={{...inp,marginBottom:10}}/>
    <div style={{display:"flex",gap:6,marginBottom:12}}>
      {[["todos","Todos"],["ingreso","Ingresos"],["gasto","Gastos"]].map(([k,l])=>(
        <button key={k} onClick={()=>setFTipo(k)} style={{padding:"6px 14px",borderRadius:8,border:`1.5px solid ${fTipo===k?color:C.border}`,cursor:"pointer",fontSize:12,fontWeight:700,background:fTipo===k?color:C.card,color:fTipo===k?"#fff":C.muted}}>{l}</button>
      ))}
    </div>
    <div style={{background:C.card2,borderRadius:12,padding:"10px 16px",marginBottom:14,display:"flex",justifyContent:"space-between",border:`1px solid ${C.border}`}}>
      <span style={{color:C.muted,fontSize:12}}>{filtrados.length} registros · {fmtH(m.totalH)}</span>
      <span style={{fontWeight:800,fontSize:15,color:m.util>=0?C.success:C.rojoL,fontFamily:"monospace"}}>{fmt(m.util)}</span>
    </div>
    {filtrados.length===0
      ? <div style={{textAlign:"center",color:C.muted,padding:"50px 0"}}>Sin registros en este período</div>
      : filtrados.map(r=><div key={r.id} style={{borderBottom:`1px solid ${C.border}`,padding:"13px 0",display:"flex",gap:10,alignItems:"flex-start"}}>
        <div style={{width:6,height:6,borderRadius:"50%",background:r.tipo==="ingreso"?C.success:r.soloHoras?C.warning:C.rojoL,marginTop:6,flexShrink:0}}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            {r.soloHoras&&"⏱ "}{r.actividad||r.categoria}
            {r.esFijo&&<Badge color={C.rojoL}>FIJO</Badge>}
            {r.soloHoras&&<Badge color={C.warning}>Horas</Badge>}
          </div>
          <div style={{fontSize:11,color:C.muted,marginTop:3}}>
            {r.fecha}{r.horas>0&&` · ${fmtH(r.horas)}`}{r.turistas>0&&` · ${r.turistas} turistas`}{r.kg>0&&` · ${r.kg}kg`}{r.cachorros>0&&` · ${r.cachorros} cachorros`}{r.nota&&` · ${r.nota}`}
          </div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          {!r.soloHoras&&<div style={{fontWeight:800,fontSize:14,color:r.tipo==="ingreso"?C.success:C.rojoL,fontFamily:"monospace"}}>{r.tipo==="ingreso"?"+":"-"}{fmt(r.monto)}</div>}
          <div style={{display:"flex",gap:8,marginTop:4,justifyContent:"flex-end"}}>
            {!r.soloHoras&&<button onClick={()=>onEditar(r)} style={{background:"none",border:"none",color:C.muted,fontSize:13,cursor:"pointer"}}>✏️</button>}
            <button onClick={()=>setConfirm(r.id)} style={{background:"none",border:"none",color:C.rojoL,fontSize:13,cursor:"pointer"}}>🗑</button>
          </div>
        </div>
      </div>)
    }
    {confirm&&<Confirm msg="¿Eliminar este registro?" onSi={()=>{ onEliminar(confirm); setConfirm(null); }} onNo={()=>setConfirm(null)}/>}
  </div>;
}

// ── RESUMEN HORAS ─────────────────────────────────────────────────────────────
function ResumenHoras({ horasData }){
  const anio=new Date().getFullYear().toString(), mes=new Date().toISOString().slice(0,7), sem=semISO(hoy());
  const tA=horasData.filter(h=>h.fecha.startsWith(anio)).reduce((s,h)=>s+h.horas,0);
  const tM=horasData.filter(h=>h.fecha.startsWith(mes)).reduce((s,h)=>s+h.horas,0);
  const tS=horasData.filter(h=>semISO(h.fecha)===sem).reduce((s,h)=>s+h.horas,0);
  const porMod=MODULOS.filter(m=>m.id!=="dashboard"&&m.id!=="jean").map(m=>({...m,h:horasData.filter(h=>h.modulo===m.id&&h.fecha.startsWith(mes)).reduce((s,h)=>s+h.horas,0)})).filter(m=>m.h>0);
  return <Card style={{marginBottom:14}}>
    <div style={{color:C.muted,fontSize:10,marginBottom:14,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>⏱ Mis horas de trabajo</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:porMod.length?14:0}}>
      {[["Esta sem.",tS],[`Mes ${mes.slice(5)}`,tM],[`Año ${anio}`,tA]].map(([l,v])=>(
        <div key={l} style={{background:C.card2,borderRadius:10,padding:"12px 8px",textAlign:"center",border:`1px solid ${C.border}`}}>
          <div style={{color:C.muted,fontSize:9,textTransform:"uppercase",marginBottom:4}}>{l}</div>
          <div style={{color:C.warning,fontWeight:800,fontSize:16,fontFamily:"monospace"}}>{fmtH(v)}</div>
        </div>
      ))}
    </div>
    {porMod.length>0&&<div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>{porMod.map(m=><div key={m.id} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}><span style={{color:m.color,fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>{React.createElement(ICONOS[m.id],{size:14,color:m.color})} {m.label}</span><span style={{color:C.text,fontWeight:700,fontFamily:"monospace",fontSize:13}}>{fmtH(m.h)}</span></div>)}</div>}
  </Card>;
}


// ── WIDGET DE SALARIO (reutilizable en todos los módulos) ────────────────────
function SalarioWidget({ modulo, label, color, salarios, onPagarSalario, todosRegistros }) {
  const mes  = new Date().toISOString().slice(0,7);
  const anio = new Date().getFullYear().toString();

  // Horas remuneradas este mes (guiado, trabajo directo con ingreso/gasto)
  const horasMes = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(mes)&&r.horas>0&&!r.soloHoras&&!r.tipoVida)
    .reduce((s,r)=>s+r.horas,0);

  // Horas donadas (preparación, WhatsApp, admin) — no se pagan
  const horasDonadas = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(mes)&&r.soloHoras)
    .reduce((s,r)=>s+r.horas,0);

  const devengadoMes = horasMes * TARIFA_HORA;
  const acum   = salarioAcumulado(modulo, salarios);
  const pagado = salarioPagado(modulo, salarios);
  const deuda  = Math.max(0, acum - pagado);

  // Ingresos y gastos operativos del mes (sin contar salario)
  const ingMes = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(mes)&&r.tipo==="ingreso"&&!r.soloHoras&&!r.tipoVida)
    .reduce((s,r)=>s+r.monto,0);
  const gasMes = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(mes)&&r.tipo==="gasto"&&!r.soloHoras&&!r.tipoVida)
    .reduce((s,r)=>s+r.monto,0);

  // Salario YA PAGADO este mes (registros en Jean con categoria "Salario X")
  const salPagadoMes = todosRegistros
    .filter(r=>r.modulo==="jean"&&r.fecha.startsWith(mes)&&r.categoria===`Salario ${label}`&&r.tipo==="ingreso")
    .reduce((s,r)=>s+r.monto,0);

  // Lo que queda para el negocio = Ingresos - Gastos operativos - Salario pagado
  const quedaNegocio = ingMes - gasMes - salPagadoMes;

  // Acumulado anual del negocio
  const ingAnio = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(anio)&&r.tipo==="ingreso"&&!r.soloHoras&&!r.tipoVida)
    .reduce((s,r)=>s+r.monto,0);
  const gasAnio = todosRegistros
    .filter(r=>r.modulo===modulo&&r.fecha.startsWith(anio)&&r.tipo==="gasto"&&!r.soloHoras&&!r.tipoVida)
    .reduce((s,r)=>s+r.monto,0);
  const salPagadoAnio = todosRegistros
    .filter(r=>r.modulo==="jean"&&r.fecha.startsWith(anio)&&r.categoria===`Salario ${label}`&&r.tipo==="ingreso")
    .reduce((s,r)=>s+r.monto,0);
  const quedaAnio = ingAnio - gasAnio - salPagadoAnio;

  return <Card style={{marginBottom:12}}>
    <div style={{color:C.muted,fontSize:10,marginBottom:14,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>💰 Mi salario — {label}</div>

    {/* Horas este mes */}
    <div style={{background:C.card2,borderRadius:10,padding:"12px 14px",marginBottom:10,border:`1px solid ${C.border}`}}>
      <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",marginBottom:8}}>Este mes</div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{color:C.text,fontSize:13}}>{fmtH(horasMes)} trabajadas × ₡{TARIFA_HORA.toLocaleString("es-CR")}/h</span>
        <span style={{color:color,fontWeight:800,fontFamily:"monospace"}}>{fmt(devengadoMes)}</span>
      </div>
      {horasDonadas>0&&<div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
        <span style={{color:C.muted,fontSize:12}}>+ {fmtH(horasDonadas)} donadas (prep/admin)</span>
        <span style={{color:C.muted,fontSize:12}}>sin cobro</span>
      </div>}
    </div>

    {/* Salario acumulado */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10}}>
      {[["Devengado total",fmt(acum),color],["Ya cobrado",fmt(pagado),C.success],["Pendiente",fmt(deuda),deuda>0?C.warning:C.muted]].map(([l,v,c])=>(
        <div key={l} style={{background:C.card2,borderRadius:8,padding:"8px 6px",border:`1px solid ${C.border}`,textAlign:"center"}}>
          <div style={{color:C.muted,fontSize:9,textTransform:"uppercase",marginBottom:3,lineHeight:1.2}}>{l}</div>
          <div style={{color:c,fontWeight:800,fontFamily:"monospace",fontSize:12}}>{v}</div>
        </div>
      ))}
    </div>

    {/* Balance del negocio — lógica correcta */}
    <div style={{background:`${color}10`,borderRadius:10,padding:"12px 14px",marginBottom:10,border:`1px solid ${color}33`}}>
      <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1,marginBottom:10,fontWeight:700}}>Balance del negocio</div>
      {[
        ["Ingresos este mes", ingMes, C.success, "+"],
        ["Gastos operativos", gasMes, C.rojoL, "-"],
        ["Mi salario pagado", salPagadoMes, C.warning, "-"],
      ].map(([l,v,c,s])=>(
        <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${C.border}`}}>
          <span style={{color:C.muted,fontSize:12}}>{l}</span>
          <span style={{color:c,fontFamily:"monospace",fontSize:12,fontWeight:600}}>{s}{fmt(v)}</span>
        </div>
      ))}
      <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0 0"}}>
        <span style={{color:C.text,fontSize:13,fontWeight:700}}>Queda para el negocio</span>
        <span style={{color:quedaNegocio>=0?C.success:C.rojoL,fontWeight:900,fontFamily:"monospace",fontSize:15}}>{fmt(quedaNegocio)}</span>
      </div>
      {quedaAnio!==quedaNegocio&&<div style={{display:"flex",justifyContent:"space-between",padding:"4px 0 0"}}>
        <span style={{color:C.muted,fontSize:11}}>Acumulado año</span>
        <span style={{color:quedaAnio>=0?C.success:C.rojoL,fontFamily:"monospace",fontSize:11,fontWeight:700}}>{fmt(quedaAnio)}</span>
      </div>}
    </div>

    {/* ₡ real por hora este módulo */}
    {(()=>{
      const anio = new Date().getFullYear().toString();
      const hTotAnio = todosRegistros.filter(r=>r.modulo===modulo&&r.horas>0&&!r.tipoVida&&r.fecha.startsWith(anio)).reduce((s,r)=>s+r.horas,0);
      const ingA = todosRegistros.filter(r=>r.modulo===modulo&&r.tipo==="ingreso"&&!r.soloHoras&&!r.tipoVida&&r.fecha.startsWith(anio)).reduce((s,r)=>s+r.monto,0);
      const gasA = todosRegistros.filter(r=>r.modulo===modulo&&r.tipo==="gasto"&&!r.soloHoras&&!r.tipoVida&&r.fecha.startsWith(anio)).reduce((s,r)=>s+r.monto,0);
      const util = ingA - gasA;
      const hReal = hTotAnio>0&&util>0 ? Math.round(util/hTotAnio) : null;
      if(!hTotAnio) return null;
      return <div style={{background:C.card2,borderRadius:8,padding:"10px 12px",marginBottom:10,border:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{color:C.muted,fontSize:12}}>Mi ₡ real/hora ({new Date().getFullYear()})</span>
        <span style={{color:hReal&&hReal>=TARIFA_HORA?C.success:C.warning,fontWeight:800,fontFamily:"monospace",fontSize:14}}>{hReal!==null?fmt(hReal):"—"}</span>
      </div>;
    })()}
    {/* Pagar salario */}
    {deuda>0&&<button onClick={()=>onPagarSalario(modulo,deuda,label)} style={{width:"100%",padding:"12px",background:color,color:"#fff",border:"none",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer",letterSpacing:0.3}}>
      Pagarme salario pendiente — {fmt(deuda)}
    </button>}
    {deuda===0&&acum>0&&<div style={{textAlign:"center",color:C.success,fontSize:12,fontWeight:700,padding:"8px 0"}}>✓ Salario al día</div>}
  </Card>;
}

// ── MÓDULO GENÉRICO (Catarata, Café, Perros) ──────────────────────────────────
function ModuloNegocio({ modulo, color, label, registros, camadas=[], cosechas=[], onGuardar, onEliminar, onNuevaCamada, onCerrarCamada, onNuevaCosecha, onCerrarCosecha, config={}, onConfig, extraResumen, salarios={}, onPagarSalario, todosRegistros=[] }){
  const [vista,    setVista]   = useState("resumen");
  const [showForm, setShowForm]= useState(false);
  const [showH,    setShowH]   = useState(false);
  const [editando, setEditando]= useState(null);
  const [showNueva,setShowNueva]=useState(false);
  const [nNombre,  setNNombre] = useState("");
  const [nFecha,   setNFecha]  = useState(hoy());
  const [confirm,  setConfirm] = useState(null);

  const mes  = new Date().toISOString().slice(0,7);
  const anio = new Date().getFullYear().toString();
  const mTotal = calcM(registros);
  const mMes   = calcM(registros.filter(r=>r.fecha.startsWith(mes)));

  const porMes = useMemo(()=>{
    const map={};
    registros.filter(r=>r.fecha.startsWith(anio)&&!r.soloHoras).forEach(r=>{
      const m=r.fecha.slice(0,7);
      if(!map[m]) map[m]={mes:m,ing:0,gas:0};
      if(r.tipo==="ingreso") map[m].ing+=r.monto; else if(r.tipo==="gasto") map[m].gas+=r.monto;
    });
    return Object.values(map).sort((a,b)=>a.mes.localeCompare(b.mes));
  },[registros,anio]);

  const colecciones = modulo==="perros"?camadas:cosechas;
  const colLabel    = modulo==="perros"?"Camada":"Cosecha";
  const metricasCols= useMemo(()=>colecciones.map(c=>{
    const key  = modulo==="perros"?"camadaId":"cosechaId";
    const regs = registros.filter(r=>r[key]===c.id);
    const kg   = regs.filter(r=>r.kg).reduce((s,r)=>s+r.kg,0);
    const cach = regs.filter(r=>r.cachorros).reduce((s,r)=>s+r.cachorros,0);
    return {...c,...calcM(regs),kg,cachorros:cach};
  }),[colecciones,registros]);

  const g = (r)=>{ onGuardar(r); setShowForm(false); setShowH(false); setEditando(null); };

  const crearColeccion = () => {
    if(!nNombre.trim()) return;
    if(modulo==="perros") onNuevaCamada({id:uid(),nombre:nNombre,fecha:nFecha});
    else onNuevaCosecha({id:uid(),nombre:nNombre,fecha:nFecha});
    setShowNueva(false); setNNombre("");
  };

  const cerrarColeccion = (id) => {
    if(modulo==="perros") onCerrarCamada(id); else onCerrarCosecha(id);
  };

  const tabs = modulo==="cafe"||modulo==="perros"
    ? ["resumen",colLabel.toLowerCase()+"s","registros"]
    : ["resumen","registros"];

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <h2 style={{margin:0,color,fontSize:21,fontWeight:800,display:"flex",alignItems:"center",gap:8}}>{React.createElement(ICONOS[modulo],{size:22,color})} {label}</h2>
      <div style={{display:"flex",gap:6}}>
        {(modulo==="cafe"||modulo==="perros")&&<Btn onClick={()=>setShowNueva(true)} color={color} outline small>+ {colLabel}</Btn>}
        <Btn onClick={()=>setShowH(true)} color={color} outline small>⏱</Btn>
        <Btn onClick={()=>{ setEditando(null); setShowForm(true); }} color={color} small>+ Reg.</Btn>
      </div>
    </div>

    <div style={{display:"flex",gap:4,marginBottom:16,background:C.card2,borderRadius:10,padding:4}}>
      {tabs.map(t=><button key={t} onClick={()=>setVista(t)} style={{flex:1,padding:"7px",borderRadius:7,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,background:vista===t?color:"transparent",color:vista===t?"#fff":C.muted,textTransform:"capitalize"}}>{t==="camadas"?"Camadas":t==="cosechas"?"Cosechas":t==="resumen"?"Resumen":"Registros"}</button>)}
    </div>

    {vista==="resumen"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Pill label="Utilidad total" valor={fmt(mTotal.util)} color={mTotal.util>=0?C.success:C.rojoL}/>
        <Pill label="₡/hora total" valor={mTotal.porHora!==null?fmt(mTotal.porHora):"—"} color={color} sub={`${fmtH(mTotal.totalH)} invertidas`}/>
        <Pill label="Utilidad este mes" valor={fmt(mMes.util)} color={color}/>
        <Pill label="₡/hora este mes" valor={mMes.porHora!==null?fmt(mMes.porHora):"—"} color={color} sub={fmtH(mMes.totalH)}/>
      </div>
      {extraResumen&&extraResumen({registros,config,onConfig,mTotal,mMes})}
      <SalarioWidget modulo={modulo} label={label} color={color} salarios={salarios} todosRegistros={todosRegistros} onPagarSalario={onPagarSalario}/>
      {porMes.length>0&&<Card>
        <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Ingresos vs Gastos {anio}</div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={porMes} margin={{left:-24,right:4}}>
            <XAxis dataKey="mes" tick={{fontSize:10,fill:C.muted}} tickFormatter={d=>d.slice(5)}/>
            <YAxis tick={{fontSize:10,fill:C.muted}} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
            <Tooltip contentStyle={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10}} labelStyle={{color:C.text}} formatter={(v,n)=>[fmt(v),n==="ing"?"Ingresos":"Gastos"]}/>
            <Bar dataKey="ing" fill={C.success} radius={[5,5,0,0]}/>
            <Bar dataKey="gas" fill={C.rojoL} radius={[5,5,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>}
      <Card>
        <div style={{color:C.muted,fontSize:10,marginBottom:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Alerta horas / mes</div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <input type="number" placeholder="ej: 40" value={config?.alertaHoras||""} onChange={e=>onConfig({...config,alertaHoras:e.target.value})} style={{...inp,width:80}}/>
          <span style={{color:C.muted,fontSize:13}}>horas</span>
          {config?.alertaHoras&&mMes.totalH>=Number(config.alertaHoras)&&<Badge color={C.warning}>⚠ Límite</Badge>}
        </div>
      </Card>
    </div>}

    {(vista==="camadas"||vista==="cosechas")&&<div style={{display:"flex",flexDirection:"column",gap:10}}>
      {colecciones.length===0
        ? <div style={{textAlign:"center",color:C.muted,padding:"40px 0"}}>Sin {vista}. Tocá + {colLabel}.</div>
        : metricasCols.map(c=><Card key={c.id}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
            <div><div style={{fontWeight:800,color:C.text,fontSize:15}}>{c.nombre}</div><div style={{color:C.muted,fontSize:11,marginTop:3}}>{c.fecha} · {c.cerrada?"✅ Cerrada":"🟢 Activa"}</div></div>
            {!c.cerrada&&<Btn onClick={()=>setConfirm(c.id)} outline color={C.muted} small>Cerrar</Btn>}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[["Utilidad",fmt(c.util),c.util>=0?C.success:C.rojoL],["₡/hora",c.porHora!==null?fmt(c.porHora):"—",color],[modulo==="perros"?"Cachorros":"Kg vendidos",modulo==="perros"?c.cachorros:(c.kg||0),color]].map(([l,v,col])=>(
              <div key={l} style={{textAlign:"center",background:C.card2,borderRadius:8,padding:"8px 4px",border:`1px solid ${C.border}`}}>
                <div style={{color:C.muted,fontSize:9,textTransform:"uppercase",letterSpacing:0.5}}>{l}</div>
                <div style={{color:col,fontWeight:800,fontSize:13,fontFamily:"monospace",marginTop:3}}>{v}</div>
              </div>
            ))}
          </div>
        </Card>)
      }
    </div>}

    {vista==="registros"&&<ListaRegs registros={registros} color={color} modulo={modulo} onEditar={r=>{ setEditando(r); setShowForm(true); }} onEliminar={onEliminar}/>}

    {showNueva&&<Modal title={`Nueva ${colLabel.toLowerCase()}`} onClose={()=>setShowNueva(false)} accent={color}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div><label style={lbl}>Nombre</label><input type="text" value={nNombre} onChange={e=>setNNombre(e.target.value)} placeholder={`ej: ${modulo==="perros"?"Luna — Junio 2026":"Cosecha 2026"}`} style={inp}/></div>
        <div><label style={lbl}>Fecha inicio</label><input type="date" value={nFecha} onChange={e=>setNFecha(e.target.value)} style={inp}/></div>
        <Btn onClick={crearColeccion} color={color} full disabled={!nNombre.trim()}>Crear {colLabel.toLowerCase()}</Btn>
      </div>
    </Modal>}

    {confirm&&<Confirm msg={`¿Cerrar esta ${colLabel.toLowerCase()}?`} onSi={()=>{ cerrarColeccion(confirm); setConfirm(null); }} onNo={()=>setConfirm(null)}/>}

    {showH&&<Modal title={`Registrar horas — ${label}`} onClose={()=>setShowH(false)} accent={color}>
      <FormHoras modulo={modulo} color={color} camadas={camadas} cosechas={cosechas} onGuardar={g} onCerrar={()=>setShowH(false)}/>
    </Modal>}

    {showForm&&<Modal title={editando?"Editar registro":`Nuevo — ${label}`} onClose={()=>{ setShowForm(false); setEditando(null); }} accent={color}>
      <FormReg modulo={modulo} color={color} cats={CAT[modulo]||{}} camadas={camadas} cosechas={cosechas} onGuardar={g} onCerrar={()=>{ setShowForm(false); setEditando(null); }} editando={editando}/>
    </Modal>}
  </div>;
}


// ── MÓDULO PRÉSTAMOS ENTRE NEGOCIOS ─────────────────────────────────────────
function PrestamosWidget({ prestamos=[], onAgregar, onPagar, onEliminar }) {
  const [show,    setShow]    = React.useState(false);
  const [confirm, setConfirm] = React.useState(null);
  const [form,    setForm]    = React.useState({
    de:"catarata", para:"cafe", monto:"", fecha:hoy(), nota:""
  });

  const mods = MODULOS.filter(m=>m.id!=="dashboard"&&m.id!=="jean");
  const INTERES = 0.10;

  const guardarPrestamo = () => {
    if(!form.monto||Number(form.monto)<=0||form.de===form.para) return;
    const monto = Number(form.monto);
    onAgregar({
      id: uid(), de: form.de, para: form.para,
      monto, interes: Math.round(monto * INTERES),
      total: Math.round(monto * (1 + INTERES)),
      fecha: form.fecha, nota: form.nota,
      pagado: false, fechaPago: null,
    });
    setShow(false);
    setForm({de:"catarata",para:"cafe",monto:"",fecha:hoy(),nota:""});
  };

  const pendientes = prestamos.filter(p=>!p.pagado);
  const pagados    = prestamos.filter(p=>p.pagado);

  const modColor = (id) => MODULOS.find(m=>m.id===id)?.color || C.text;
  const modLabel = (id) => MODULOS.find(m=>m.id===id)?.label || id;
  const ModIcon  = (id) => { const Ic = ICONOS[id]; return Ic ? <Ic size={13} color={modColor(id)}/> : null; };

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <h3 style={{margin:0,color:C.azulGlow,fontSize:16,fontWeight:800}}>🤝 Préstamos entre negocios</h3>
      <button onClick={()=>setShow(true)} style={{background:C.azul,color:"#fff",border:"none",borderRadius:9,padding:"8px 16px",fontWeight:700,fontSize:13,cursor:"pointer"}}>+ Préstamo</button>
    </div>

    {pendientes.length===0&&pagados.length===0&&
      <div style={{textAlign:"center",color:C.muted,padding:"30px 0",fontSize:13}}>Sin préstamos registrados</div>}

    {pendientes.length>0&&<div style={{marginBottom:16}}>
      <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700,marginBottom:8}}>Pendientes</div>
      {pendientes.map(p=><Card key={p.id} style={{marginBottom:8,border:`1.5px solid ${C.warning}44`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            <span style={{display:"flex",alignItems:"center",gap:4,color:modColor(p.de),fontWeight:700,fontSize:13}}>{ModIcon(p.de)}{modLabel(p.de)}</span>
            <span style={{color:C.muted,fontSize:12}}>→</span>
            <span style={{display:"flex",alignItems:"center",gap:4,color:modColor(p.para),fontWeight:700,fontSize:13}}>{ModIcon(p.para)}{modLabel(p.para)}</span>
          </div>
          <button onClick={()=>setConfirm({type:"del",id:p.id})} style={{background:"none",border:"none",color:C.rojoL,cursor:"pointer",fontSize:14}}>🗑</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10}}>
          {[["Prestado",fmt(p.monto),C.text],["Interés 10%",fmt(p.interes),C.warning],["Total a devolver",fmt(p.total),C.rojoL]].map(([l,v,c])=>(
            <div key={l} style={{background:C.card2,borderRadius:7,padding:"7px 6px",textAlign:"center"}}>
              <div style={{color:C.muted,fontSize:9,textTransform:"uppercase",marginBottom:2,lineHeight:1.2}}>{l}</div>
              <div style={{color:c,fontWeight:800,fontFamily:"monospace",fontSize:12}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{fontSize:11,color:C.muted,marginBottom:8}}>{p.fecha}{p.nota&&` · ${p.nota}`}</div>
        <button onClick={()=>setConfirm({type:"pay",id:p.id})} style={{width:"100%",padding:"9px",background:`${C.success}22`,color:C.success,border:`1.5px solid ${C.success}`,borderRadius:8,fontWeight:700,fontSize:13,cursor:"pointer"}}>
          ✓ Marcar como pagado — {fmt(p.total)}
        </button>
      </Card>)}
    </div>}

    {pagados.length>0&&<div>
      <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700,marginBottom:8}}>Pagados</div>
      {pagados.map(p=><div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${C.border}`,opacity:0.6}}>
        <span style={{color:C.text,fontSize:12}}>{modLabel(p.de)} → {modLabel(p.para)}</span>
        <span style={{color:C.success,fontFamily:"monospace",fontSize:12,fontWeight:700}}>✓ {fmt(p.total)}</span>
      </div>)}
    </div>}

    {show&&<Modal title="Nuevo préstamo" onClose={()=>setShow(false)} accent={C.azulL}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><label style={lbl}>De (presta)</label>
            <select value={form.de} onChange={e=>setForm(f=>({...f,de:e.target.value}))} style={inp}>
              {mods.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
          </div>
          <div><label style={lbl}>Para (recibe)</label>
            <select value={form.para} onChange={e=>setForm(f=>({...f,para:e.target.value}))} style={inp}>
              {mods.filter(m=>m.id!==form.de).map(m=><option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
          </div>
        </div>
        <div><label style={lbl}>Monto (₡)</label>
          <input type="number" value={form.monto} onChange={e=>setForm(f=>({...f,monto:e.target.value}))} style={inp} min="0" placeholder="0"/>
        </div>
        {form.monto&&Number(form.monto)>0&&<div style={{background:`${C.azul}20`,borderRadius:9,padding:"10px 14px",border:`1px solid ${C.azul}44`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{color:C.muted,fontSize:12}}>Interés 10%</span><span style={{color:C.warning,fontFamily:"monospace",fontSize:12}}>{fmt(Number(form.monto)*0.1)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:C.text,fontSize:13,fontWeight:700}}>Total a devolver</span><span style={{color:C.rojoL,fontFamily:"monospace",fontSize:14,fontWeight:800}}>{fmt(Number(form.monto)*1.1)}</span></div>
        </div>}
        <div><label style={lbl}>Fecha</label>
          <input type="date" value={form.fecha} onChange={e=>setForm(f=>({...f,fecha:e.target.value}))} style={inp}/>
        </div>
        <div><label style={lbl}>Nota (opcional)</label>
          <input type="text" value={form.nota} onChange={e=>setForm(f=>({...f,nota:e.target.value}))} style={inp} placeholder="ej: para comprar fertilizante..."/>
        </div>
        <div style={{display:"flex",gap:10}}>
          <Btn onClick={()=>setShow(false)} outline color={C.muted} style={{flex:1}}>Cancelar</Btn>
          <Btn onClick={guardarPrestamo} color={C.azulL} style={{flex:2}} disabled={!form.monto||Number(form.monto)<=0||form.de===form.para}>Registrar préstamo</Btn>
        </div>
      </div>
    </Modal>}

    {confirm?.type==="del"&&<Confirm msg="¿Eliminar este préstamo?" onSi={()=>{ onEliminar(confirm.id); setConfirm(null); }} onNo={()=>setConfirm(null)}/>}
    {confirm?.type==="pay"&&<Confirm msg="¿Marcar como pagado?" onSi={()=>{ onPagar(confirm.id); setConfirm(null); }} onNo={()=>setConfirm(null)}/>}
  </div>;
}

// ── MÓDULO VICTORIUS ──────────────────────────────────────────────────────────
function ModuloVictorius({ registros, onGuardar, onEliminar, salarios={}, onPagarSalario, todosRegistros=[] }){
  const [vista,    setVista]    = useState("resumen");
  const [showV,    setShowV]    = useState(false);
  const [showG,    setShowG]    = useState(false);
  const [fvFecha,  setFvFecha]  = useState(hoy());
  const [fvTam,    setFvTam]    = useState(VICT_TAMAÑOS[0]);
  const [fvCant,   setFvCant]   = useState("");
  const [fvPrecio, setFvPrecio] = useState("");
  const [fvCanal,  setFvCanal]  = useState(VICT_CANALES[0]);
  const [fvNota,   setFvNota]   = useState("");
  const [fgFecha,  setFgFecha]  = useState(hoy());
  const [fgCat,    setFgCat]    = useState(VICT_GASTOS[0]);
  const [fgMonto,  setFgMonto]  = useState("");
  const [fgNota,   setFgNota]   = useState("");
  const [fgCustom, setFgCustom] = useState("");
  const [confirm,  setConfirm]  = useState(null);

  const mes=new Date().toISOString().slice(0,7), anio=new Date().getFullYear().toString();
  const ventas=registros.filter(r=>r.tipo==="ingreso"), gastos=registros.filter(r=>r.tipo==="gasto");
  const vMes=ventas.filter(r=>r.fecha.startsWith(mes)), gMes=gastos.filter(r=>r.fecha.startsWith(mes));
  const tVM=vMes.reduce((s,r)=>s+r.monto,0), tGM=gMes.reduce((s,r)=>s+r.monto,0), utilM=tVM-tGM;
  const tVA=ventas.filter(r=>r.fecha.startsWith(anio)).reduce((s,r)=>s+r.monto,0);
  const tGA=gastos.filter(r=>r.fecha.startsWith(anio)).reduce((s,r)=>s+r.monto,0);
  const totalPaqM=vMes.reduce((s,r)=>s+(r.cantidad||0),0);
  const margenPaq=totalPaqM>0?utilM/totalPaqM:0;

  const porMes=useMemo(()=>{
    const map={};
    registros.filter(r=>r.fecha.startsWith(anio)).forEach(r=>{ const m=r.fecha.slice(0,7); if(!map[m]) map[m]={mes:m,ing:0,gas:0}; if(r.tipo==="ingreso") map[m].ing+=r.monto; else map[m].gas+=r.monto; });
    return Object.values(map).sort((a,b)=>a.mes.localeCompare(b.mes));
  },[registros,anio]);

  const guardarVenta=()=>{
    if(!fvCant||!fvPrecio) return;
    onGuardar({id:uid(),modulo:"victorius",tipo:"ingreso",fecha:fvFecha,categoria:"Venta de café molido",monto:Number(fvCant)*Number(fvPrecio),cantidad:Number(fvCant),tamaño:fvTam,precio:Number(fvPrecio),canal:fvCanal,nota:fvNota,horas:0});
    setShowV(false); setFvFecha(hoy()); setFvCant(""); setFvPrecio(""); setFvNota("");
  };
  const guardarGasto=()=>{
    if(!fgMonto) return;
    const cat=fgCat.startsWith("Otro")&&fgCustom.trim()?fgCustom.trim():fgCat;
    onGuardar({id:uid(),modulo:"victorius",tipo:"gasto",fecha:fgFecha,categoria:cat,monto:Number(fgMonto),nota:fgNota,horas:0});
    setShowG(false); setFgFecha(hoy()); setFgMonto(""); setFgNota(""); setFgCustom("");
  };

  const todos=[...registros].sort((a,b)=>b.fecha.localeCompare(a.fecha));

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <div><h2 style={{margin:0,color:VICT_COLOR,fontSize:21,fontWeight:800,display:"flex",alignItems:"center",gap:8}}><IconVictorius size={22} color={VICT_COLOR}/> Victorius</h2><div style={{color:C.muted,fontSize:11,marginTop:2}}>Café molido procesado</div></div>
      <div style={{display:"flex",gap:6}}><Btn onClick={()=>setShowG(true)} color={VICT_COLOR} outline small>+ Gasto</Btn><Btn onClick={()=>setShowV(true)} color={VICT_COLOR} small>+ Venta</Btn></div>
    </div>
    <div style={{display:"flex",gap:4,marginBottom:16,background:C.card2,borderRadius:10,padding:4}}>
      {[["resumen","Resumen"],["registros","Registros"]].map(([k,l])=><button key={k} onClick={()=>setVista(k)} style={{flex:1,padding:"7px",borderRadius:7,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,background:vista===k?"#8b6914":"transparent",color:vista===k?"#fff":C.muted}}>{l}</button>)}
    </div>
    {vista==="resumen"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Pill label="Ventas este mes" valor={fmt(tVM)} color={C.success}/>
        <Pill label="Gastos este mes" valor={fmt(tGM)} color={C.rojoL}/>
        <Pill label="Utilidad este mes" valor={fmt(utilM)} color={utilM>=0?C.success:C.rojoL}/>
        <Pill label="Margen / paquete" valor={totalPaqM>0?fmt(margenPaq):"—"} color={VICT_COLOR} sub={totalPaqM>0?`${totalPaqM} paq.`:"sin ventas"}/>
      </div>
      {VICT_TAMAÑOS.some(t=>vMes.filter(r=>r.tamaño===t).reduce((s,r)=>s+(r.cantidad||0),0)>0)&&<Card>
        <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Paquetes vendidos este mes</div>
        {VICT_TAMAÑOS.map(t=>{ const n=vMes.filter(r=>r.tamaño===t).reduce((s,r)=>s+(r.cantidad||0),0); const ing=vMes.filter(r=>r.tamaño===t).reduce((s,r)=>s+r.monto,0); if(!n) return null;
          return <div key={t} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{background:`${VICT_COLOR}22`,border:`1px solid ${VICT_COLOR}44`,borderRadius:8,padding:"4px 10px",color:VICT_COLOR,fontWeight:700,fontSize:13}}>{t}</div><span style={{color:C.text,fontSize:13}}>{n} paq.</span></div>
            <span style={{color:C.success,fontWeight:700,fontFamily:"monospace"}}>{fmt(ing)}</span>
          </div>;
        })}
      </Card>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Pill label={`Ventas ${anio}`} valor={fmt(tVA)} color={C.success}/>
        <Pill label={`Utilidad ${anio}`} valor={fmt(tVA-tGA)} color={(tVA-tGA)>=0?C.success:C.rojoL}/>
      </div>
      <SalarioWidget modulo="victorius" label="Victorius" color={VICT_COLOR} salarios={salarios} todosRegistros={todosRegistros} onPagarSalario={onPagarSalario}/>
      {porMes.length>0&&<Card>
        <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Ventas vs Gastos {anio}</div>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={porMes} margin={{left:-24,right:4}}>
            <XAxis dataKey="mes" tick={{fontSize:10,fill:C.muted}} tickFormatter={d=>d.slice(5)}/>
            <YAxis tick={{fontSize:10,fill:C.muted}} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
            <Tooltip contentStyle={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10}} labelStyle={{color:C.text}} formatter={(v,n)=>[fmt(v),n==="ing"?"Ventas":"Gastos"]}/>
            <Bar dataKey="ing" fill={VICT_COLOR} radius={[5,5,0,0]}/>
            <Bar dataKey="gas" fill={C.rojoL} radius={[5,5,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>}
    </div>}
    {vista==="registros"&&<div>
      <div style={{background:C.card2,borderRadius:12,padding:"10px 16px",marginBottom:14,display:"flex",justifyContent:"space-between",border:`1px solid ${C.border}`}}><span style={{color:C.muted,fontSize:12}}>{todos.length} registros</span><span style={{fontWeight:800,fontSize:14,color:(tVA-tGA)>=0?C.success:C.rojoL,fontFamily:"monospace"}}>{fmt(tVA-tGA)} año</span></div>
      {todos.map(r=><div key={r.id} style={{borderBottom:`1px solid ${C.border}`,padding:"12px 0",display:"flex",gap:10,alignItems:"flex-start"}}>
        <div style={{width:6,height:6,borderRadius:"50%",background:r.tipo==="ingreso"?C.success:C.rojoL,marginTop:6,flexShrink:0}}/>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:C.text}}>{r.tipo==="ingreso"?`${r.cantidad} paq × ${r.tamaño} — ${r.canal||""}`:r.categoria}</div><div style={{fontSize:11,color:C.muted,marginTop:2}}>{r.fecha}{r.tipo==="ingreso"&&r.precio&&` · ₡${r.precio.toLocaleString("es-CR")}/paq`}{r.nota&&` · ${r.nota}`}</div></div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <div style={{fontWeight:800,fontSize:14,color:r.tipo==="ingreso"?C.success:C.rojoL,fontFamily:"monospace"}}>{r.tipo==="ingreso"?"+":"-"}{fmt(r.monto)}</div>
          <button onClick={()=>setConfirm(r.id)} style={{background:"none",border:"none",color:C.rojoL,fontSize:13,cursor:"pointer",marginTop:4}}>🗑</button>
        </div>
      </div>)}
    </div>}
    {showV&&<Modal title="Nueva venta — Victorius" onClose={()=>setShowV(false)} accent={VICT_COLOR}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div><label style={lbl}>Fecha</label><input type="date" value={fvFecha} onChange={e=>setFvFecha(e.target.value)} style={inp}/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><label style={lbl}>Tamaño</label><select value={fvTam} onChange={e=>setFvTam(e.target.value)} style={inp}>{VICT_TAMAÑOS.map(t=><option key={t}>{t}</option>)}</select></div>
          <div><label style={lbl}>Canal</label><select value={fvCanal} onChange={e=>setFvCanal(e.target.value)} style={inp}>{VICT_CANALES.map(c=><option key={c}>{c}</option>)}</select></div>
          <div><label style={lbl}>Cantidad</label><input type="number" placeholder="0" value={fvCant} onChange={e=>setFvCant(e.target.value)} style={inp} min="1"/></div>
          <div><label style={lbl}>Precio / paquete (₡)</label><input type="number" placeholder="0" value={fvPrecio} onChange={e=>setFvPrecio(e.target.value)} style={inp} min="0"/></div>
        </div>
        {fvCant&&fvPrecio&&<div style={{background:`${VICT_COLOR}15`,border:`1px solid ${VICT_COLOR}44`,borderRadius:10,padding:"10px 14px",display:"flex",justifyContent:"space-between"}}><span style={{color:C.muted,fontSize:13}}>Total</span><span style={{color:VICT_COLOR,fontWeight:800,fontFamily:"monospace",fontSize:15}}>{fmt(Number(fvCant)*Number(fvPrecio))}</span></div>}
        <div><label style={lbl}>Nota (opcional)</label><input type="text" placeholder="ej: pedido WhatsApp..." value={fvNota} onChange={e=>setFvNota(e.target.value)} style={inp}/></div>
        <div style={{display:"flex",gap:10}}><Btn onClick={()=>setShowV(false)} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardarVenta} color={VICT_COLOR} style={{flex:2}} disabled={!fvCant||!fvPrecio}>Registrar venta</Btn></div>
      </div>
    </Modal>}
    {showG&&<Modal title="Nuevo gasto — Victorius" onClose={()=>setShowG(false)} accent={VICT_COLOR}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div><label style={lbl}>Fecha</label><input type="date" value={fgFecha} onChange={e=>setFgFecha(e.target.value)} style={inp}/></div>
        <div><label style={lbl}>Categoría</label><select value={fgCat} onChange={e=>{ setFgCat(e.target.value); setFgCustom(""); }} style={inp}>{VICT_GASTOS.map(g=><option key={g}>{g}</option>)}</select>{fgCat.startsWith("Otro")&&<input type="text" placeholder="Escribí el gasto..." value={fgCustom} onChange={e=>setFgCustom(e.target.value)} style={{...inp,marginTop:8,border:`1.5px solid ${VICT_COLOR}`}}/>}</div>
        <div><label style={lbl}>Monto (₡)</label><input type="number" placeholder="0" value={fgMonto} onChange={e=>setFgMonto(e.target.value)} style={inp} min="0"/></div>
        <div><label style={lbl}>Nota (opcional)</label><input type="text" value={fgNota} onChange={e=>setFgNota(e.target.value)} style={inp}/></div>
        <div style={{display:"flex",gap:10}}><Btn onClick={()=>setShowG(false)} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardarGasto} color={VICT_COLOR} style={{flex:2}} disabled={!fgMonto}>Registrar gasto</Btn></div>
      </div>
    </Modal>}
    {confirm&&<Confirm msg="¿Eliminar este registro?" onSi={()=>{ onEliminar(confirm); setConfirm(null); }} onNo={()=>setConfirm(null)}/>}
  </div>;
}

// ── MÓDULO JEAN ───────────────────────────────────────────────────────────────
function ModuloJean({ registros, todosRegistros=[], onGuardar, onEliminar, config={}, onConfig }){
  const [vista,    setVista]   = useState("resumen");
  const [showForm, setShowForm]= useState(false);
  const [editando, setEditando]= useState(null);
  const [showCat,  setShowCat] = useState(false);
  const [nuevaCat, setNuevaCat]= useState("");
  // Vida
  const [showDia,  setShowDia] = useState(false);
  const [showHog,  setShowHog] = useState(false);
  const [fdFecha,  setFdFecha] = useState(hoy());
  const [fdFechaF, setFdFechaF]= useState(hoy());
  const [fdTipo,   setFdTipo]  = useState(TIPOS_LIBRE[0]);
  const [fdNota,   setFdNota]  = useState("");
  const [fhFecha,  setFhFecha] = useState(hoy());
  const [fhLabor,  setFhLabor] = useState(LABORES_HOGAR[0]);
  const [fhH,      setFhH]     = useState("");
  const [fhM,      setFhM]     = useState("");
  const [fhNota,   setFhNota]  = useState("");

  const jeanCats = config?.jeanCats||JEAN_CATS_DEFAULT;
  const pct      = Number(config?.pctAhorro||20);
  const mes      = new Date().toISOString().slice(0,7);
  const anio     = new Date().getFullYear().toString();
  const sem      = semISO(hoy());

  // Finanzas Jean (sin vida)
  const rMes  = registros.filter(r=>r.fecha.startsWith(mes)&&!r.tipoVida);
  const rAnio = registros.filter(r=>r.fecha.startsWith(anio)&&!r.tipoVida);
  const ent   = rMes.filter(r=>r.tipo==="ingreso");
  const fijos = rMes.filter(r=>r.tipo==="gasto"&&r.esFijo);
  const vars  = rMes.filter(r=>r.tipo==="gasto"&&!r.esFijo);

  // Utilidades automáticas de negocios
  const utilNegocios = useMemo(()=>["catarata","cafe","perros","victorius"].map(mod=>{
    const regs=todosRegistros.filter(r=>r.modulo===mod&&r.fecha.startsWith(mes)&&!r.soloHoras);
    const ing=regs.filter(r=>r.tipo==="ingreso").reduce((s,r)=>s+r.monto,0);
    const gas=regs.filter(r=>r.tipo==="gasto").reduce((s,r)=>s+r.monto,0);
    return {mod,util:ing-gas,color:MODULOS.find(m=>m.id===mod)?.color||C.text};
  }),[todosRegistros,mes]);

  const tUtilNeg = utilNegocios.reduce((s,m)=>s+m.util,0);
  const tEntMan  = ent.reduce((s,r)=>s+r.monto,0);
  const tEnt     = tEntMan+Math.max(0,tUtilNeg);
  const tFij     = fijos.reduce((s,r)=>s+r.monto,0);
  const tVar     = vars.reduce((s,r)=>s+r.monto,0);
  const tGas     = tFij+tVar;
  const disp     = tEnt-tGas;
  const metaAh   = tEnt*(pct/100);
  const superav  = disp-metaAh;
  const tEntA    = rAnio.filter(r=>r.tipo==="ingreso").reduce((s,r)=>s+r.monto,0);
  const tGasA    = rAnio.filter(r=>r.tipo==="gasto").reduce((s,r)=>s+r.monto,0);

  // Vida
  const diasLibres = registros.filter(r=>r.tipoVida==="libre");
  const regHogar   = registros.filter(r=>r.tipoVida==="hogar");
  const diasMes    = diasLibres.filter(r=>r.fecha.startsWith(mes));
  const contarDias = arr=>arr.reduce((s,r)=>{ if(r.subtipo==="Medio día libre") return s+0.5; if(r.subtipo==="Vacaciones"&&r.fechaFin){ const d=Math.round((new Date(r.fechaFin+"T12:00:00")-new Date(r.fecha+"T12:00:00"))/86400000)+1; return s+d; } return s+1; },0);
  const diasMesCont= contarDias(diasMes);
  const diasAnioCont=contarDias(diasLibres.filter(r=>r.fecha.startsWith(anio)));
  const hHogMes  = regHogar.filter(r=>r.fecha.startsWith(mes)).reduce((s,r)=>s+r.horas,0);
  const hHogSem  = regHogar.filter(r=>semISO(r.fecha)===sem).reduce((s,r)=>s+r.horas,0);
  const hNegMes  = todosRegistros.filter(r=>r.horas>0&&r.modulo!=="jean"&&r.fecha.startsWith(mes)&&!r.tipoVida).reduce((s,r)=>s+r.horas,0);

  const porCat = useMemo(()=>{
    const map={}; rMes.filter(r=>r.tipo==="gasto").forEach(r=>{ if(!map[r.categoria]) map[r.categoria]=0; map[r.categoria]+=r.monto; });
    return Object.entries(map).sort((a,b)=>b[1]-a[1]);
  },[registros,mes]);

  const g = (r)=>{ onGuardar(r); setShowForm(false); setEditando(null); };
  const addCat = ()=>{ if(!nuevaCat.trim()) return; onConfig({...config,jeanCats:[...jeanCats,nuevaCat.trim()]}); setNuevaCat(""); setShowCat(false); };

  const guardarDia = ()=>{
    onGuardar({id:uid(),modulo:"jean",tipoVida:"libre",subtipo:fdTipo,fecha:fdFecha,fechaFin:fdTipo==="Vacaciones"?fdFechaF:null,nota:fdNota,horas:fdTipo==="Medio día libre"?4:8,monto:0,tipo:"horas"});
    setShowDia(false); setFdFecha(hoy()); setFdNota("");
  };
  const guardarHog = ()=>{
    const h=hDec(fhH,fhM); if(!h) return;
    onGuardar({id:uid(),modulo:"jean",tipoVida:"hogar",subtipo:fhLabor,fecha:fhFecha,horas:h,nota:fhNota,monto:0,tipo:"horas"});
    setShowHog(false); setFhFecha(hoy()); setFhH(""); setFhM(""); setFhNota("");
  };

  const todosVida=[...registros.filter(r=>r.tipoVida)].sort((a,b)=>b.fecha.localeCompare(a.fecha));

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <h2 style={{margin:0,color:C.success,fontSize:21,fontWeight:800,display:"flex",alignItems:"center",gap:8}}><IconJean size={22} color={C.success}/> Jean</h2>
      <Btn onClick={()=>{ setEditando(null); setShowForm(true); }} color={C.success} small>+ Registrar</Btn>
    </div>
    <div style={{display:"flex",gap:4,marginBottom:16,background:C.card2,borderRadius:10,padding:4}}>
      {[["resumen","Resumen"],["registros","Registros"],["categorias","Categ."],["vida","🌿 Vida"]].map(([k,l])=>(
        <button key={k} onClick={()=>setVista(k)} style={{flex:1,padding:"6px 2px",borderRadius:7,border:"none",cursor:"pointer",fontSize:10,fontWeight:700,background:vista===k?C.azul:"transparent",color:vista===k?"#fff":C.muted}}>{l}</button>
      ))}
    </div>

    {vista==="resumen"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Card glow>
        <div style={{color:C.muted,fontSize:10,marginBottom:14,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Este mes — {mes}</div>
        {utilNegocios.map(({mod,util,color})=>{ const m=MODULOS.find(x=>x.id===mod); if(!m||util===0) return null; return <div key={mod} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:m.color,fontSize:12,display:"flex",alignItems:"center",gap:5}}>{React.createElement(ICONOS[mod],{size:13,color:m.color})} {m.label}</span><span style={{color:util>=0?C.success:C.rojoL,fontWeight:700,fontFamily:"monospace",fontSize:12}}>{util>=0?"+":""}{fmt(util)}</span></div>; })}
        {tEntMan>0&&<div style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.muted,fontSize:12}}>Entradas manuales</span><span style={{color:C.success,fontWeight:700,fontFamily:"monospace",fontSize:12}}>+{fmt(tEntMan)}</span></div>}
        {/* Salarios de negocios este mes */}
        {rMes.filter(r=>r.categoria?.startsWith("Salario")&&r.tipo==="ingreso").map(r=><div key={r.id} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.cafeL,fontSize:12}}>{r.categoria}</span><span style={{color:C.success,fontWeight:700,fontFamily:"monospace",fontSize:12}}>+{fmt(r.monto)}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.text,fontWeight:700,fontSize:13}}>Total entradas</span><span style={{color:C.success,fontWeight:800,fontFamily:"monospace",fontSize:15}}>+{fmt(tEnt)}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.muted,fontSize:13}}>Gastos fijos</span><span style={{color:C.rojoL,fontWeight:700,fontFamily:"monospace"}}>-{fmt(tFij)}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.muted,fontSize:13}}>Gastos variables</span><span style={{color:C.rojoL,fontWeight:700,fontFamily:"monospace"}}>-{fmt(tVar)}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0"}}><span style={{color:C.success,fontWeight:700,fontSize:14}}>Disponible</span><span style={{color:disp>=0?C.success:C.rojoL,fontWeight:800,fontFamily:"monospace",fontSize:18}}>{fmt(disp)}</span></div>
      </Card>
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Meta de ahorro</div>
          <div style={{display:"flex",alignItems:"center",gap:6}}><input type="number" value={pct} onChange={e=>onConfig({...config,pctAhorro:e.target.value})} style={{...inp,width:55,padding:"5px 8px",fontSize:13,textAlign:"center"}} min="0" max="100"/><span style={{color:C.muted,fontSize:12}}>%</span></div>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{color:C.text,fontSize:13}}>Meta: {fmt(metaAh)}</span><span style={{color:superav>=0?C.success:C.rojoL,fontWeight:700,fontSize:12}}>{superav>=0?`+${fmt(superav)} sobre meta`:`${fmt(Math.abs(superav))} bajo meta`}</span></div>
        <div style={{background:C.border,borderRadius:8,height:8,overflow:"hidden"}}><div style={{background:disp>=metaAh?`linear-gradient(90deg,${C.azul},${C.success})`:C.warning,height:8,width:`${Math.min(100,tEnt>0?(disp/metaAh)*100:0)}%`,borderRadius:8}}/></div>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Pill label={`Entradas ${anio}`} valor={fmt(tEntA)} color={C.success}/>
        <Pill label={`Gastos ${anio}`} valor={fmt(tGasA)} color={C.rojoL}/>
      </div>
      {porCat.length>0&&<Card>
        <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Gastos por categoría</div>
        {porCat.map(([cat,monto])=>{ const pctBar=tGas>0?(monto/tGas*100):0; return <div key={cat} style={{marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{color:C.text,fontSize:12}}>{cat}</span><span style={{color:C.rojoL,fontWeight:700,fontFamily:"monospace",fontSize:12}}>{fmt(monto)}</span></div><div style={{background:C.border,borderRadius:4,height:4,overflow:"hidden"}}><div style={{background:C.rojoL,height:4,borderRadius:4,width:`${pctBar}%`,opacity:0.7}}/></div></div>; })}
      </Card>}
    </div>}

    {vista==="registros"&&<ListaRegs registros={registros} color={C.success} modulo="jean" onEditar={r=>{ setEditando(r); setShowForm(true); }} onEliminar={onEliminar}/>}

    {vista==="categorias"&&<div>
      <Card style={{marginBottom:12}}>
        <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Categorías de gasto variable</div>
        {jeanCats.map((c,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.text,fontSize:14}}>{c}</span><button onClick={()=>onConfig({...config,jeanCats:jeanCats.filter((_,j)=>j!==i)})} style={{background:"none",border:"none",color:C.rojoL,fontSize:18,cursor:"pointer"}}>×</button></div>)}
      </Card>
      {showCat
        ? <div style={{display:"flex",gap:8}}><input autoFocus type="text" placeholder="Nueva categoría..." value={nuevaCat} onChange={e=>setNuevaCat(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addCat()} style={{...inp,flex:1}}/><Btn onClick={addCat} color={C.success} small>+ Agregar</Btn></div>
        : <Btn onClick={()=>setShowCat(true)} outline color={C.success} full>+ Nueva categoría</Btn>
      }
    </div>}

    {vista==="vida"&&<div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <h3 style={{margin:0,color:C.azulGlow,fontSize:17,fontWeight:800}}>🌿 Vida personal</h3>
        <div style={{display:"flex",gap:6}}><Btn onClick={()=>setShowDia(true)} color={C.azulGlow} outline small>+ Día libre</Btn><Btn onClick={()=>setShowHog(true)} color={C.success} outline small>+ Hogar</Btn></div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Card>
          <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>🏖 Días libres</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:diasMes.length?10:0}}>
            {[["Este mes",diasMesCont],["Este año",diasAnioCont]].map(([l,v])=>(
              <div key={l} style={{background:C.card2,borderRadius:10,padding:"12px 8px",textAlign:"center",border:`1px solid ${C.border}`}}><div style={{color:C.muted,fontSize:9,textTransform:"uppercase"}}>{l}</div><div style={{color:C.azulGlow,fontWeight:800,fontSize:22,fontFamily:"monospace",marginTop:4}}>{v}</div><div style={{color:C.muted,fontSize:10,marginTop:2}}>días</div></div>
            ))}
          </div>
          {diasMes.length>0&&diasMes.slice(0,3).map(r=><div key={r.id} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",fontSize:12,borderBottom:`1px solid ${C.border}`}}><span style={{color:C.text}}>{r.subtipo}</span><span style={{color:C.muted}}>{r.fecha}{r.fechaFin&&` → ${r.fechaFin}`}</span></div>)}
        </Card>
        <Card>
          <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>🏠 Labores del hogar</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[["Esta semana",hHogSem],["Este mes",hHogMes]].map(([l,v])=>(
              <div key={l} style={{background:C.card2,borderRadius:10,padding:"12px 8px",textAlign:"center",border:`1px solid ${C.border}`}}><div style={{color:C.muted,fontSize:9,textTransform:"uppercase"}}>{l}</div><div style={{color:C.success,fontWeight:800,fontSize:18,fontFamily:"monospace",marginTop:4}}>{fmtH(v)}</div></div>
            ))}
          </div>
        </Card>
        <Card>
          <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>⚖ Distribución de tiempo — este mes</div>
          {[["Negocios",hNegMes,C.azulL],["Hogar",hHogMes,C.success]].map(([l,h,col])=>{ const tot=hNegMes+hHogMes, pct=tot>0?(h/tot*100):0; return <div key={l} style={{marginBottom:12}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{color:C.text,fontSize:13,fontWeight:600}}>{l}</span><span style={{color:col,fontWeight:800,fontFamily:"monospace",fontSize:13}}>{fmtH(h)} <span style={{color:C.muted,fontWeight:400,fontSize:11}}>({Math.round(pct)}%)</span></span></div><div style={{background:C.border,borderRadius:6,height:8,overflow:"hidden"}}><div style={{background:col,height:8,borderRadius:6,width:`${pct}%`}}/></div></div>; })}
        </Card>
        {todosVida.length>0&&<Card>
          <div style={{color:C.muted,fontSize:10,marginBottom:12,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Historial</div>
          {todosVida.slice(0,10).map(r=><div key={r.id} style={{borderBottom:`1px solid ${C.border}`,padding:"10px 0",display:"flex",gap:10,alignItems:"flex-start"}}>
            <span style={{fontSize:16,flexShrink:0}}>{r.tipoVida==="libre"?"🏖":"🏠"}</span>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:C.text}}>{r.subtipo}</div><div style={{fontSize:11,color:C.muted,marginTop:2}}>{r.fecha}{r.fechaFin&&` → ${r.fechaFin}`}{r.horas>0&&` · ${fmtH(r.horas)}`}{r.nota&&` · ${r.nota}`}</div></div>
            <button onClick={()=>onEliminar(r.id)} style={{background:"none",border:"none",color:C.rojoL,fontSize:13,cursor:"pointer"}}>🗑</button>
          </div>)}
        </Card>}
      </div>
    </div>}

    {showForm&&<Modal title={editando?"Editar":"Nuevo — Jean"} onClose={()=>{ setShowForm(false); setEditando(null); }} accent={C.success}><FormReg modulo="jean" color={C.success} onGuardar={g} onCerrar={()=>{ setShowForm(false); setEditando(null); }} editando={editando} jeanCats={jeanCats}/></Modal>}
    {showDia&&<Modal title="Registrar día libre" onClose={()=>setShowDia(false)} accent={C.azulGlow}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div><label style={lbl}>Tipo</label><select value={fdTipo} onChange={e=>setFdTipo(e.target.value)} style={inp}>{TIPOS_LIBRE.map(t=><option key={t}>{t}</option>)}</select></div>
        <div><label style={lbl}>{fdTipo==="Vacaciones"?"Fecha inicio":"Fecha"}</label><input type="date" value={fdFecha} onChange={e=>setFdFecha(e.target.value)} style={inp}/></div>
        {fdTipo==="Vacaciones"&&<div><label style={lbl}>Fecha fin</label><input type="date" value={fdFechaF} onChange={e=>setFdFechaF(e.target.value)} style={inp}/></div>}
        <div><label style={lbl}>Nota (opcional)</label><input type="text" placeholder="ej: fui a la playa..." value={fdNota} onChange={e=>setFdNota(e.target.value)} style={inp}/></div>
        <div style={{display:"flex",gap:10}}><Btn onClick={()=>setShowDia(false)} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardarDia} color={C.azulGlow} style={{flex:2}}>Guardar</Btn></div>
      </div>
    </Modal>}
    {showHog&&<Modal title="Labor del hogar" onClose={()=>setShowHog(false)} accent={C.success}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        <div><label style={lbl}>Fecha</label><input type="date" value={fhFecha} onChange={e=>setFhFecha(e.target.value)} style={inp}/></div>
        <div><label style={lbl}>Labor</label><select value={fhLabor} onChange={e=>setFhLabor(e.target.value)} style={inp}>{LABORES_HOGAR.map(l=><option key={l}>{l}</option>)}</select></div>
        <div><label style={lbl}>Tiempo</label><div style={{display:"flex",gap:8}}><div style={{flex:1}}><input type="number" placeholder="0" value={fhH} onChange={e=>setFhH(e.target.value)} style={{...inp,textAlign:"center"}} min="0"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>horas</div></div><div style={{flex:1}}><input type="number" placeholder="0" value={fhM} onChange={e=>setFhM(Math.min(59,Number(e.target.value)))} style={{...inp,textAlign:"center"}} min="0" max="59"/><div style={{fontSize:10,color:C.muted,marginTop:3,textAlign:"center"}}>minutos</div></div></div></div>
        <div><label style={lbl}>Nota (opcional)</label><input type="text" value={fhNota} onChange={e=>setFhNota(e.target.value)} style={inp}/></div>
        <div style={{display:"flex",gap:10}}><Btn onClick={()=>setShowHog(false)} outline color={C.muted} style={{flex:1}}>Cancelar</Btn><Btn onClick={guardarHog} color={C.success} style={{flex:2}} disabled={!fhH&&!fhM}>Guardar</Btn></div>
      </div>
    </Modal>}
  </div>;
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ registros, horasData, prestamos=[] }){
  const mes=new Date().toISOString().slice(0,7);
  const porMod=useMemo(()=>MODULOS.filter(m=>m.id!=="dashboard").map(mod=>{
    const regs=registros.filter(r=>r.modulo===mod.id&&r.fecha.startsWith(mes));
    return {...mod,...calcM(regs)};
  }),[registros,mes]);
  const negocios=porMod.filter(m=>m.id!=="jean");
  const jean=porMod.find(m=>m.id==="jean");
  const tIng=negocios.reduce((s,m)=>s+m.ing,0), tGas=negocios.reduce((s,m)=>s+m.gas,0);
  const chartH=negocios.filter(m=>m.totalH>0&&m.porHora!==null).map(m=>({name:m.label,valor:Math.round(m.porHora),color:m.color}));
  return <div>
    <div style={{marginBottom:18}}><div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1.5,fontWeight:700}}>Este mes — {mes}</div><h2 style={{color:C.text,margin:"6px 0 0",fontSize:22,fontWeight:900,letterSpacing:-0.8}}>◈ Finca Victorina</h2></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
      <Pill label="Ingresos negocios" valor={fmt(tIng)} color={C.success}/>
      <Pill label="Gastos negocios" valor={fmt(tGas)} color={C.rojoL}/>
      <Pill label="Utilidad neta" valor={fmt(tIng-tGas)} color={(tIng-tGas)>=0?C.success:C.rojoL}/>
      <Pill label="Gastos Jean" valor={fmt(jean?.gas||0)} color={C.azulGlow}/>
    </div>
    <ResumenHoras horasData={horasData}/>
    <Card style={{marginBottom:14}}>
      <div style={{color:C.muted,fontSize:10,marginBottom:14,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Resultado por negocio</div>
      {negocios.map(mod=><div key={mod.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>{React.createElement(ICONOS[mod.id],{size:18,color:mod.color})}<span style={{color:mod.color,fontSize:14,fontWeight:700}}>{mod.label}</span></div>
        <div style={{textAlign:"right"}}><div style={{fontWeight:800,fontFamily:"monospace",color:mod.util>=0?C.success:C.rojoL,fontSize:15}}>{fmt(mod.util)}</div>{mod.totalH>0&&<div style={{fontSize:11,color:C.muted,marginTop:2}}>{mod.porHora!==null?fmt(mod.porHora):"-"}/h · {fmtH(mod.totalH)}</div>}</div>
      </div>)}
    </Card>
    {chartH.length>0&&<Card>
      <div style={{color:C.muted,fontSize:10,marginBottom:14,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>₡ por hora — comparativo</div>
      <ResponsiveContainer width="100%" height={130}>
        <BarChart data={chartH} margin={{left:-12,right:4}}>
          <XAxis dataKey="name" tick={{fontSize:11,fill:C.muted}}/>
          <YAxis tick={{fontSize:10,fill:C.muted}} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
          <Tooltip contentStyle={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10}} labelStyle={{color:C.text}} formatter={v=>[fmt(v),"₡/hora"]}/>
          <Bar dataKey="valor" radius={[7,7,0,0]}>{chartH.map((e,i)=><Cell key={i} fill={e.color}/>)}</Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>}
    {/* ₡ real por hora — total anual todos los negocios */}
    {(()=>{
      const anio=new Date().getFullYear().toString();
      const hTot=horasData.filter(h=>h.fecha.startsWith(anio)).reduce((s,h)=>s+h.horas,0);
      const utilTot=negocios.reduce((s,m)=>{
        const regs=registros.filter(r=>r.modulo===m.id&&r.fecha.startsWith(anio)&&!r.soloHoras&&!r.tipoVida);
        return s+regs.filter(r=>r.tipo==="ingreso").reduce((a,r)=>a+r.monto,0)-regs.filter(r=>r.tipo==="gasto").reduce((a,r)=>a+r.monto,0);
      },0);
      const hReal=hTot>0&&utilTot>0?Math.round(utilTot/hTot):null;
      if(!hTot) return null;
      return <Card style={{marginTop:12}}>
        <div style={{color:C.muted,fontSize:10,marginBottom:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>⏱ Mi ₡ real por hora — {anio}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          <Pill label="Horas totales" valor={fmtH(hTot)} color={C.warning}/>
          <Pill label="₡ real / hora" valor={hReal!==null?fmt(hReal):"—"} color={hReal&&hReal>=2000?C.success:C.rojoL} sub={hReal&&hReal<2000?"Bajo tu tarifa ₡2,000":"Sobre tu tarifa ✓"}/>
        </div>
      </Card>;
    })()}
    {/* Préstamos pendientes */}
    {prestamos.filter(p=>!p.pagado).length>0&&<Card style={{marginTop:12,border:`1.5px solid ${C.warning}44`}}>
      <div style={{color:C.muted,fontSize:10,marginBottom:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>🤝 Préstamos pendientes</div>
      {prestamos.filter(p=>!p.pagado).map(p=>{
        const de=MODULOS.find(m=>m.id===p.de),pa=MODULOS.find(m=>m.id===p.para);
        return <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
          <span style={{fontSize:12}}><span style={{color:de?.color,fontWeight:700}}>{de?.label}</span><span style={{color:C.muted}}> → </span><span style={{color:pa?.color,fontWeight:700}}>{pa?.label}</span></span>
          <span style={{color:C.warning,fontFamily:"monospace",fontSize:12,fontWeight:700}}>{fmt(p.total)}</span>
        </div>;
      })}
    </Card>}
  </div>;
}

// ── FAB ───────────────────────────────────────────────────────────────────────
function FAB({ onSelect }){
  const [open,setOpen]=useState(false);
  const mods=MODULOS.filter(m=>m.id!=="dashboard");
  return <>
    {open&&<div style={{position:"fixed",inset:0,zIndex:89}} onClick={()=>setOpen(false)}/>}
    <div style={{position:"fixed",bottom:110,right:16,zIndex:90,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8}}>
      {open&&mods.map(m=><button key={m.id} onClick={()=>{ onSelect(m.id); setOpen(false); }} style={{display:"flex",alignItems:"center",gap:10,background:C.card,border:`1.5px solid ${m.color}`,borderRadius:12,padding:"10px 16px",cursor:"pointer",color:m.color,fontWeight:700,fontSize:13,boxShadow:"0 4px 20px rgba(0,0,0,0.5)"}}>
        {React.createElement(ICONOS[m.id],{size:16,color:m.color})}<span>{m.label}</span>
      </button>)}
      <button onClick={()=>setOpen(o=>!o)} style={{width:50,height:50,borderRadius:25,background:open?C.rojo:`linear-gradient(135deg,${C.azul},${C.rojoL})`,border:"none",color:"#fff",fontSize:22,cursor:"pointer",boxShadow:`0 4px 24px rgba(30,64,175,0.5)`,display:"flex",alignItems:"center",justifyContent:"center"}}>{open?"×":"+"}</button>
    </div>
  </>;
}

// ── APP PRINCIPAL ─────────────────────────────────────────────────────────────
export default function App(){
  const [tab,      setTab]      = useState("dashboard");
  const [registros,setRegistros]= useState([]);
  const [camadas,  setCamadas]  = useState([]);
  const [cosechas, setCosechas] = useState([]);
  const [cfg,      setCfg]      = useState({});
  const [cargando, setCargando] = useState(true);
  const [toast,    setToast]    = useState(null);
  const [showExp,  setShowExp]  = useState(false);
  const [salarios,  setSalarios]  = useState({});
  const [prestamos, setPrestamos] = useState([]);

  useEffect(()=>{
    Promise.all([
      dbGet(SK.reg),dbGet(SK.cam),dbGet(SK.cos),dbGet(SK.cfg),dbGet(SK.sal),dbGet(SK.pre),
      dbGet("fv3_reg"),dbGet("fv3_cam"),dbGet("fv3_cos"),
      dbGet("fv2_reg"),dbGet("fv2_cam"),
    ]).then(([r,c,co,g,s,p,r3,c3,co3,r2,c2])=>{
      const parse=(v,def)=>{ try{ return v?JSON.parse(v):def; }catch{ return def; } };
      setRegistros(parse(r,null)||parse(r3,null)||parse(r2,null)||[]);
      setCamadas(parse(c,null)||parse(c3,null)||parse(c2,null)||[]);
      setCosechas(parse(co,null)||parse(co3,null)||[]);
      setCfg(parse(g,{}));
      setSalarios(parse(s,{}));
      setPrestamos(parse(p,[]));
      setCargando(false);
    });
  },[]);

  const pReg=useCallback(async(r)=>{ setRegistros(r); await dbSet(SK.reg,JSON.stringify(r)); },[]);
  const pCam=useCallback(async(c)=>{ setCamadas(c); await dbSet(SK.cam,JSON.stringify(c)); },[]);
  const pCos=useCallback(async(c)=>{ setCosechas(c); await dbSet(SK.cos,JSON.stringify(c)); },[]);
  const pCfg=useCallback(async(g)=>{ setCfg(g); await dbSet(SK.cfg,JSON.stringify(g)); },[]);

  const guardar=useCallback((r)=>{
    const esNuevo = !registros.some(x=>x.id===r.id);
    const nuevos = registros.filter(x=>x.id!==r.id).concat(r);
    pReg(nuevos);
    // Actualizar salario acumulado si tiene horas y es nuevo registro
    if(esNuevo && r.horas>0 && !r.soloHoras && !r.tipoVida && ["catarata","cafe","perros","victorius"].includes(r.modulo)){
      setSalarios(prev=>{
        const sal={...prev};
        if(!sal[r.modulo]) sal[r.modulo]={acumulado:0,pagado:0};
        sal[r.modulo]={...sal[r.modulo], acumulado:(sal[r.modulo].acumulado||0)+(r.horas*TARIFA_HORA)};
        dbSet(SK.sal,JSON.stringify(sal));
        return sal;
      });
    }
    setToast({msg:"Guardado ✓"});
  },[registros,pReg]);
  const eliminar =useCallback((id)=>{ pReg(registros.filter(r=>r.id!==id)); setToast({msg:"Eliminado",type:"warning"}); },[registros,pReg]);
  const nCamada  =useCallback((c)=>{ pCam([...camadas,c]); setToast({msg:"Camada creada ✓"}); },[camadas,pCam]);
  const cCamada  =useCallback((id)=>{ pCam(camadas.map(c=>c.id===id?{...c,cerrada:true}:c)); },[camadas,pCam]);
  const nCosecha =useCallback((c)=>{ pCos([...cosechas,c]); setToast({msg:"Cosecha creada ✓"}); },[cosechas,pCos]);
  const cCosecha =useCallback((id)=>{ pCos(cosechas.map(c=>c.id===id?{...c,cerrada:true}:c)); },[cosechas,pCos]);
  const hCfg     =useCallback((mod,val)=>{ const g={...cfg,[mod]:val}; pCfg(g); },[cfg,pCfg]);

  const pagarSalario=useCallback((modulo, monto, label)=>{
    const regJean = { id:uid(), modulo:"jean", tipo:"ingreso", esEntrada:true, fecha:hoy(), categoria:`Salario ${label}`, monto, horas:0, nota:`Pago acumulado — ${label}` };
    pReg(registros.concat(regJean));
    setSalarios(prev=>{
      const sal={...prev};
      if(!sal[modulo]) sal[modulo]={acumulado:0,pagado:0};
      sal[modulo]={...sal[modulo], pagado:(sal[modulo].pagado||0)+monto};
      dbSet(SK.sal,JSON.stringify(sal));
      return sal;
    });
    setToast({msg:`Salario ${label}: ${fmt(monto)} → Jean ✓`});
  },[registros,pReg]);



  const agregarPrestamo = useCallback((p)=>{
    const nuevos = [...prestamos, p];
    setPrestamos(nuevos);
    dbSet(SK.pre, JSON.stringify(nuevos));
    setToast({msg:`Préstamo registrado: ${fmt(p.monto)} de ${p.de} → ${p.para}`});
  },[prestamos]);

  const pagarPrestamo = useCallback((id)=>{
    const nuevos = prestamos.map(p=>p.id===id?{...p,pagado:true,fechaPago:hoy()}:p);
    setPrestamos(nuevos);
    dbSet(SK.pre, JSON.stringify(nuevos));
    setToast({msg:"Préstamo marcado como pagado ✓"});
  },[prestamos]);

  const eliminarPrestamo = useCallback((id)=>{
    const nuevos = prestamos.filter(p=>p.id!==id);
    setPrestamos(nuevos);
    dbSet(SK.pre, JSON.stringify(nuevos));
  },[prestamos]);

  const exportar=useCallback(()=>{ const d={registros,camadas,cosechas,cfg,exportado:new Date().toISOString(),version:"fv4"}; const b=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=`finca-victorina-${hoy()}.json`; a.click(); setToast({msg:"Backup exportado ✓"}); },[registros,camadas,cosechas,cfg]);
  const importar=useCallback((e)=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=(ev)=>{ try{ const d=JSON.parse(ev.target.result); if(d.registros) pReg(d.registros); if(d.camadas) pCam(d.camadas); if(d.cosechas) pCos(d.cosechas); if(d.cfg) pCfg(d.cfg); setShowExp(false); setToast({msg:`Importado: ${d.registros?.length||0} registros ✓`}); }catch{ setToast({msg:"Error al importar",type:"error"}); } }; r.readAsText(f); },[pReg,pCam,pCos,pCfg]);

  const horasData=useMemo(()=>registros.filter(r=>r.horas>0&&!r.tipoVida).map(r=>({id:r.id,modulo:r.modulo,fecha:r.fecha,horas:r.horas})),[registros]);
  const rMod=useCallback((m)=>registros.filter(r=>r.modulo===m),[registros]);

  if(cargando) return <div style={{background:C.bg,height:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,fontFamily:"sans-serif"}}><div style={{width:44,height:44,border:`3px solid ${C.border}`,borderTop:`3px solid ${C.azulL}`,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/><div style={{color:C.muted,fontSize:14,letterSpacing:1}}>Cargando...</div><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div>;

  const modActivo=MODULOS.find(m=>m.id===tab);

  return <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'Inter','Segoe UI',system-ui,sans-serif",color:C.text,paddingBottom:130}}>
    {/* Header */}
    <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"14px 20px 12px",position:"sticky",top:0,zIndex:50}}>
      <div style={{maxWidth:480,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div><div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:2,fontWeight:700}}>Finca Victorina</div>
          <div style={{display:"flex",alignItems:"center",gap:8,marginTop:3}}>
            {modActivo&&React.createElement(ICONOS[modActivo.id],{size:18,color:modActivo.color||C.text})}
            <span style={{fontSize:17,fontWeight:900,color:modActivo?.color||C.text,letterSpacing:-0.5}}>{modActivo?.label}</span>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{fontSize:11,color:C.muted}}>{new Date().toLocaleDateString("es-CR",{day:"numeric",month:"short"})}</div>
          <button onClick={()=>setShowExp(true)} style={{background:C.card2,border:`1.5px solid ${C.border}`,borderRadius:9,color:C.muted,fontSize:13,padding:"6px 12px",cursor:"pointer",fontWeight:700}}>⚙</button>
        </div>
      </div>
    </div>

    {/* Contenido */}
    <div style={{maxWidth:480,margin:"0 auto",padding:"20px 16px"}}>
      {tab==="dashboard" &&<Dashboard registros={registros} horasData={horasData} prestamos={prestamos}/>}
      {tab==="catarata"  &&<ModuloNegocio modulo="catarata" color={C.azulGlow} label="Catarata" registros={rMod("catarata")} onGuardar={guardar} onEliminar={eliminar} config={cfg.catarata} onConfig={v=>hCfg("catarata",v)} salarios={salarios} onPagarSalario={pagarSalario} todosRegistros={registros}
        extraResumen={({registros,config,onConfig})=>{
          const meta=Number(config?.metaTuristas||100), totalT=registros.filter(r=>r.turistas).reduce((s,r)=>s+r.turistas,0), alc=totalT>=meta;
          return <Card glow>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div><div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Meta turistas {alc&&"🏆"}</div><div style={{color:alc?C.success:C.azulGlow,fontWeight:800,fontSize:18,fontFamily:"monospace",marginTop:2}}>{totalT}<span style={{color:C.muted,fontSize:14}}>/{meta}</span></div></div>
              <button onClick={()=>{ const nm=prompt("Nueva meta:",meta); if(nm&&Number(nm)>0) onConfig({...config,metaTuristas:Number(nm)}); }} style={{background:C.card2,border:`1.5px solid ${C.border}`,borderRadius:8,color:C.muted,fontSize:12,padding:"6px 12px",cursor:"pointer",fontWeight:600}}>Cambiar</button>
            </div>
            <div style={{background:C.border,borderRadius:8,height:10,overflow:"hidden"}}><div style={{background:alc?`linear-gradient(90deg,${C.azul},${C.success})`:`linear-gradient(90deg,${C.azul},${C.azulGlow})`,height:10,width:`${Math.min(100,(totalT/meta)*100)}%`,borderRadius:8}}/></div>
            {totalT>meta&&<div style={{color:C.success,fontSize:12,marginTop:8,fontWeight:700}}>+{totalT-meta} sobre la meta 🎯</div>}
          </Card>;
        }}/>}
      {tab==="cafe"      &&<ModuloNegocio modulo="cafe" color={C.cafeL} label="Café" registros={rMod("cafe")} cosechas={cosechas} onGuardar={guardar} onEliminar={eliminar} onNuevaCosecha={nCosecha} onCerrarCosecha={cCosecha} config={cfg.cafe} onConfig={v=>hCfg("cafe",v)} salarios={salarios} onPagarSalario={pagarSalario} todosRegistros={registros}
        extraResumen={({registros})=>{ const anio=new Date().getFullYear().toString(); const cosA=cosechas.find(c=>!c.cerrada); const regsC=cosA?registros.filter(r=>r.cosechaId===cosA.id):registros.filter(r=>r.fecha.startsWith(anio)); const kg=regsC.filter(r=>r.kg).reduce((s,r)=>s+r.kg,0); const precioK=kg>0?regsC.filter(r=>r.kg).reduce((s,r)=>s+r.monto,0)/kg:0; if(!kg) return null; return <Card><div style={{color:C.muted,fontSize:10,marginBottom:6,textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>{cosA?`Cosecha: ${cosA.nombre}`:"Cosecha activa"}</div><div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:C.text,fontSize:13}}>{kg}kg vendidos</span><span style={{color:C.cafeL,fontWeight:800,fontFamily:"monospace"}}>{fmt(precioK)}/kg prom.</span></div></Card>; }}/>}
      {tab==="perros"    &&<ModuloNegocio modulo="perros" color={C.perro} label="Perros" registros={rMod("perros")} camadas={camadas} onGuardar={guardar} onEliminar={eliminar} onNuevaCamada={nCamada} onCerrarCamada={cCamada} config={cfg.perros} onConfig={v=>hCfg("perros",v)} salarios={salarios} onPagarSalario={pagarSalario} todosRegistros={registros}/>}
      {tab==="jean"      &&<ModuloJean registros={rMod("jean")} todosRegistros={registros} onGuardar={guardar} onEliminar={eliminar} config={cfg.jean} onConfig={v=>hCfg("jean",v)}/>}
      {tab==="prestamos" &&<div style={{paddingBottom:20}}><PrestamosWidget prestamos={prestamos} onAgregar={agregarPrestamo} onPagar={pagarPrestamo} onEliminar={eliminarPrestamo}/></div>}
      {tab==="victorius" &&<ModuloVictorius registros={rMod("victorius")} onGuardar={guardar} onEliminar={eliminar} salarios={salarios} onPagarSalario={pagarSalario} todosRegistros={registros}/>}
    </div>

    {/* Nav bottom - 3 filas para 7 módulos */}
    <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.surface,borderTop:`1px solid ${C.border}`,zIndex:50}}>
      {[MODULOS.slice(0,3),MODULOS.slice(3,6),MODULOS.slice(6)].map((fila,fi)=>(
        <div key={fi} style={{display:"flex",borderBottom:fi<2?`1px solid ${C.border}`:"none"}}>
          {fila.map(m=>{ const Ic=ICONOS[m.id]; return <button key={m.id} onClick={()=>setTab(m.id)} style={{flex:1,padding:fi===2?"6px 2px 10px":"6px 2px 5px",border:"none",background:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:1,minWidth:0}}>
            <Ic size={17} color={tab===m.id?m.color:C.muted}/><span style={{fontSize:7,fontWeight:700,textTransform:"uppercase",color:tab===m.id?m.color:C.muted,marginTop:1}}>{m.label}</span>{tab===m.id&&<div style={{width:12,height:2,borderRadius:2,background:m.color,marginTop:1}}/>}
          </button>; })}
        </div>
      ))}
    </div>

    <FAB onSelect={setTab}/>

    {showExp&&<Modal title="⚙ Datos" onClose={()=>setShowExp(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div style={{background:C.card2,borderRadius:12,padding:16,border:`1.5px solid ${C.azul}`}}>
          <div style={{color:C.azulGlow,fontWeight:700,fontSize:13,marginBottom:6}}>Exportar backup</div>
          <div style={{color:C.muted,fontSize:12,marginBottom:12}}>Descargá un archivo JSON con todos tus datos.</div>
          <Btn onClick={exportar} color={C.azulL} full>⬇ Descargar backup JSON</Btn>
        </div>
        <div style={{background:C.card2,borderRadius:12,padding:16,border:`1.5px solid ${C.rojo}`}}>
          <div style={{color:C.rojoGlow,fontWeight:700,fontSize:13,marginBottom:6}}>Importar datos</div>
          <div style={{color:C.muted,fontSize:12,marginBottom:12}}>Cargá un archivo JSON exportado anteriormente.</div>
          <label style={{display:"block",width:"100%",padding:13,background:C.rojo,color:"#fff",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer",textAlign:"center",boxSizing:"border-box"}}>⬆ Seleccionar archivo JSON<input type="file" accept=".json" onChange={importar} style={{display:"none"}}/></label>
        </div>
        <div style={{color:C.muted,fontSize:11,textAlign:"center"}}>{registros.length} registros · {camadas.length} camadas · {cosechas.length} cosechas</div>
      </div>
    </Modal>}

    {toast&&<Toast msg={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
  </div>;
}
