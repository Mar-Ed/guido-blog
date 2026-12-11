import type { ReactNode } from "react";
import analysis from "../data/project-analysis.json";
import evaluation from "../data/alternative-evaluation.json";
import ProjectCostEstimate from "./ProjectCostEstimate";
import { AlternativeScores, EconomicResults } from "./SimulatedEvaluation";

export function AnalysisDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <i className="fas fa-chevron-down shrink-0 text-xs text-blue-700 group-open:rotate-180" aria-hidden="true"></i>
      </summary>
      <div className="space-y-4 border-t border-slate-200 p-4 sm:p-5">{children}</div>
    </details>
  );
}

export function AlternativeActions() {
  return (
    <section id="acciones-alternativas" aria-labelledby="acciones-alternativas-titulo" className="scroll-mt-24 space-y-5 border-t border-slate-200 pt-6">
      <h4 id="acciones-alternativas-titulo" className="text-xl font-bold text-slate-900">
        6.2. Identificación y organización de acciones en proyectos alternativos
      </h4>
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        Se agrupan las acciones comunes y específicas de cada alternativa. SIM-01 selecciona A3 y adopta su factibilidad e inversión para el ejercicio académico.
      </p>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h5 className="font-bold text-slate-900">Acciones comunes y complementarias</h5>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {evaluation.commonActions.map((action) => <li key={action}>{action}</li>)}
        </ol>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        {evaluation.actionGroups.map((group) => (
          <article key={group.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Paquete {group.id}</p>
            <h5 className="mt-2 text-lg font-bold text-slate-900">{analysis.alternatives.find((alternative) => alternative.id === group.id)?.name}</h5>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {group.actions.map((action) => <li key={action}>{action}</li>)}
            </ul>
            <div className="mt-4">
              <AnalysisDetails title="Entregable y responsables">
                <dl className="space-y-3 text-sm leading-relaxed">
              <div><dt className="font-semibold text-slate-900">Entregable de formulación</dt><dd className="text-slate-700">{group.deliverable}</dd></div>
              <div><dt className="font-semibold text-slate-900">Responsables del escenario</dt><dd className="text-slate-700">{group.owner}</dd></div>
                </dl>
              </AnalysisDetails>
            </div>
          </article>
        ))}
      </div>
      <p className="max-w-3xl border-l-2 border-blue-300 pl-4 text-sm leading-relaxed text-slate-700">
        <strong>Organización:</strong> cada paquete incluye las acciones comunes. A2 y A3 son opciones de infraestructura principal; capacitación, procedimientos y respaldo son complementarios.
      </p>
    </section>
  );
}

export default function AlternativeEvaluation() {
  return <section id="evaluacion-alternativas" aria-labelledby="evaluacion-alternativas-titulo" className="scroll-mt-24 space-y-8 border-t border-slate-200 pt-8">
    <header><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Decisión de inversión · SIM-01</p><h3 id="evaluacion-alternativas-titulo" className="mt-2 text-2xl font-bold text-slate-900">7. Evaluación y justificación de alternativas</h3><p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">Evaluación terminada del escenario académico: requisitos de admisión, calificación ponderada y flujos económicos comparables. Las cifras adicionales son supuestos ficticios del ejercicio.</p></header>
    <section id="justificacion-alternativas" aria-labelledby="justificacion-alternativas-titulo" className="scroll-mt-24 space-y-5">
      <h4 id="justificacion-alternativas-titulo" className="text-xl font-bold text-slate-900">7.1. Evaluación de alternativas y justificación</h4>
      <AnalysisDetails title="Ver requisitos y comparación cualitativa">
        <h5 className="font-bold text-slate-900">Requisitos de admisión de la simulación</h5><ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{evaluation.admissionRequirements.map(requirement => <li key={requirement}>{requirement}</li>)}</ul>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[720px] text-left text-sm leading-relaxed"><caption className="p-4 text-left font-bold">Comparación cualitativa de A1, A2 y A3</caption><thead className="border-y border-slate-200 bg-slate-50"><tr><th scope="col" className="p-3">Criterio</th>{analysis.alternatives.map(alternative => <th key={alternative.id} scope="col" className="p-3">{alternative.id} · {alternative.name}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{analysis.criteria.map(criterion => <tr key={criterion.name}><th scope="row" className="p-3 font-semibold">{criterion.name}</th>{criterion.values.map((value, i) => <td key={i} className="p-3 text-slate-600">{value}</td>)}</tr>)}</tbody></table></div>
      </AnalysisDetails>
      <AlternativeScores />
      <div className="grid gap-4 xl:grid-cols-3">{evaluation.justifications.map(item => <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-teal-700">{item.id} · {item.status}</p><p className="mt-3 text-sm leading-relaxed text-slate-700">{item.text}</p></article>)}</div>
      <div className="rounded-xl bg-slate-900 p-5 text-white sm:p-6"><h5 className="font-bold text-teal-200">Alternativa seleccionada: A3</h5><p className="mt-3 text-base leading-relaxed">Redes y servicios cloud gestionados. La decisión académica SIM-AC-001 integra el resultado ponderado, el cumplimiento del alcance y la comparación económica de las alternativas admitidas.</p></div>
    </section>
    <section id="analisis-economico" aria-labelledby="analisis-economico-titulo" className="scroll-mt-24 space-y-5"><header><h4 id="analisis-economico-titulo" className="text-xl font-bold text-slate-900">7.2. Análisis costo-beneficio y costo-efectividad</h4><p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">VAN, relación beneficio/costo, costo por operación adicional, recuperación y sensibilidad calculados para SIM-01. Esta evaluación utiliza el presupuesto base de 7.3; los controles interactivos de ese apartado exploran variantes y no cambian el registro económico cerrado.</p></header><EconomicResults /></section>
    <ProjectCostEstimate />
  </section>;
}
