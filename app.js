
window.claude=window.claude||{use:async()=>null};
const R=window.PAUSAS.d,F=window.PAUSAS.f,B=window.PAUSAS.b,H=window.PAUSAS.h;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const short=(t,n)=>{t=t.replace(/\s+/g,' ').trim();return t.length<=n?t:t.slice(0,n).replace(/\s\S*$/,'')+'…'};
const uniq=a=>[...new Set(a)];
const ST={act:{n:'Activar',w:'Al comenzar la clase, al volver de recreo o después de mucho rato sentados.'},enf:{n:'Enfocar',w:'En medio de la clase, antes o después de un trabajo que exige pensar.'},cal:{n:'Calmar',w:'Después de Educación Física o recreo, antes de una prueba y al terminar la clase.'}};
const NIV={'Sala cuna':'SC','Nivel medio':'NM','Nivel transición':'NT','1':'1-2','2':'1-2','3':'3-4','4':'3-4'};
const NN={NT:'Prekínder y Kínder','1-2':'1° y 2° básico','3-4':'3° y 4° básico'};
let view='oa',sel={a:'',c:'',i:''},bf={e:'',n:'',s:''};
function curs(a){return uniq(R.filter(o=>o.a===a).map(o=>o.c)).sort((x,y)=>(+x||99)-(+y||99)||(['Sala cuna','Nivel medio','Nivel transición'].indexOf(x)-['Sala cuna','Nivel medio','Nivel transición'].indexOf(y)))}
const cl=c=>/^\d+$/.test(c)?c+'° básico':c==='Nivel transición'?'Prekínder y Kínder':c;
function show(v){view=v;[...$('nv').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));({oa:vOA,bk:vBK,es:vES})[v]()}
$('nv').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)};
function vOA(){
 const as=uniq(R.map(o=>o.a));if(!sel.a)sel.a=as[0];
 const cs=curs(sel.a);if(!cs.includes(sel.c))sel.c=cs[0];
 const os=R.filter(o=>o.a===sel.a&&o.c===sel.c);if(!os.find(o=>o.i===sel.i))sel.i=os[0].i;
 const nF=Object.keys(F).length;
 $('v').innerHTML=`<div class="g"><section class="c pick" aria-label="Elegir objetivo"><h2>Elige el objetivo</h2><label for="as">Asignatura</label><select id="as">${as.map(a=>`<option${a===sel.a?' selected':''}>${esc(a)}</option>`).join('')}</select>
 <label for="cu">Curso o nivel</label><select id="cu">${cs.map(c=>`<option value="${esc(c)}"${c===sel.c?' selected':''}>${esc(cl(c))}</option>`).join('')}</select>
 <label for="oa">Objetivo de aprendizaje</label><select id="oa">${os.map(o=>`<option value="${o.i}"${o.i===sel.i?' selected':''}>${(F[o.i]?'● ':'')}OA ${o.o} · ${esc(short(o.t,60))}</option>`).join('')}</select>
 <p class="n">● ficha propia del OA (${nF} de ${R.length}). Los demás usan la ficha de su eje, con indicaciones de qué contenido poner para ese OA.</p></section><section id="out" aria-live="polite"></section></div>`;
 $('as').onchange=e=>{sel.a=e.target.value;sel.c='';sel.i='';vOA()};$('cu').onchange=e=>{sel.c=e.target.value;sel.i='';vOA()};$('oa').onchange=e=>{sel.i=e.target.value;fich()};
 fich();
}
/* Línea de la clase: barra proporcional a los minutos de cada momento. */
const line=f=>{const T=f.act.t+f.enf.t+f.cal.t;return `<div class="line" role="img" aria-label="Activar ${f.act.t} min, enfocar ${f.enf.t} min, calmar ${f.cal.t} min; total ${T} min"><div class="lh"><b>Una clase, tres pausas</b><span>${T} min de movimiento</span></div><div class="bar">${['act','enf','cal'].map(k=>`<i class="${k}" style="flex:${f[k].t}"><span>${ST[k].n} · ${f[k].t} min</span></i>`).join('')}</div></div>`};
const card=(k,s,i)=>`<article class="st ${k}"><div class="rail"><span class="dot">${i}</span></div><div class="bd"><header><b class="l">${ST[k].n}</b><span class="min">${s.t} min</span></header><h4>${esc(s.n)}</h4><p class="when">${ST[k].w}</p>
 <h5>Cómo se hace</h5><p>${esc(s.d)}</p><h5>Material</h5><p>${esc(s.m)}</p><div class="q"><p><b>Pregunta de cierre</b>${esc(s.q)}</p><p><b>Respuesta esperada</b>${esc(s.r)}</p></div></div></article>`;
