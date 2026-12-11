'use client';

import { useState } from 'react';
import schedule from '../data/project-schedule.json';
import simulation from '../data/project-simulation.json';
import { buildWeeklyPlan, formatDate, reconcileFunding } from '../lib/project-baselines';
import { formatCost, formatProjectNumber } from '../lib/project-costs';
import { downloadCsv } from '../lib/project-exports';
import ProjectDetails, { projectActionClass, projectInputClass } from './ProjectDetails';

type WeeklyPlan = ReturnType<typeof buildWeeklyPlan>;
const periodLabels = ['Inicio y diseño', 'Adquisiciones y configuración', 'Instalación y puestos', 'Capacitación, pruebas y cierre'];

function WeeklyTable({ plan }: { plan: WeeklyPlan }) {
  const { phases, weeks, reserves } = plan;
  const summaryRows = [
    { label: 'Costo por periodo · directo', values: weeks.map(w => w.directCents), total: reserves.directCents },
    { label: 'Costo acumulado · directo', values: weeks.map(w => w.directAccumulatedCents), total: reserves.directCents },
    { label: 'Contingencia por periodo', values: weeks.map(w => w.contingencyCents), total: reserves.contingencyCents },
    { label: 'Costo por periodo · línea base', values: weeks.map(w => w.baselinePeriodCents), total: reserves.baselineCents },
    { label: 'Costo acumulado · línea base', values: weeks.map(w => w.baselineAccumulatedCents), total: reserves.baselineCents },
    { label: 'Desembolso propio por periodo', values: weeks.map(w => w.fundingCents), total: reserves.totalCents },
    { label: 'Financiamiento acumulado', values: weeks.map(w => w.fundingAccumulatedCents), total: reserves.totalCents },
  ];
  const cell = 'whitespace-nowrap p-3 text-right tabular-nums';
  return <div className="overflow-x-auto rounded-xl border border-slate-200" tabIndex={0} role="region" aria-label="Tabla semanal de costos, desplazable horizontalmente">
    <table className="w-full min-w-[1900px] text-left text-xs leading-relaxed">
      <caption className="p-3 text-left text-sm font-bold text-slate-900">Flujo temporal · soles · S1 a S12 · escenario mostrado</caption>
      <thead className="border-y border-slate-200 bg-slate-50"><tr><th scope="col" className="min-w-60 p-3">Fase / concepto</th>{weeks.map(w => <th key={w.label} scope="col" className="min-w-28 p-3 text-right"><span className="block text-sm">{w.label}</span><span className="mt-1 block font-normal">{w.start.slice(8)}/{w.start.slice(5, 7)} – {w.finish.slice(8)}/{w.finish.slice(5, 7)}</span></th>)}<th scope="col" className="p-3 text-right">Total / saldo final</th></tr></thead>
      <tbody className="divide-y divide-slate-100">{phases.map(phase => <tr key={phase.phase}><th scope="row" className="p-3 font-semibold">{phase.phase} · {schedule.phases.find(p => p.code === phase.phase)?.label}</th>{phase.weeklyCents.map((amount, i) => <td key={i} className={cell}>{amount ? formatCost(amount) : '—'}</td>)}<td className={`${cell} font-bold`}>{formatCost(phase.totalCents)}</td></tr>)}</tbody>
      <tfoot className="border-t border-slate-200">{summaryRows.map((row, i) => <tr key={row.label} className={i === 4 ? 'bg-blue-50 font-bold text-blue-900' : 'bg-slate-50 text-slate-700'}><th scope="row" className="p-3 text-left">{row.label}</th>{row.values.map((amount, j) => <td key={j} className={cell}>{formatCost(amount)}</td>)}<td className={`${cell} font-bold`}>{formatCost(row.total)}</td></tr>)}</tfoot>
    </table>
  </div>;
}

