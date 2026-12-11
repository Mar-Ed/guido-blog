import ProjectDetails, { projectActionClass } from './ProjectDetails';
import schedule from '../data/project-schedule.json';

const scheduleRules = [
  ['Herramienta y calendario', 'ProjectLibre; lunes a viernes, 8 horas por día. Fechas del 04/01 al 24/03/2027. Los días de duración se separan de las horas-persona de esfuerzo.'],
  ['Unidades y precisión propuesta', 'Duraciones en días hábiles; esfuerzo en horas-persona, registro a 0,5 h; fechas al día y costos en soles a dos decimales. No se confunden las 132 h-persona con 132 h de plazo.'],
  ['Estimación y actualización', 'Descomposición ascendente de las 120 actividades de la EDT; revisión mediante juicio de expertos del responsable TI y gerencia. Las duraciones fuente se conservan; la validación de expertos debe documentarse.'],
  ['Medición del avance · fase 1.1', 'Corte y revisión semanal: registrar inicio/fin real, duración restante y evidencia de entregables aceptados. Hitos con regla 0/100; paquetes por avance físico ponderado por trabajo planificado, sin porcentajes subjetivos.'],
  ['Cuentas de control', 'Una cuenta propuesta por fase, 1.1 a 1.8. Integran alcance, responsable, fechas y presupuesto; el PM consolida el reporte y gerencia valida los hitos. La asignación nominal de responsables queda por aprobar.'],
  ['Umbrales propuestos', 'Escalar desvíos mayores de 2 días hábiles en hitos, SPI(t) menor de 0,95 o desvío de costo mayor de 5 % de la cuenta. Un impacto en ruta crítica se analiza de inmediato. Umbrales sujetos a aprobación de gerencia.'],
];

export default function ProjectGovernance() {
  return <section id="planes-gestion" aria-labelledby="planes-gestion-titulo" className="min-w-0 scroll-mt-24 space-y-6">
    <header className="space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Gobernanza · fase 1.1</p>
      <h2 id="planes-gestion-titulo" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Planes de gestión y líneas base</h2>
      <p className="max-w-3xl leading-relaxed text-slate-600">Implementación de infraestructura de redes y servicios cloud para la gestión de inventario, ventas y facturación electrónica en Inversiones Guido. Estas reglas conectan el alcance, el cronograma, los costos y los riesgos de las ocho fases.</p>
    </header>
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-slate-700">
      <p className="font-bold text-slate-900">Registro de línea base · LB-01, propuesta para revisión</p>
      <p className="mt-2">Preparación: 11 de diciembre de 2026. Aprobador: gerencia de Inversiones Guido. La firma y fecha de aprobación están pendientes; deben conciliarse las fechas de 1.6 y el cierre de la red consolidada antes de congelar la versión. Los controles del blog simulan escenarios y no constituyen una aprobación.</p>
    </div>
    <section aria-labelledby="plan-cronograma-titulo" className="space-y-3">
      <h3 id="plan-cronograma-titulo" className="text-xl font-bold text-slate-900">Plan de Gestión del Cronograma</h3>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[560px] text-left text-sm leading-relaxed">
          <caption className="sr-only">Reglas de planificación y seguimiento del cronograma</caption>
          <thead className="bg-slate-50"><tr><th scope="col" className="p-4">Elemento</th><th scope="col" className="p-4">Regla de gestión</th></tr></thead>
          <tbody className="divide-y divide-slate-100">{scheduleRules.map(([title, description]) => <tr key={title}><th scope="row" className="w-1/3 p-4 align-top font-semibold text-slate-900">{title}</th><td className="p-4 text-slate-600">{description}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <ProjectDetails title="Plan de Gestión Financiera y Estrategia de Financiamiento">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-blue-50 p-4"><h3 className="font-bold text-slate-900">Planificar y financiar</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">Desembolsos propios de Inversiones Guido, sin préstamo ni intereses presupuestados. Estimar por cuenta de control, validar cotizaciones, impuestos y calendario de pagos; reservar caja antes de autorizar compromisos. El flujo semanal propone cuatro liberaciones y requiere confirmar disponibilidad real.</p></div>
        <div className="rounded-xl bg-slate-50 p-4"><h3 className="font-bold text-slate-900">Ejecutar y controlar</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">Gerencia autoriza compras y pagos contra orden, recepción e factura/comprobante. El PM registra compromisos, gasto real y estimado para terminar; concilia semanalmente por fase. La contingencia cubre riesgos identificados y documentados; la reserva de gestión requiere autorización mediante Control Integrado de Cambios.</p></div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">Trazabilidad de la fase 1.1: Acta de Constitución (A1.1.1), planificación de cronograma, presupuesto y riesgos (A1.1.2), seguimiento y cambios (A1.1.3). Cada gasto o cambio debe referenciar el entregable de la EDT, el riesgo asociado y su efecto en fechas y presupuesto.</p>
      <div className="flex flex-wrap gap-2">{schedule.phases.map(phase => <a key={phase.code} className={projectActionClass} href={`#gantt-fase-${phase.code.replace('.', '-')}`}>{phase.code} · {phase.label}</a>)}</div>
    </ProjectDetails>
    <ProjectDetails title="Procedimiento formal de Control Integrado de Cambios">
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
        <li>Registrar solicitud, motivo, evidencia y cuenta de control afectada, con identificador y responsable.</li>
        <li>El PM analiza alcance, dependencias, ruta crítica, costos, reservas, caja y riesgos; propone alternativas y recomendación.</li>
        <li>Gerencia aprueba o rechaza por escrito. Un umbral de alerta no autoriza por sí solo modificar la línea base.</li>
        <li>Tras la aprobación, actualizar ProjectLibre, la EDT y la línea base de costos con nueva versión, fecha y acta; conservar la anterior.</li>
        <li>Comunicar el cambio y usar la versión aprobada en el siguiente corte semanal. Registrar el uso y saldo de cada reserva.</li>
      </ol>
    </ProjectDetails>
    <nav aria-label="Líneas base y control" className="flex flex-wrap gap-2">
      <a className={projectActionClass} href="#linea-base-cronograma">Línea base del cronograma</a><a className={projectActionClass} href="#linea-base-costos">Línea base de costos</a><a className={projectActionClass} href="#curva-s">Curva S y financiamiento</a><a className={projectActionClass} href="#control-desempeno">Control de desempeño</a>
    </nav>
  </section>;
}
