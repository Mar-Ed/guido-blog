'use client';

import { useState } from 'react';
import { buildWeeklyPlan, type CostEstimate } from '../lib/project-baselines';
import { formatCost } from '../lib/project-costs';
import ProjectDetails, { projectInputClass } from './ProjectDetails';
import ProjectFundingCurve from './ProjectFundingCurve';

export default function CostBaseline({ estimate }: { estimate: CostEstimate }) {
  const [managementShare, setManagementShare] = useState(0);
  const plan = buildWeeklyPlan(estimate, managementShare);
  const { reserves } = plan;
  const segments = [
    { label: 'Costo de la EDT', value: reserves.directCents, color: 'bg-blue-600' },
    { label: 'Reserva de contingencias', value: reserves.contingencyCents, color: 'bg-teal-600' },
    { label: 'Reserva de gestión', value: reserves.managementCents, color: 'bg-slate-700' },
  ];
  return <section id="linea-base-costos" aria-labelledby="linea-base-costos-titulo" className="min-w-0 scroll-mt-24 space-y-5 border-t border-slate-200 pt-6">
    <header><p className="text-xs font-bold uppercase tracking-wider text-blue-700">7.3 · Formalización del presupuesto</p><h5 id="linea-base-costos-titulo" className="mt-2 text-xl font-bold text-slate-900">Línea Base de los Costos</h5><p className="mt-3 text-sm leading-relaxed text-slate-600">Los importes provienen de las ocho fases del presupuesto existente. El escenario inicial conserva S/ 7,920 de servicios TI y S/ 7,540 de equipos/materiales: S/ 15,460 de costo directo. La reserva total inicial sigue siendo S/ 1,546 y el presupuesto de implementación S/ 17,006.</p></header>
    <ProjectDetails title="Base de las Estimaciones: supuestos, restricciones y exactitud">
      <dl className="grid gap-4 text-sm leading-relaxed md:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4"><dt className="font-bold text-slate-900">Método y supuestos</dt><dd className="mt-2 text-slate-700">Estimación ascendente por fase: 132 horas-persona a S/ 60/h y cantidades de equipos/materiales ya registradas. Dos puestos, ocho puntos de red y un local con Internet compartido. Importes brutos en soles; impuestos, licencias, metrado y traslado se confirman en cotización, evitando duplicar conceptos.</dd></div>
        <div className="rounded-lg bg-slate-50 p-4"><dt className="font-bold text-slate-900">Restricciones y exclusiones</dt><dd className="mt-2 text-slate-700">Ventana de 12 semanas de reporte y alcance 1.1–1.8. Sin desarrollo a medida ni obras mayores. Enlaces entre inmuebles, equipos/licencias adicionales y depuración extraordinaria de datos requieren diagnóstico, estimación y cambio aprobado; no se cubren automáticamente con la reserva.</dd></div>
        <div className="rounded-lg bg-blue-50 p-4"><dt className="font-bold text-slate-900">Madurez y nivel de confianza</dt><dd className="mt-2 text-slate-700">Estimación referencial, pendiente de cotizaciones definitivas y validación del alcance. Confianza cualitativa limitada por esos datos pendientes; no se dispone de análisis probabilístico para afirmar un nivel de confianza estadístico del 80 % o 95 %.</dd></div>
        <div className="rounded-lg bg-blue-50 p-4"><dt className="font-bold text-slate-900">Rango de exactitud esperado</dt><dd className="mt-2 text-slate-700">Como referencia metodológica, el orden de magnitud puede abarcar −25 % a +75 %; una estimación definitiva puede estrecharse a −5 % / +10 % tras validar alcance y cotizaciones. Son rangos orientativos de madurez, no una garantía de este presupuesto ni una reserva adicional.</dd></div>
      </dl>
      <p className="text-sm leading-relaxed text-slate-600">El rango propio del proyecto debe aprobarse con las cotizaciones y el análisis de riesgos; hasta entonces los montos no se presentan como precios definitivos. <a href="https://www.pmi.org/learning/library/2019/04/07/15/48/seven-tips-estimating-projects-9466" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">Referencia PMI: rangos de estimación</a>.</p>
    </ProjectDetails>
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <h6 className="text-lg font-bold text-slate-900">Contingencia y reserva de gestión</h6>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">El presupuesto original llamó «contingencia» a toda la reserva del 10 %. Se conserva esa clasificación al iniciar: S/ 1,546 de contingencia y S/ 0 de gestión. El control siguiente permite proponer otra distribución de la misma reserva, manteniendo el total. No se asigna un monto nuevo sin sustento.</p>
      <label htmlFor="reserva-gestion" className="mt-4 block max-w-lg text-sm font-semibold text-slate-800">Parte de la reserva existente destinada a gestión<select id="reserva-gestion" value={managementShare} onChange={event => setManagementShare(Number(event.target.value))} aria-describedby="reserva-gestion-ayuda" className={`mt-2 ${projectInputClass}`}><option value={0}>0 % · conservar clasificación original</option><option value={25}>25 % gestión / 75 % contingencia</option><option value={50}>50 % gestión / 50 % contingencia</option><option value={100}>100 % gestión / 0 % contingencia</option></select></label>
      <p id="reserva-gestion-ayuda" className="mt-2 text-xs leading-relaxed text-slate-600">Simulación de reclasificación, sujeta a análisis de riesgos y aprobación. Los controles de escenario superiores también actualizan este bloque y el flujo semanal; no modifican la línea base aprobada.</p>
      <div aria-live="polite" aria-atomic="true" className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4"><p className="font-bold text-blue-900">Línea Base de Costos (BAC)</p><p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">{formatCost(reserves.baselineCents)}</p><p className="mt-2 text-sm leading-relaxed text-slate-700">Costo de la EDT {formatCost(reserves.directCents)} + contingencias {formatCost(reserves.contingencyCents)}.</p><p className="mt-2 text-sm leading-relaxed text-slate-600">Contingencias gestionadas por el Project Manager dentro de su autoridad, para riesgos identificados. Registrar riesgo, autorización, uso y saldo; la asignación por riesgo está pendiente.</p></div>
        <div className="rounded-xl bg-slate-900 p-4 text-white"><p className="font-bold text-teal-200">Presupuesto Total de Implementación</p><p className="mt-2 text-2xl font-bold tabular-nums">{formatCost(reserves.totalCents)}</p><p className="mt-2 text-sm leading-relaxed text-slate-200">Línea base {formatCost(reserves.baselineCents)} + reserva de gestión {formatCost(reserves.managementCents)}.</p><p className="mt-2 text-sm leading-relaxed text-slate-200">Gestión fuera del BAC para imprevistos no identificados. Su utilización requiere Control Integrado de Cambios, autorización de gerencia y actualización de la línea base cuando corresponda.</p></div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-700">Presupuesto del primer año = implementación {formatCost(reserves.totalCents)} + 12 meses de operación {formatCost(estimate.annualOperatingCents)} = <strong>{formatCost(estimate.firstYearCents)}</strong>. La operación se conserva separada de la línea base de implementación.</p>
    </div>
    <ProjectDetails title="Ver composición jerárquica del presupuesto">
      <figure aria-labelledby="composicion-presupuesto-titulo" className="space-y-4">
        <figcaption id="composicion-presupuesto-titulo" className="font-bold text-slate-900">De las actividades al presupuesto total</figcaption>
        <ol className="space-y-3 text-sm leading-relaxed text-slate-700">
          <li className="rounded-lg border border-slate-200 p-4"><strong>1. Actividades → paquetes de trabajo / fases 1.1–1.8 → cuentas de control</strong><p className="mt-2">Las 120 actividades se agrupan en sus paquetes de EDT. Para esta propuesta, cada fase consolida una cuenta de control; no se crean fases adicionales.</p><div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{plan.phases.map(phase => <div key={phase.phase} className="rounded-lg bg-slate-50 p-3"><span className="font-semibold text-blue-800">Cuenta {phase.phase}</span><span className="mt-1 block font-bold tabular-nums">{formatCost(phase.totalCents)}</span></div>)}</div><p className="mt-3 font-semibold">Costo de la EDT: {formatCost(reserves.directCents)}</p></li>
          <li className="rounded-lg border border-teal-200 bg-teal-50 p-4"><strong>2. + Reserva de Contingencias {formatCost(reserves.contingencyCents)} → Línea Base de Costos {formatCost(reserves.baselineCents)}</strong></li>
          <li className="rounded-lg border border-slate-200 bg-slate-50 p-4"><strong>3. + Reserva de Gestión {formatCost(reserves.managementCents)} → Presupuesto Total {formatCost(reserves.totalCents)}</strong></li>
        </ol>
        <div className="flex h-7 overflow-hidden rounded-lg" role="img" aria-label={segments.map(s => `${s.label}: ${formatCost(s.value)}`).join('; ')}>{segments.filter(s => s.value > 0).map(segment => <div key={segment.label} className={segment.color} style={{ width: `${segment.value / reserves.totalCents * 100}%` }} />)}</div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">{segments.map(segment => <li key={segment.label}><span className={`mr-2 inline-block h-3 w-3 rounded-sm ${segment.color}`} aria-hidden="true" />{segment.label}: <strong>{formatCost(segment.value)}</strong></li>)}</ul>
      </figure>
    </ProjectDetails>
    <ProjectFundingCurve plan={plan} />
  </section>;
}