export default function ProjectFundingCurve({ plan }: { plan: WeeklyPlan }) {
  const [selected, setSelected] = useState(5);
  const [capacity, setCapacity] = useState(String(simulation.weeklyCashCapacity));
  const { weeks, reserves, releaseWeeks } = plan;
  const current = weeks[selected];
  const capacityValue = Number(capacity);
  const capacityValid = capacity.trim() !== '' && Number.isFinite(capacityValue) && capacityValue >= 0;
  const reconciliation = reconcileFunding(weeks, capacityValid ? Math.round(capacityValue * 100) : null);
  const max = Math.max(1, Math.ceil(reserves.totalCents / 500000) * 500000);
  const x = (i: number) => 75 + (i + 1) * 54;
  const y = (amount: number) => 285 - amount / max * 240;
  const baselinePath = `M75,285 ${weeks.map((week, i) => `L${x(i)},${y(week.baselineAccumulatedCents)}`).join(' ')}`;
  const directPath = `M75,285 ${weeks.map((week, i) => `L${x(i)},${y(week.directAccumulatedCents)}`).join(' ')}`;
  // Each release is available at the opening of its week, before that week's work.
  const fundingPath = `M75,285 ${weeks.map((week, i) => `H${x(i) - 54} V${y(week.fundingAccumulatedCents)} H${x(i)}`).join(' ')}`;
  const tooltipX = Math.min(515, Math.max(85, x(selected) - 108));
  const tooltipY = Math.max(60, Math.min(195, y(current.baselineAccumulatedCents) - 85));
  function exportFlow() {
    downloadCsv('guido-LB01-flujo-semanal.csv', [
      ['SIM-01; Gantt consolidado LB-01-SIM; importes en PEN; datos académicos ficticios'],
      ['Concepto', ...weeks.map(w => `${w.label} ${w.start} / ${w.finish}`), 'Total o saldo final'],
      ...plan.phases.map(phase => [phase.phase, ...phase.weeklyCents.map(v => (v / 100).toFixed(2)), (phase.totalCents / 100).toFixed(2)]),
      ...[
        ['Costo directo por periodo', 'directCents'], ['Acumulado directo', 'directAccumulatedCents'],
        ['Contingencia por periodo', 'contingencyCents'], ['Línea base por periodo', 'baselinePeriodCents'],
        ['Acumulado línea base', 'baselineAccumulatedCents'], ['Desembolso por periodo', 'fundingCents'], ['Financiamiento acumulado', 'fundingAccumulatedCents'],
      ].map(([label, key]) => {
        const values = weeks.map(w => w[key as 'directCents'] as number);
        const final = key.includes('Accumulated') ? values.at(-1)! : values.reduce((sum, v) => sum + v, 0);
        return [label, ...values.map(v => (v / 100).toFixed(2)), (final / 100).toFixed(2)];
      }),
      ['Reserva de gestión fuera de línea base', (reserves.managementCents / 100).toFixed(2)],
    ]);
  }

  return <section id="curva-s" aria-labelledby="curva-s-titulo" className="min-w-0 scroll-mt-24 space-y-5">
    <header><p className="text-xs font-bold uppercase tracking-wider text-blue-700">7.3 · Distribución temporal y fondos propios</p><h5 id="curva-s-titulo" className="mt-2 text-xl font-bold text-slate-900">Curva S y Requisitos de Financiamiento</h5><p className="mt-3 text-sm leading-relaxed text-slate-600">Cada costo de fase se prorratea uniformemente entre sus días hábiles del Gantt consolidado LB-01-SIM. El redondeo a céntimos conserva los ocho subtotales exactos. La contingencia se distribuye proporcionalmente al costo directo semanal; la reserva de gestión permanece fuera de la línea base.</p></header>
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-700"><span><span className="mr-2 inline-block h-1 w-6 bg-blue-600 align-middle" />Línea base acumulada</span><span><span className="mr-2 inline-block h-1 w-6 bg-teal-700 align-middle" />Fondos acumulados · escalones</span><span><span className="mr-2 inline-block w-6 border-t-2 border-dashed border-slate-800 align-middle" />Presupuesto total</span><span><span className="mr-2 inline-block w-6 border-t-2 border-dotted border-slate-500 align-middle" />Directo acumulado</span></div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 760 330" className="h-auto w-full min-w-[540px]" role="group" aria-labelledby="curva-s-svg-titulo curva-s-svg-desc">
          <title id="curva-s-svg-titulo">Costo acumulado y financiamiento de Inversiones Guido</title><desc id="curva-s-svg-desc">Seleccione uno de los doce puntos con el teclado o el puntero. La línea azul representa la línea base, la escalonada los fondos disponibles al inicio de cada semana y la horizontal el techo presupuestario.</desc>
          {[0, 1, 2, 3, 4].map(tick => { const amount = max * tick / 4; return <g key={tick}><line x1="75" x2="723" y1={y(amount)} y2={y(amount)} stroke="#e2e8f0" /><text x="65" y={y(amount) + 4} textAnchor="end" fontSize="11" fill="#475569">{formatProjectNumber(amount / 100)}</text></g>; })}
          <text x="10" y="20" fontSize="11" fill="#475569">Soles (S/)</text>
          <path d={`${baselinePath} L723,285 Z`} fill="#eff6ff" />
          <path d={fundingPath} fill="none" stroke="#0f766e" strokeWidth="3" />
          <line x1="75" x2="723" y1={y(reserves.totalCents)} y2={y(reserves.totalCents)} stroke="#1e293b" strokeWidth="1.5" strokeDasharray="7 5" />
          <path d={directPath} fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="2 4" />
          <path d={baselinePath} fill="none" stroke="#2563eb" strokeWidth="3" />
          <line x1={x(selected)} x2={x(selected)} y1="40" y2="285" stroke="#93c5fd" strokeDasharray="4 4" />
          {weeks.map((week, i) => <g key={week.label}><text x={x(i)} y="310" textAnchor="middle" fontSize="12" fill="#475569">{week.label}</text><circle cx={x(i)} cy={y(week.baselineAccumulatedCents)} r={selected === i ? 7 : 5} fill="#2563eb" stroke="white" strokeWidth="2" /><circle cx={x(i)} cy={y(week.baselineAccumulatedCents)} r="16" fill="transparent" role="button" tabIndex={0} aria-label={`${week.label}: línea base ${formatCost(week.baselineAccumulatedCents)}, fondos ${formatCost(week.fundingAccumulatedCents)}`} aria-pressed={selected === i} onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(i); } if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); setSelected((i + (event.key === 'ArrowRight' ? 1 : 11)) % 12); } }} className="cursor-pointer focus-visible:stroke-blue-800 focus-visible:outline-none"><title>{week.label}: {formatCost(week.baselineAccumulatedCents)}</title></circle></g>)}
          <g aria-hidden="true" pointerEvents="none"><rect x={tooltipX} y={tooltipY} width="218" height="66" rx="8" fill="#0f172a" /><text x={tooltipX + 12} y={tooltipY + 18} fontSize="12" fill="white" fontWeight="700">{current.label} · {current.workingDays} días hábiles</text><text x={tooltipX + 12} y={tooltipY + 37} fontSize="11" fill="#bfdbfe">Línea base: {formatCost(current.baselineAccumulatedCents)}</text><text x={tooltipX + 12} y={tooltipY + 54} fontSize="11" fill="#99f6e4">Fondos: {formatCost(current.fundingAccumulatedCents)}</text></g>
        </svg>
      </div>
      <label htmlFor="semana-curva" className="mt-3 block text-sm font-semibold text-slate-800">Consultar semana<select id="semana-curva" value={selected} onChange={event => setSelected(Number(event.target.value))} className={`mt-2 max-w-md ${projectInputClass}`}>{weeks.map((week, i) => <option key={week.label} value={i}>{week.label} · {formatDate(week.start)} – {formatDate(week.finish)}</option>)}</select></label>
      <dl aria-live="polite" aria-atomic="true" className="mt-4 grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-4">{[['Directo de la semana', current.directCents], ['Línea base acumulada', current.baselineAccumulatedCents], ['Fondos acumulados', current.fundingAccumulatedCents], ['Techo presupuestario', reserves.totalCents]].map(([label, value]) => <div key={label} className="rounded-lg bg-slate-50 p-3"><dt className="text-slate-600">{label}</dt><dd className="mt-1 font-bold text-slate-900 tabular-nums">{formatCost(value as number)}</dd></div>)}</dl>
    </div>
    <ProjectDetails title="Ver tabla temporal S1–S12 y descargar el flujo">
      <WeeklyTable plan={plan} /><button type="button" onClick={exportFlow} className={projectActionClass}><i className="fas fa-download" aria-hidden="true" />Descargar flujo semanal (CSV)</button>
      <p className="text-sm leading-relaxed text-slate-600">El costo se reconoce en la fase que usa el entregable, manteniendo el criterio de 7.3. En SIM-01 se supone que 1.3 compromete las compras y que el proveedor entrega y cobra los equipos por lotes durante su instalación en 1.4/1.5; no exige anticipos adicionales. Los fondos adelantados cubren cada bloque de semanas y las reservas. El primer año agrega aparte doce meses de operación. Estas condiciones son supuestos académicos, no contratos reales.</p>
    </ProjectDetails>
    <section aria-labelledby="conciliacion-fondos-titulo" className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <h6 id="conciliacion-fondos-titulo" className="text-lg font-bold text-slate-900">Conciliación del Límite de Financiamiento</h6>
      <p className="text-sm leading-relaxed text-slate-600">Estrategia adoptada en SIM-01: liberar fondos propios al inicio de S1, S3, S6 y S9 para cubrir cada bloque hasta el próximo desembolso. La última liberación incorpora la reserva de gestión. El caso base asigna S/ 10,000 de capacidad semanal libre, después de otras obligaciones y de provisionar la operación. Puede cambiarse el límite para explorar otros escenarios.</p>
      <label htmlFor="capacidad-caja" className="block max-w-sm text-sm font-semibold text-slate-800">Capacidad disponible por semana (S/)<input id="capacidad-caja" type="number" min="0" step="0.01" inputMode="decimal" placeholder="Límite del escenario en soles" value={capacity} onChange={event => setCapacity(event.target.value)} aria-describedby="capacidad-caja-ayuda" aria-invalid={capacity !== '' && !capacityValid} className={`mt-2 ${projectInputClass}`} /></label>
      <p id="capacidad-caja-ayuda" className="text-xs leading-relaxed text-slate-600">Supuesto ficticio del ejercicio: capacidad constante de S/ 10,000 por semana. Se reserva aparte S/ 473 al mes para operación. El resultado compara cada desembolso con el límite y la disponibilidad acumulada con el costo planificado, sin afirmar conocer la caja real de la empresa.</p>
      <div role="status" className="rounded-lg border border-slate-200 bg-white p-4 text-sm leading-relaxed"><p className="font-semibold text-slate-900">Cobertura del plan: {reconciliation.covered ? 'los fondos acumulados cubren la línea base cada semana.' : 'se requiere ajustar los desembolsos.'}</p><p className="mt-2 text-slate-700">{reconciliation.breaches === null ? 'Sin límite numérico válido. Ingrese una capacidad para volver a calcular el escenario.' : reconciliation.breaches.length ? `El límite ingresado se excede en ${reconciliation.breaches.map(item => `S${item.week} (${formatCost(item.gapCents)} adicionales)`).join(', ')}. Adelantar o fraccionar los fondos requiere revisión y aprobación de gerencia.` : 'Conciliación completa en el escenario mostrado: los cuatro desembolsos se ajustan al límite semanal y los fondos acumulados cubren la línea base. Aprobación académica SIM-AC-001; no representa caja real confirmada.'}</p></div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white"><table className="w-full min-w-[600px] text-left text-sm"><caption className="sr-only">Liberaciones propuestas de financiamiento propio</caption><thead className="bg-slate-50"><tr><th scope="col" className="p-3">Liberación / finalidad</th><th scope="col" className="p-3">Inicio del periodo</th><th scope="col" className="p-3 text-right">Desembolso</th><th scope="col" className="p-3 text-right">Contra límite</th></tr></thead><tbody className="divide-y divide-slate-100">{releaseWeeks.map((index, i) => <tr key={index}><th scope="row" className="p-3 font-medium">{weeks[index].label} · {periodLabels[i]}</th><td className="p-3">{formatDate(weeks[index].start)}</td><td className="whitespace-nowrap p-3 text-right tabular-nums">{formatCost(weeks[index].fundingCents)}</td><td className="p-3 text-right">{!capacityValid ? 'Sin límite' : weeks[index].fundingCents <= Math.round(capacityValue * 100) ? 'Dentro del límite' : 'Excede el límite'}</td></tr>)}</tbody></table></div>
      <p className="text-xs leading-relaxed text-slate-600">Operación: se requiere además S/ 473 al mes durante 12 meses (S/ 5,676), desde la activación. Esa provisión ya está separada de la capacidad libre semanal del escenario y no se vuelve a sumar a la curva de implementación.</p>
    </section>
  </section>;
}
