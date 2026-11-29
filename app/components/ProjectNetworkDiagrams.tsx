import Image from "next/image";
import assets from "../data/network-diagram-assets.json";
import document from "../data/network-diagrams.json";

const actionClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const summaryClass = "flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden";

export default function ProjectNetworkDiagrams() {
  const totalActivities = assets.pages.reduce((sum, page) => sum + (page.activityCount ?? 0), 0);

  return (
    <section id="diagramas-red-proyecto" aria-labelledby="diagramas-red-titulo" className="min-w-0 scroll-mt-24 space-y-8">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Documento EDT · lectura por diapositiva</p>
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="diagramas-red-titulo" className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{document.title}</h2>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800"><i className="fas fa-file-pdf" aria-hidden="true"></i>PDF analizado</span>
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">{document.description}</p>
        <div className="flex flex-wrap gap-3">
          <a href={assets.sourceUrl} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"><i className="fas fa-download" aria-hidden="true"></i>Descargar PDF completo</a>
          <a href={assets.sourceUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>Abrir documento original<i className="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i><span className="sr-only"> (abre en otra pestaña)</span></a>
        </div>
        <dl className="grid gap-3 sm:grid-cols-3">
          {[[assets.pageCount, "diapositivas conservadas"], [assets.pages.filter((page) => page.phase).length, "fases del proyecto"], [totalActivities, "actividades identificadas"]].map(([value, label]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><dt className="text-sm text-slate-600">{label}</dt><dd className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{value}</dd></div>
          ))}
        </dl>
      </header>

      <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
        <summary className={summaryClass}><span>Cómo leer las relaciones del diagrama</span><i className="fas fa-chevron-down shrink-0 text-xs text-blue-700 group-open:rotate-180" aria-hidden="true"></i></summary>
        <div className="space-y-5 border-t border-slate-200 p-4 sm:p-5">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-700">El documento usa el método de diagramación por precedencia (PDM). Los nodos representan actividades o fases y las flechas indican relaciones lógicas de programación.</p>
          <dl className="grid gap-4 sm:grid-cols-2">{document.legend.map((relation) => <div key={relation.code} className="rounded-lg border border-slate-200 bg-slate-50 p-4"><dt className="font-bold text-slate-900"><span className="mr-2 text-blue-700">{relation.code}</span>{relation.name}</dt><dd className="mt-2 text-sm leading-relaxed text-slate-600">{relation.description}</dd></div>)}</dl>
          <h3 className="text-base font-bold text-slate-900">Lectura conjunta con el cronograma</h3>
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{document.reviewPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          <div className="flex flex-wrap gap-2"><a href="#cronograma-proyecto" className={actionClass}>Consultar el Gantt</a><a href="#estimacion-costos" className={actionClass}>Consultar el presupuesto por fase</a></div>
        </div>
      </details>

      <nav aria-label="Diapositivas del documento EDT" className="flex flex-wrap gap-2">
        {document.slides.map((slide) => (
          <a key={slide.number} href={`#diagrama-red-${String(slide.number).padStart(2, "0")}`} className={actionClass}>
            <span className="font-bold text-blue-700">{String(slide.number).padStart(2, "0")}</span>{slide.label}
          </a>
        ))}
      </nav>

      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">Las imágenes y las listas de actividades se extraen del PDF. Los comentarios explican su aplicación al proyecto de Guido. Cada página puede guardarse por separado como imagen o PDF.</p>

      <div className="space-y-10">
        {document.slides.map((slide) => {
          const page = assets.pages.find((item) => item.number === slide.number)!;
          const id = `diagrama-red-${String(slide.number).padStart(2, "0")}`;
          return (
            <section key={slide.number} id={id} aria-labelledby={`${id}-titulo`} className="min-w-0 scroll-mt-24 space-y-4 border-t border-slate-200 pt-6">
              <header className="flex items-start gap-3 sm:gap-4">
                <span className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 px-3 font-bold text-blue-700 tabular-nums" aria-hidden="true">{String(slide.number).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Diapositiva {slide.number} de {assets.pageCount}{page.activityCount ? ` · ${page.activityCount} actividades` : " · Vista general"}</p>
                  <h3 id={`${id}-titulo`} className="mt-1 text-balance text-xl font-bold text-slate-900 sm:text-2xl">{slide.title}</h3>
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">{slide.summary}</p>
                </div>
              </header>

              <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <a href={page.src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar la diapositiva ${slide.number}: ${slide.title}. Abre la imagen completa en otra pestaña.`} className="block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-blue-600">
                  <Image src={page.src} width={page.width} height={page.height} alt={`Diapositiva ${slide.number} del PDF: ${slide.title}. Diagrama de precedencias; descripción y actividades disponibles debajo de la imagen.`} sizes="(min-width: 1536px) 1152px, (min-width: 1024px) calc(100vw - 400px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)" loading="lazy" className="block h-auto w-full object-contain" />
                </a>
                <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
                  <p className="text-sm leading-relaxed text-slate-600">Página {slide.number} del documento original. Abre la imagen completa para leer los códigos y las flechas.</p>
                  <div className="flex flex-wrap gap-2">
                    <a className={actionClass} href={page.src} target="_blank" rel="noopener noreferrer"><i className="fas fa-expand" aria-hidden="true"></i>Ampliar<span className="sr-only"> diapositiva {slide.number} (abre en otra pestaña)</span></a>
                    <a className={actionClass} href={page.src} download aria-label={`Descargar diapositiva ${slide.number} como imagen PNG`}><i className="fas fa-image" aria-hidden="true"></i>Imagen PNG</a>
                    <a className={actionClass} href={page.pdfUrl} download aria-label={`Descargar diapositiva ${slide.number} como PDF individual`}><i className="fas fa-file-pdf" aria-hidden="true"></i>PDF de esta lámina</a>
                  </div>
                </figcaption>
              </figure>

              <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                <summary className={summaryClass}><span>Ver análisis{page.activityCount ? ` y las ${page.activityCount} actividades` : " de la vista general"}</span><i className="fas fa-chevron-down shrink-0 text-xs text-blue-700 group-open:rotate-180" aria-hidden="true"></i></summary>
                <div className="space-y-6 border-t border-slate-200 p-4 sm:p-5">
                  <div className="grid gap-6 xl:grid-cols-2">
                    <div><h4 className="font-bold text-slate-900">Contenido de la lámina</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{slide.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul></div>
                    <div><h4 className="font-bold text-slate-900">Relaciones y dependencias</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">{slide.relations.map((relation) => <li key={relation}>{relation}</li>)}</ul></div>
                  </div>
                  <p className="max-w-3xl border-l-2 border-teal-300 pl-4 text-sm leading-relaxed text-slate-700"><strong>Aplicación a Guido:</strong> {slide.application}</p>
                  {page.externalPredecessors.length > 0 && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                      <h4 className="font-bold text-slate-900">Entradas desde otras fases</h4>
                      <ul className="mt-3 grid gap-3 text-sm leading-relaxed sm:grid-cols-2">{page.externalPredecessors.map((node) => <li key={node.code}><span className="block font-mono text-xs font-bold text-amber-900">{node.code}</span><span className="text-slate-700">{node.label}</span></li>)}</ul>
                    </div>
                  )}
                  {page.activities.length > 0 && (
                    <div>
                      <h4 className="font-bold text-slate-900">Actividades extraídas del PDF</h4>
                      <ul className="mt-3 grid gap-x-6 gap-y-3 text-sm leading-relaxed sm:grid-cols-2">{page.activities.map((activity) => <li key={activity.code} className="border-l-2 border-slate-200 pl-3"><span className="block font-mono text-xs font-bold text-blue-800">{activity.code}</span><span className="text-slate-700">{activity.label}</span></li>)}</ul>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <a href={page.textUrl} download className={actionClass}>Descargar texto de la lámina</a>
                    {page.phase && <a href={`#gantt-fase-${page.phase.replace(".", "-")}`} className={actionClass}>Ver fase {page.phase} en el Gantt</a>}
                    <a href={`${assets.sourceUrl}#page=${page.number}`} target="_blank" rel="noopener noreferrer" className={actionClass}>Abrir página en el PDF original<span className="sr-only"> (abre en otra pestaña)</span></a>
                  </div>
                </div>
              </details>
            </section>
          );
        })}
      </div>
    </section>
  );
}
