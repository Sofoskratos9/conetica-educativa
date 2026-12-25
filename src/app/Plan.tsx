"use client";
import {useEffect,useState} from "react";
import {NEFTALI_CAL_COM_URL,NEFTALI_SESSION} from "@/lib/neftali";
const routes=[
 {name:"Elegir carrera",link:"/dashboard/vocational",cta:"Explorar intereses",steps:["Anota dos carreras y una actividad que disfrutes de cada una. Revisa tu perfil de intereses sin tomarlo como veredicto.","Contrasta las materias del primer año en los planes oficiales. Marca dos que te interesan y una que te preocupa.","Pregunta a un estudiante cómo es un día normal. Anota qué evidencia cambió tu preferencia y qué necesitas comprobar."]},
 {name:"Preparar EXANI-II",link:"https://exani.praxos.com.mx/?tab=tools",cta:"Practicar en EXANI-II",steps:["Resuelve cinco ejercicios sin consultar la solución. Registra aciertos y tiempo.","Clasifica cada error: lectura, concepto o procedimiento. Explica con tus palabras cómo corregir el más frecuente.","Practica otros cinco ejercicios del mismo tema. Compara aciertos y tiempo. Elige el tema que repetirás la semana próxima."]},
 {name:"Recuperar una materia",link:"/dashboard/study-plan",cta:"Abrir agenda",steps:["Elige un tema pendiente. Cierra tus apuntes y escribe tres ideas que recuerdes.","Compara con tus apuntes. Convierte las lagunas en tres preguntas y responde con un ejemplo.","Explica el tema sin leer. Marca qué pregunta sigue sin respuesta para llevarla al docente."]}
];
const key="praxos-plan-v1";
export default function Plan(){
 const [i,pick]=useState(0),[min,time]=useState(25),[done,mark]=useState([0,0,0]),[ready,load]=useState(false),[note,say]=useState("");
 useEffect(()=>{try{const a=JSON.parse(localStorage.getItem(key)||"null");
 if(a&&[0,1,2].includes(a.i)&&[15,25,45].includes(a.min)&&Array.isArray(a.done)&&a.done.length===3&&a.done.every((x:number)=>Number.isInteger(x)&&x>=0&&x<=7)){pick(a.i);time(a.min);mark(a.done)}}catch{}load(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify({i,min,done}))}catch{say("El avance solo se conserva en esta sesión.")}},[ready,i,min,done]);
 const r=routes[i],count=r.steps.filter((_,j)=>done[i]&(1<<j)).length;
 function download(){
 const text=["PRAXOS / CONÉTICA",r.name,"Tres sesiones de "+min+" min",...r.steps.map((s,j)=>(done[i]&(1<<j)?"[x] ":"[ ] ")+(j+1)+". "+s),"Evidencia: ____________________","Próximo paso: ____________________",r.link.startsWith("/")?"https://conetica.praxos.com.mx"+r.link:r.link].join("\n\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));a.download="Mi-semana-Praxos.txt";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
 return <section id="ruta" className="scroll-mt-20 bg-[#101b2b] border-y border-[#293548]">
 <div className="max-w-7xl mx-auto px-6 py-14 grid lg:grid-cols-2 gap-10">
 <div className="space-y-5"><p className="text-sky-300 text-xs tracking-widest">CONÉTICA / SEMANA DE TRABAJO</p>
 <h2 className="text-4xl text-white font-bold">Tres sesiones, un objetivo.</h2>
 <p className="text-slate-300">Gratis y sin registro. El plan se guarda en este navegador. Los módulos de tu cuenta pueden requerir acceso.</p>
 <div className="flex flex-wrap gap-2">{routes.map((v,k)=><button key={k} aria-pressed={i===k} className={i===k?"rounded-lg bg-sky-300 text-slate-950 p-3":"rounded-lg border border-slate-500 text-white p-3"} onClick={()=>pick(k)}>{v.name}</button>)}</div>
 <label className="block text-white">Tiempo por sesión <select className="bg-slate-900 text-white p-2 rounded-lg" value={min} onChange={e=>time(+e.target.value)}>{[15,25,45].map(m=><option key={m} value={m}>{m} minutos</option>)}</select></label>
 {i===1&&<p className="text-sky-200">¿Tu plan ya incluye simuladores? <a className="underline" href="/dashboard/exani">Usa tu acceso de Conética</a> y conserva tu historial sin volver a comprar. La muestra abierta tiene cuatro ejercicios; para el quinto, repite el que te costó más.</p>}
 <p role="status" className="text-sky-200">{note}</p>
 <p className="text-slate-300">¿Te cuesta decidir entre dos opciones? Lleva tu evidencia a una consulta filosófica de {NEFTALI_SESSION.duration}. <a className="text-sky-300 underline" href={NEFTALI_CAL_COM_URL}>Consultar disponibilidad · {NEFTALI_SESSION.priceLabel}</a></p></div>
 <div className="rounded-xl border border-slate-600 p-6 bg-[#090a0f] space-y-5">
 <h3 className="text-white text-xl">{r.name} · {min*3} min</h3>
 <p aria-live="polite" className="text-sky-300">{count} de 3 sesiones completadas</p>
 {r.steps.map((s,j)=><label key={j} className="flex items-start gap-3 text-slate-200 cursor-pointer"><input className="mt-1 w-5 h-5 shrink-0" type="checkbox" checked={!!(done[i]&(1<<j))} onChange={()=>mark(done.map((n,k)=>k===i?n^(1<<j):n))}/><span>{j+1}. {s}</span></label>)}
 <div className="flex flex-wrap gap-4 items-center"><a className="rounded-lg bg-sky-300 text-slate-950 p-3 font-bold" href={r.link}>{r.cta}</a><button className="text-sky-300 underline" onClick={download}>Descargar plan</button><button className="text-slate-300 underline" onClick={()=>mark(done.map((n,k)=>k===i?0:n))}>Reiniciar avance</button></div>
 </div></div></section>
}
