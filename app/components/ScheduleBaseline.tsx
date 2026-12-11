'use client';

import { useState } from 'react';
import source from '../data/baseline-schedule.json';
import { calculateCpm, formatDate, projectDays, reportWeeks } from '../lib/project-baselines';
import { downloadCsv } from '../lib/project-exports';
import ProjectDetails, { projectActionClass, projectInputClass } from './ProjectDetails';

const cpm = calculateCpm();
const shortNumber = (value: number) => new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(value);
type CpmRow = typeof cpm.rows[number];

function CpmTable({ rows, caption }: { rows: CpmRow[]; caption: string }) {
  return <div className="overflow-x-auto rounded-xl border border-slate-200">
    <table className="w-full min-w-[900px] text-left text-sm">
      <caption className="p-3 text-left font-semibold text-slate-900">{caption}</caption>
      <thead className="border-y border-slate-200 bg-slate-50"><tr>{['Actividad / predecesoras', 'Duración', 'Inicio temprano', 'Fin temprano', 'Inicio tardío', 'Fin tardío', 'Holgura total'].map(title => <th key={title} scope="col" className="p-3">{title}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{rows.map(row => <tr key={row.code} className={row.critical ? 'bg-blue-50/60' : 'bg-white'}>
        <th scope="row" className="max-w-80 p-3 align-top text-slate-700"><span className="block font-bold text-slate-900">{row.code} · {row.label}</span><span className="mt-1 block text-xs font-normal leading-relaxed">{row.predecessors.map(link => `${link.code} ${link.type}${link.lag >= 0 ? '+' : ''}${link.lag}d`).join(' · ') || 'Inicio de red'}</span></th>
        {[row.duration, row.es, row.ef, row.ls, row.lf].map((value, i) => <td key={i} className="p-3 tabular-nums">{shortNumber(value)} d</td>)}
        <td className="p-3 font-semibold tabular-nums">{shortNumber(row.float)} d<span className={`mt-1 block text-xs ${row.critical ? 'text-blue-800' : 'text-slate-600'}`}>{row.critical ? 'Crítica · HT = 0' : 'No crítica'}</span></td>
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function ScheduleBaseline() {
  const [phase, setPhase] = useState('all');
  const [criticalOnly, setCriticalOnly] = useState(false);
  const selected = cpm.rows.filter(row => (phase === 'all' || row.phase === phase) && (!criticalOnly || row.critical));
  const sampleCodes = new Set([
    ...cpm.rows.filter(row => row.critical).slice(0, 3).map(row => row.code),
    ...cpm.rows.filter(row => !row.critical).slice(0, 1).map(row => row.code),
    'A1.3.2.3.1', 'A1.4.1.2', ...cpm.rows.filter(row => row.critical).slice(-2).map(row => row.code),
  ]);
  function exportCpm() {
    downloadCsv('guido-LB01-CPM-120-actividades.csv', [
      ['Propuesta LB-01; días hábiles desde t=0; red sin nivelación de recursos'],
      ['Actividad', 'Descripción', 'Fase', 'Duración', 'Predecesoras', 'IT', 'FT', 'ITardío', 'FTardío', 'Holgura total', 'Crítica', 'Fuente'],
      ...cpm.rows.map(row => [row.code, row.label, row.phase, row.duration, row.predecessors.map(p => `${p.code}:${p.type}${p.lag >= 0 ? '+' : ''}${p.lag}d`).join(' | '), row.es, row.ef, row.ls, row.lf, row.float, row.critical ? 'Sí' : 'No', row.source]),
    ]);
  }

  return <section id="linea-base-cronograma" aria-labelledby="linea-base-cronograma-titulo" className="min-w-0 scroll-mt-24 space-y-5">
    <header><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Línea base del cronograma · LB-01 propuesta</p><h3 id="linea-base-cronograma-titulo" className="mt-2 text-2xl font-bold text-slate-900">Fechas, calendario y ruta crítica</h3><p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">La programación general abarca del 4 de enero al 24 de marzo de 2027. Las duraciones de las 120 actividades y sus relaciones se recuperaron de los archivos originales de ProjectLibre; el cálculo consolidado permite revisar su coherencia antes de aprobar la línea base.</p></header>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['12', 'Semanas de reporte'], ['8 / 120', 'Fases / actividades'], [String(projectDays.length), 'Días hábiles del periodo'], [String(cpm.criticalCount), 'Actividades con HT = 0']].map(([value, label]) => <div key={label} className="rounded-xl border border-blue-100 bg-blue-50 p-5"><p className="text-2xl font-bold text-slate-900">{value}</p><p className="mt-1 text-sm text-slate-600">{label}</p></div>)}</div>
    <ProjectDetails title="Método de estimación y ventanas del Gantt general">
      <p className="text-sm leading-relaxed text-slate-700"><strong>Estimación ascendente:</strong> se conserva la duración de cada actividad fuente y se agregan sus precedencias, solapes y esperas. El juicio de expertos del responsable TI y gerencia debe validar productividad, disponibilidad y tiempos de proveedores. No consta aún un acta de esa validación; las 132 horas-persona del presupuesto miden esfuerzo, no duración transcurrida.</p>
      <div className="overflow-x-auto rounded-lg border border-slate-200"><table className="w-full min-w-[640px] text-left text-sm"><caption className="p-3 text-left font-semibold">Ventanas del archivo diagrama_general.pod · base del flujo de costos</caption><thead className="bg-slate-50"><tr><th scope="col" className="p-3">Fase / paquete</th><th scope="col" className="p-3">Inicio</th><th scope="col" className="p-3">Fin</th><th scope="col" className="p-3">Días hábiles</th></tr></thead><tbody className="divide-y divide-slate-100">{source.phaseWindows.map(window => <tr key={window.label}><th scope="row" className="p-3 font-medium">{window.label}</th><td className="whitespace-nowrap p-3">{formatDate(window.start)}</td><td className="whitespace-nowrap p-3">{formatDate(window.finish)}</td><td className="p-3 tabular-nums">{window.duration}</td></tr>)}</tbody></table></div>
      <p className="text-sm text-slate-600">La gestión 1.1 comprende 8 días de planificación y 50 de seguimiento/cierre; su costo de S/ 1,200 se distribuye una sola vez en sus 58 días activos.</p>
    </ProjectDetails>
    <section id="calendario-proyecto" aria-labelledby="calendario-proyecto-titulo" className="scroll-mt-24 space-y-3">
      <h4 id="calendario-proyecto-titulo" className="text-xl font-bold text-slate-900">Calendario del Proyecto</h4>
      <p className="text-sm leading-relaxed text-slate-600">Calendario común de lunes a viernes, 8 h/día: 80 días calendario, 58 laborables y 22 de fin de semana. No hay feriados nacionales dentro del 04/01–24/03/2027; Año Nuevo (01/01) y Semana Santa (25–26/03) quedan fuera. Los días no laborables particulares de la empresa deben validarse. <a href="https://www.gob.pe/feriados" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">Consultar feriados en gob.pe</a>.</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">{reportWeeks.map(week => <div key={week.label} className="rounded-lg border border-slate-200 bg-white p-3 text-sm"><p className="font-bold text-blue-800">{week.label} · {week.workingDays} días hábiles</p><p className="mt-1 text-xs leading-relaxed text-slate-600">{formatDate(week.start)} – {formatDate(week.finish)}</p></div>)}</div>
      <p className="text-sm text-slate-600">S12 termina el miércoles 24 de marzo: contiene 3 días hábiles. Las 12 semanas son periodos de reporte, no 60 días de trabajo.</p>
    </section>
    <section id="ruta-critica-cpm" aria-labelledby="ruta-critica-cpm-titulo" className="scroll-mt-24 space-y-4">
      <h4 id="ruta-critica-cpm-titulo" className="text-xl font-bold text-slate-900">Método de la Ruta Crítica (CPM)</h4>
      <p className="text-sm leading-relaxed text-slate-700">Pase hacia adelante y hacia atrás sobre las <strong>120 actividades</strong>, resolviendo referencias entre fases y relaciones FS, SS, FF y SF con sus desfases. El resultado es <strong>{cpm.duration} días hábiles, hasta {formatDate(cpm.finish)}</strong>, sin nivelación de recursos ni imposición de fechas fuente. El objetivo general del 24/03 deja 1 día adicional respecto de esta red; esa diferencia debe conciliarse, no se añade a la holgura de las actividades críticas.</p>
      <div className="grid gap-3 md:grid-cols-2"><div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed"><p className="font-bold text-blue-900">FS+5d · adquisiciones</p><p className="mt-2 text-slate-700">A1.3.2.3.1 «Recibir los equipos» espera 5 días hábiles tras terminar A1.3.2.2.3. El desfase modela espera de entrega y debe confirmarse con proveedor.</p></div><div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed"><p className="font-bold text-teal-900">SS+2d · cableado</p><p className="mt-2 text-slate-700">A1.4.1.2 «Instalar y rotular puntos de red» comienza 2 días hábiles después del inicio de A1.4.1.1; las tareas se solapan según la red original.</p></div></div>
      <p className="text-sm text-slate-600">IT/FT: inicio y fin temprano. ITardío/FTardío: inicio y fin tardío. Se expresan como fronteras de días hábiles desde t = 0 (inicio del 04/01); FT = IT + duración. HT = ITardío − IT = FTardío − FT. Azul y etiqueta «Crítica» indican HT = 0; las demás filas muestran su holgura numérica.</p>
      <CpmTable rows={cpm.rows.filter(row => sampleCodes.has(row.code))} caption="Resumen de actividades críticas, no críticas y dependencias clave" />
      <ProjectDetails title="Explorar las 120 actividades y descargar el CPM">
        <div className="flex flex-wrap items-end gap-4"><label className="max-w-xs flex-1 text-sm font-semibold text-slate-800" htmlFor="filtro-cpm">Cuenta de control<select id="filtro-cpm" value={phase} onChange={event => setPhase(event.target.value)} className={`mt-2 ${projectInputClass}`}><option value="all">Todas las fases</option>{Array.from({ length: 8 }, (_, i) => `1.${i + 1}`).map(code => <option key={code} value={code}>Fase {code}</option>)}</select></label><label className="flex min-h-11 items-center gap-3 text-sm font-medium"><input type="checkbox" checked={criticalOnly} onChange={event => setCriticalOnly(event.target.checked)} className="h-5 w-5 accent-blue-700" />Solo HT = 0</label><button type="button" onClick={exportCpm} className={projectActionClass}><i className="fas fa-download" aria-hidden="true" />Descargar CPM completo (CSV)</button></div>
        <p aria-live="polite" className="text-sm text-slate-600">{selected.length} de 120 actividades.</p>
        <CpmTable rows={selected} caption="Red consolidada · días hábiles · propuesta pendiente de aprobación" />
      </ProjectDetails>
    </section>
    <ProjectDetails title="Conciliación de fechas y registro de aprobación">
      <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
        <li><strong>Capturas históricas de 1.5 y 1.6:</strong> corresponden a noviembre/diciembre de 2026 (archivo gantt6y7.pod). Se conservan como evidencia documental, no como fechas de la propuesta de 2027.</li>
        <li><strong>1.5 conciliada en los archivos:</strong> Gantt1.5y1.6.pod programa 19/02–04/03/2027, igual que el general. Falta reemplazar la captura histórica al publicar la versión aprobada.</li>
        <li><strong>1.6 pendiente:</strong> el general indica 02/02–08/03/2027 (25 días); el detalle actualizado indica 02/02–19/03/2027 (34 días). El flujo financiero utiliza la ventana general de 25 días. La decisión sobre la ventana definitiva requiere análisis de impacto y actualización conjunta del Gantt y los costos temporales.</li>
        <li><strong>Cierre consolidado:</strong> la red CPM termina el 23/03 y el periodo general el 24/03. Validar el día de cierre administrativo y restricciones de recursos antes de aprobar.</li>
      </ul>
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed"><p className="font-bold text-slate-900">Estado: lista para revisión, aprobación formal pendiente</p><p className="mt-2 text-slate-700">Versión {source.version}. Gerencia debe registrar decisión sobre 1.6, disponibilidad de recursos, firma y fecha en un acta. El PM adjuntará Gantt conciliado, CPM y curva temporal a la misma versión; solo entonces quedará congelada la línea base.</p></div>
      <a className={projectActionClass} href={source.sourceUrl} target="_blank" rel="noopener noreferrer">Consultar archivos originales de ProjectLibre</a>
      <p className="text-xs leading-relaxed text-slate-500">Trazabilidad: extracción de XML embebido en los archivos originales; el conjunto de datos conserva nombre y SHA-256 de cada fuente. El CPM aquí es una reconstrucción común por precedencias y no sustituye una corrida de ProjectLibre con restricciones y recursos validados.</p>
    </ProjectDetails>
  </section>;
}