const head=o=>`<div class="oa"><p class="kick">${esc(o.a)} · ${esc(cl(o.c))}${o.e?' · '+esc(o.e):''}</p><h2>OA ${o.o}</h2><p class="ot">${esc(o.t)}</p></div>`;
function fich(){
 const o=R.find(x=>x.i===sel.i),f=F[o.i],out=$('out');
 const box=head(o);
 if(f){
  const tot=f.act.t+f.enf.t+f.cal.t;
  out.innerHTML=`<div class="c top">${box}<span class="cov">Ficha propia de este OA</span>${line(f)}</div>
  <div class="seq">${['act','enf','cal'].map((k,i)=>card(k,f[k],i+1)).join('')}</div>
  <div class="c foot"><h3>Qué observar</h3><p>${esc(f.ev)}</p><h3>Términos del OA que se usan</h3><div class="chips">${f.k.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
  <div class="row"><button class="btn s" id="cp">Copiar ficha</button></div></div>`;
  $('cp').onclick=async()=>{const t=['act','enf','cal'].map(k=>{const s=f[k];return `${ST[k].n.toUpperCase()}: ${s.n} (${s.t} min)\nCómo se hace: ${s.d}\nMaterial: ${s.m}\nPregunta de cierre: ${s.q}\nRespuesta esperada: ${s.r}`}).join('\n\n')+`\n\nQué observar: ${f.ev}`;try{await navigator.clipboard.writeText(`${o.a} · ${cl(o.c)} · OA ${o.o}\n${o.t}\n\n${t}`);$('cp').textContent='Copiado'}catch(e){$('cp').textContent='Selecciona y copia'}}
 }else if(H[gk(o)]){grp(o,out,box)}else{
  const lv=NIV[o.c];
  const sug=['act','enf','cal'].map(k=>{const l=B.filter(b=>b.e===k&&b.ni.includes(lv)).slice(0,3);return `<p style="margin:2px 0"><b>${ST[k].n}:</b> ${l.map(b=>esc(b.n)).join(', ')}</p>`}).join('');
  out.innerHTML=`${box}<span class="cov no">Este OA aún no tiene ficha específica</span>
  <p style="margin:0 0 10px">Genera una ficha propia para este OA: tres juegos distintos con lo que dice el docente, preguntas de cierre ya escritas y sus respuestas. Revísala antes de usarla.</p>
  <div class="row"><button class="btn" id="ia">Generar ficha de este OA</button><button class="btn s" id="st" hidden>Detener</button></div><div id="ai" class="ai" hidden></div>
  <h3>Mientras tanto, técnicas del banco para ${esc(NN[lv]||'este nivel')}</h3>${sug}<p class="n">Son ejercicios generales; no están ligados al contenido de este OA. Están en la pestaña Banco de técnicas.</p>`;
  $('ia').onclick=()=>gen(o);$('st').onclick=()=>ctrl&&ctrl.abort();
 }
}
const gk=o=>o.a+'|'+o.c+'|'+o.e;let gv=0;
function grp(o,out,box){
 const L=H[gk(o)];if(gv>=L.length)gv=0;const f=L[gv],ch=(f.cambia||[]).find(x=>x.i===o.i);
 out.innerHTML=`<div class="c top">${box}<span class="cov eje">Ficha del eje «${esc(o.e)}» · sirve para ${f.oas.length} OA</span>
 ${L.length>1?`<div class="seg" id="vr" role="group" aria-label="Fichas del eje">${L.map((_,i)=>`<button data-v="${i}" aria-pressed="${i===gv}">Ficha ${i+1}</button>`).join('')}</div>`:''}
 ${ch?`<div class="adapt"><b>Para este OA, cambie el contenido así</b><p>${esc(ch.e)}</p></div>`:''}${line(f)}</div>
 <div class="seq">${['act','enf','cal'].map((k,i)=>card(k,f[k],i+1)).join('')}</div>
 <div class="c foot"><h3>Qué observar</h3><p>${esc(f.ev)}</p><h3>Términos del eje</h3><div class="chips">${f.k.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
 <p class="n">Esta ficha sirve para todos los OA del eje; ajuste el contenido según el OA que trabaje, como indica el recuadro de arriba.</p></div>`;
 const vr=$('vr');if(vr)vr.onclick=e=>{const b=e.target.closest('button');if(b){gv=+b.dataset.v;grp(o,out,box)}};
}
let ctrl=null;
async function gen(o){
 const sample=await claude.use('sample'),box=$('ai');box.hidden=false;
 if(!sample){box.textContent='La generación de fichas con IA no está incluida en el sitio web.';return}
 ctrl=new AbortController();$('ia').disabled=true;$('st').hidden=false;box.textContent='Preparando…';
 const p=`Eres asesor pedagógico de un colegio chileno. Redacta tres pausas activas de movimiento, listas para que un docente las use mañana, ligadas DIRECTAMENTE a este objetivo de aprendizaje (OA).
Asignatura: ${o.a}. Curso: ${cl(o.c)}. ${o.e?'Eje o núcleo: '+o.e+'. ':''}OA ${o.o}: ${o.t}
Las tres pausas son de tres tipos distintos y deben ser juegos con mecánicas distintas entre sí:
ACTIVAR (2 a 5 min, movimiento moderado a fuerte): el curso muestra con el cuerpo lo que ya sabe de este OA.
ENFOCAR (2 a 4 min, movimiento suave a moderado): el curso practica el contenido con respuesta visible para que el docente vea quién lo domina.
CALMAR (2 a 4 min, movimiento lento): una tarea tranquila con el contenido del OA, por ejemplo mímica en cámara lenta, ordenar tarjetas en silencio, caminata lenta por estaciones, eco suave con golpes o una estatua que resume lo aprendido.
Para cada una escribe, con estos títulos en líneas propias: Nombre del juego / Minutos / Material / Cómo se hace / Pregunta de cierre / Respuesta esperada.
En «Cómo se hace» escribe 3 a 5 oraciones cortas dirigidas al docente, con las palabras exactas que dirá al curso entre «», cómo se ubica el curso (de pie junto al puesto, en filas, en el patio) y cómo termina el juego. Usa términos, datos y ejemplos reales de este OA, correctos para el curso. Si usas tarjetas, escribe 4 a 8 ejemplos de lo que lleva cada una.
Reglas: toda respuesta que pidas al curso debe poder verse u oírse y tener opciones definidas (por ejemplo «pulgar arriba si escuchaste el sonido completo, al medio si a ratos, abajo si no»); nunca pidas mostrar con los dedos, la cara o el cuerpo algo que no se puede ver (cantar en silencio, pensar, imaginar); CALMAR no puede ser solo respirar ni una autoevaluación con pulgares: debe ser una tarea lenta con el contenido y cerrar con una pregunta de contenido con opciones visibles y su respuesta; sin jerga pedagógica (no uses «consigna» ni «señal de inicio»); sin afirmaciones sobre el cerebro o la salud; sin contacto físico obligatorio; sin nombres de estudiantes; la pregunta de cierre debe ser concreta y propia de este OA, con su respuesta correcta. Al final agrega «Qué observar»: una oración con la conducta del estudiante que muestra que entendió. ${/Pueblos/.test(o.a)?'No inventes prácticas culturales ni palabras en lenguas indígenas: indica qué tipo de ejemplo del pueblo que se trabaja debe elegir el docente o el educador tradicional. ':''}${/Parvularia/.test(o.a)?'Usa lenguaje de juego y canciones; las preguntas se responden con gestos o señalando. ':''}${/Inglés/.test(o.a)?'Incluye frases en inglés con su explicación en español. ':''}Español de Chile.`;
 try{const dr=await sample(p,{signal:ctrl.signal,onText:({text})=>{box.textContent=text}});box.textContent='Revisando que cada instrucción se pueda hacer y observar…';const rv='Revisa esta ficha de pausas activas como un docente que la aplicará mañana. Para cada instrucción pregúntate: ¿los estudiantes pueden hacerla y el docente puede ver u oír el resultado? Corrige todo lo que no se pueda hacer o ver (por ejemplo «muestren con los dedos cómo cantaron en silencio»), toda respuesta sin opciones definidas y toda pregunta vaga. Mantén el formato y no agregues comentarios: entrega solo la ficha final corregida.\n\nFICHA:\n'+dr.text;await sample(rv,{signal:ctrl.signal,onText:({text})=>{box.textContent=text}})}
 catch(e){if(e&&e.code==='not_granted')box.textContent='Para usar Claude, acepta el permiso cuando aparezca.';else if(!(e&&e.name==='AbortError'))box.textContent=(box.textContent!=='Preparando…'?box.textContent+'\n\n':'')+'No se pudo completar la respuesta. Intenta de nuevo.'}
 finally{if($('ia'))$('ia').disabled=false;if($('st'))$('st').hidden=true}
}
function vBK(){
 const l=B.filter(b=>(!bf.e||b.e===bf.e)&&(!bf.n||b.ni.includes(bf.n))&&(!bf.s||b.es.includes(bf.s)));
 $('v').innerHTML=`<section class="c"><p style="margin:0 0 12px">Ejercicios generales de movimiento, coordinación y respiración que se pueden usar en cualquier asignatura. No están ligados a un OA: para eso están las fichas por OA. Sus fuentes: los documentos que aportó la UTP (gimnasia cerebral, tesis de la Universidad Politécnica Salesiana), la cartilla de pausa activa del Ministerio de Educación de Perú y adaptaciones propias.</p>
 <div class="fl"><div><label for="fe">Tipo</label><select id="fe"><option value="">Todos</option>${Object.entries(ST).map(([k,v])=>`<option value="${k}"${bf.e===k?' selected':''}>${v.n}</option>`).join('')}</select></div>
 <div><label for="fn">Nivel</label><select id="fn"><option value="">Todos</option>${Object.entries(NN).map(([k,v])=>`<option value="${k}"${bf.n===k?' selected':''}>${v}</option>`).join('')}</select></div>
 <div><label for="fs">Espacio</label><select id="fs"><option value="">Todos</option>${['sentado','de pie','patio'].map(x=>`<option${bf.s===x?' selected':''}>${x}</option>`).join('')}</select></div></div>
 <p class="n">${l.length} técnicas.</p><div class="bank">${l.map(b=>`<article class="bk ${b.e}"><header><b class="l">${ST[b.e].n}</b><span class="min">${b.mn} min · ${b.es.join(', ')}</span></header><h4>${esc(b.n)}</h4><ol>${b.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${b.ad?`<p class="n"><b>Adaptación:</b> ${esc(b.ad)}</p>`:''}<p class="n"><b>Niveles:</b> ${b.ni.map(x=>NN[x]).join(', ')}<br><b>Fuente:</b> ${esc(b.f)}${b.u?'<br>'+esc(b.u):''}</p></article>`).join('')}</div></section>`;
 $('fe').onchange=e=>{bf.e=e.target.value;vBK()};$('fn').onchange=e=>{bf.n=e.target.value;vBK()};$('fs').onchange=e=>{bf.s=e.target.value;vBK()};
}
function vES(){
 $('v').innerHTML=`<section class="c"><h2>Los tres estados de una pausa</h2><p>Una pausa activa sirve al aprendizaje cuando tiene un propósito en la clase. Por eso cada ficha trae tres pausas, una por estado, que se usan en este orden dentro de una misma clase.</p>
 <div class="sc"><table><thead><tr><th>Estado</th><th>Cuándo</th><th>Movimiento</th><th>Qué hace el curso</th><th>Qué obtiene el docente</th></tr></thead><tbody>
 <tr><td><b>Activar</b></td><td>Al comenzar, al volver de recreo o tras mucho rato sentados.</td><td>Moderado a fuerte. 2 a 5 minutos.</td><td>Muestra con el cuerpo lo que ya sabe del OA.</td><td>Un diagnóstico rápido de los conocimientos previos.</td></tr>
 <tr><td><b>Enfocar</b></td><td>En medio de la clase, antes o después de un trabajo que exige pensar.</td><td>Suave a moderado. 2 a 4 minutos.</td><td>Practica el contenido con una respuesta que se ve.</td><td>Ver quién domina el contenido y a quién apoyar, y retroalimentar al instante.</td></tr>
 <tr><td><b>Calmar</b></td><td>Tras Educación Física o recreo, antes de una prueba y al cerrar la clase.</td><td>Bajo. Tareas lentas con el contenido: cámara lenta, ordenar en silencio, eco suave, estatua final. 2 a 4 minutos.</td><td>Baja el ritmo y deja ordenado lo aprendido.</td><td>Una respuesta visible a una pregunta de contenido sobre el OA.</td></tr></tbody></table></div>
 <h3>Qué dice la evidencia</h3><ul><li>Una revisión con metaanálisis de 39 estudios en escuelas primarias (Watson y otros, 2017) encontró mejoras en la atención y la conducta durante la tarea, y en el rendimiento medido con herramientas de seguimiento del progreso. No encontró mejora en pruebas estandarizadas nacionales. La calidad de la mayoría de los estudios fue moderada o débil.</li><li>Los autores distinguen descansos activos, descansos activos con contenido del currículo y clases físicamente activas. Plantean que la actividad con contenido podría rendir más, pero hay pocos estudios para confirmarlo.</li><li>Los documentos de gimnasia cerebral que aportó la UTP contienen buenos ejercicios de coordinación. También atribuyen efectos como «ejercitar ambos hemisferios», que no están respaldados. Esta herramienta usa esos ejercicios como coordinación y no repite esas afirmaciones.</li><li>El programa chileno ACTIVA-MENTE (Mineduc, Mindep y Minsal, 2020) propone una pausa de unos 5 minutos cada 45 minutos de clase, para interrumpir el tiempo sentado. Reyes-Amigo y otros (2022) informaron que un programa de pausas de 4 minutos y 30 segundos durante 6 semanas mejoró la capacidad aeróbica en escolares de 11 a 12 años; es un trabajo presentado en un seminario, no una revisión de estudios.</li><li>La OMS (2020) recomienda 60 minutos diarios de actividad física moderada a vigorosa entre los 5 y 17 años, y limitar el tiempo sentado. En la propuesta de investigación UMCE 2024 que aportó la UTP, los efectos de las pausas sobre el rendimiento académico y la salud mental figuran como hipótesis («se espera»), no como resultados comprobados; esta herramienta no los afirma.</li><li>La guía mexicana «Suma minutos en el aula» (SEP, 2019-2020) organiza cada pausa con un propósito y un tipo de acción (ritmo y música, percusión corporal, mímica, juegos tradicionales, atención y concentración). De ahí se tomaron ideas adaptadas a esta herramienta; se dejaron fuera las que incluyen contacto físico, eliminar a quien se mueve o castigar con una tarea.</li><li>Los estudios de pausas activas recomiendan 5 a 10 minutos diarios, en bloques de 5 a 7 minutos al menos dos veces al día. Las pausas de esta página suman minutos de movimiento al total diario, pero no reemplazan los 60 minutos que pide la ley.</li></ul>
 <h3>Fuentes</h3><ul class="n"><li>Watson A. y otros (2017), Int J Behav Nutr Phys Act, revisión sistemática con metaanálisis de intervenciones de actividad física en el aula.</li><li>Quizhpi y Pérez (2023), Impacto de las pausas activas en el rendimiento académico y el bienestar, Educación Básica.</li><li>Hernández y otros (2024), Neuroeducación y aprendizaje lúdico, revisión sistemática, RECIMUNDO.</li><li>Sánchez y otros (2026), Evaluación formativa y autorregulación del aprendizaje, Alpha International Journal.</li><li>Sáenz y Guapisaca (2015), Estrategias metodológicas basadas en gimnasia cerebral, Universidad Politécnica Salesiana.</li><li>Secretaría de Educación Pública de México (2019), Suma minutos en el aula: guía didáctica para la implementación de pausas activas escolares dentro del salón de clases, ciclo escolar 2019-2020.</li><li>Muñoz Martínez, R. (2024), Pausas Activas Escolares (PAE), propuesta de investigación, Magíster en Educación Física, Salud y Deportes, UMCE; cita ACTIVA-MENTE (Mineduc, Mindep y Minsal, 2020), Reyes-Amigo y otros (2022) y OMS (2020, 2022).</li><li>Ley 21.778 (Diario Oficial, 25 de noviembre de 2025), nota del Minsal.</li></ul></section>`;
}
show('oa');
