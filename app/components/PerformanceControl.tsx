'use client';

import { useState } from 'react';
import { formatProjectNumber } from '../lib/project-costs';
import { baselineFinish, earnedSchedule, formatDate, plannedWeeks } from '../lib/project-baselines';
import ProjectDetails, { projectActionClass, projectInputClass } from './ProjectDetails';

const number = formatProjectNumber;

export default function PerformanceControl() {
  const [es, setEs] = useState('4');
  const [at, setAt] = useState('5');
  const esValue = Number(es);
  const atValue = Number(at);
  const validEs = es.trim() !== '' && Number.isFinite(esValue) && esValue >= 0 && esValue <= plannedWeeks;
  const validAt = at.trim() !== '' && Number.isFinite(atValue) && atValue >= 0;
  const result = validEs && validAt ? earnedSchedule(esValue, atValue) : null;
  const noObservation = result && atValue === 0;
  const cards = [
    { title: 'Variación del cronograma', formula: 'SV(t) = ES − AT', value: result ? `${number(result.sv)} semanas` : '—', detail: 'SV(t) > 0: adelantado. SV(t) < 0: retrasado. SV(t) = 0: según el plan.' },
    { title: 'Índice de desempeño', formula: 'SPI(t) = ES / AT', value: result?.spi !== null && result?.spi !== undefined ? number(result.spi) : 'Sin cálculo', detail: 'Mayor que 1: adelantado; menor que 1: retrasado. Con AT = 0 no hay índice observable.' },
    { title: 'Duración total pronosticada', formula: 'EAC(t) = AT + (PD − ES) / SPI(t)', value: result?.forecast ? `${number(result.forecast)} semanas` : 'Sin pronóstico', detail: 'Equivale a PD / SPI(t), suponiendo que el ritmo observado se mantiene hasta terminar.' },
  ];
  return <section id="control-desempeno" aria-labelledby="control-desempeno-titulo" className="min-w-0 scroll-mt-24 space-y-6">
    <header><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Monitoreo y control · fase 1.1</p><h2 id="control-desempeno-titulo" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Control de Desempeño</h2><p className="mt-3 max-w-3xl leading-relaxed text-slate-600">Simulador de Cronograma Ganado (Earned Schedule, ES). Compara el tiempo del trabajo realmente ganado con el tiempo transcurrido, ambos en semanas. Corte simulado S5: ES = 4 y AT = 5. Los resultados son ficticios y permiten aplicar las reglas de control de SIM-01; no describen una ejecución real de la empresa.</p></header>
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <fieldset><legend className="text-lg font-bold text-slate-900">Simular un corte de seguimiento</legend><div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label htmlFor="cronograma-ganado" className="text-sm font-semibold text-slate-800">ES · semanas ganadas<input id="cronograma-ganado" type="number" inputMode="decimal" min="0" max={plannedWeeks} step="0.1" value={es} onChange={event => setEs(event.target.value)} aria-invalid={!validEs} aria-describedby="simulador-ayuda" className={`mt-2 ${projectInputClass}`} /></label>
        <label htmlFor="tiempo-real" className="text-sm font-semibold text-slate-800">AT · semanas transcurridas<input id="tiempo-real" type="number" inputMode="decimal" min="0" step="0.1" value={at} onChange={event => setAt(event.target.value)} aria-invalid={!validAt} aria-describedby="simulador-ayuda" className={`mt-2 ${projectInputClass}`} /></label>
        <div><p className="text-sm font-semibold text-slate-800">PD · duración planificada</p><p className="mt-2 flex min-h-11 items-center rounded-lg border border-slate-200 bg-white px-3 text-slate-900">{plannedWeeks} semanas de reporte</p></div>
      </div></fieldset>
      <p id="simulador-ayuda" className="mt-3 text-sm leading-relaxed text-slate-600">ES debe estar entre 0 y 12; AT puede superar 12 si existe retraso. Para medir ES se ubica el valor ganado (EV) sobre la curva de valor planificado (PV) y se interpola el tiempo correspondiente. Aquí se ingresa ese tiempo directamente.</p>
      <button type="button" onClick={() => { setEs('4'); setAt('5'); }} className={`mt-4 ${projectActionClass}`}>Restablecer ejemplo ES 4 / AT 5</button>
    </div>
    <div aria-live="polite" aria-atomic="true" className="space-y-4">
      {!result && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">Ingrese ES entre 0 y 12 y AT mayor o igual que 0, con valores numéricos completos.</p>}
      <div className="grid gap-4 xl:grid-cols-3">{cards.map(card => <div key={card.title} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-slate-900">{card.title}</h3><p className="mt-2 text-xs font-semibold text-blue-700">{card.formula}</p><p className="mt-4 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">{card.value}</p><p className="mt-3 text-sm leading-relaxed text-slate-600">{card.detail}</p></div>)}</div>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5"><p className="font-bold text-blue-900">{!result ? 'Esperando datos válidos' : noObservation ? 'AT = 0: aún no hay un corte temporal observable' : `${result.status} · ${number(Math.abs(result.sv))} semanas de ${result.sv > 0 ? 'adelanto' : result.sv < 0 ? 'retraso' : 'desviación'}`}</p><p className="mt-2 text-sm leading-relaxed text-slate-700">{result?.finish ? `Fecha de conclusión aproximada: ${formatDate(result.finish)}. Objetivo de la propuesta: ${formatDate(baselineFinish)}.` : result?.forecast ? 'La duración pronosticada excede el calendario 2027 del simulador; requiere validar los feriados del nuevo periodo.' : 'La fecha no puede estimarse con AT = 0 o ES = 0; se requiere un avance observable y un ritmo mayor que cero.'}</p></div>
    </div>
    <ProjectDetails title="Interpretación, límites del pronóstico y relación con EVM">
      <p className="text-sm leading-relaxed text-slate-700">Ejemplo: ES = 4 y AT = 5 implica SV(t) = −1 semana, SPI(t) = 0,80 y EAC(t) = 15 semanas. El tiempo restante es 10 semanas desde ese corte. El pronóstico mantiene el desempeño observado y no supone una recuperación automática.</p>
      <p className="text-sm leading-relaxed text-slate-700">La fecha aproximada se ancla al cierre del 24/03/2027 y desplaza 5 días hábiles por cada semana de diferencia respecto de PD = 12, excluyendo fines de semana y feriados nacionales de 2027. La última semana del plan tiene solo 3 días hábiles; la conversión de semanas a fecha es orientativa. Fuera de 2027 debe revisarse el calendario. La fecha contractual debe recalcularse en ProjectLibre con avance real, ruta crítica y recursos.</p>
      <p className="text-sm leading-relaxed text-slate-700"><strong>Unidades separadas:</strong> en EVM tradicional, SV = EV − PV está en soles y SPI = EV/PV es un cociente de valores monetarios. Aquí SV(t) = ES − AT está en semanas y SPI(t) = ES/AT mide desempeño temporal. Este simulador no calcula costos reales, CPI ni un EAC monetario.</p>
      <a href="https://www.pmi.org/learning/library/evm-cpm-evaluate-project-performance-6355" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">Referencia PMI: The earned schedule</a>
    </ProjectDetails>
  </section>;
}
