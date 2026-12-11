'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { fieldEvidence, type FieldEvidenceGroup, type FieldPhoto } from '../data/field-evidence';
import styles from './FieldEvidence.module.css';

const focusStyle = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600';

export function FieldEvidenceIndex() {
  const groups = Object.values(fieldEvidence);
  const photoCount = groups.reduce((count, group) => count + group.photos.length, 0);

  return (
    <nav id="evidencias-campo" aria-labelledby="evidencias-campo-titulo" className="scroll-mt-24 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-blue-700">Recorrido fotográfico · Inversiones Guido</p>
          <h3 id="evidencias-campo-titulo" className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Las evidencias, junto a su contexto</h3>
        </div>
        <span className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-sm font-semibold text-blue-800">{photoCount} fotografías</span>
      </div>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">Explora las fotografías del recorrido desde el tema que quieras revisar. Cada grupo acompaña la sección relacionada del blog.</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <li key={group.id} className="min-w-0">
            <a href={`#${group.id}`} className={`flex h-full min-h-14 items-center justify-between gap-4 rounded-lg border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 ${focusStyle}`}>
              <span>{group.label}</span>
              <span className="shrink-0 text-sm font-normal text-slate-500">{group.photos.length} {group.photos.length === 1 ? 'foto' : 'fotos'}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function FieldEvidence({ group, headingLevel = 3 }: { group: FieldEvidenceGroup; headingLevel?: 3 | 4 }) {
  const evidence = fieldEvidence[group];
  const Heading = headingLevel === 4 ? 'h4' : 'h3';
  const PhotoHeading = headingLevel === 4 ? 'h5' : 'h4';
  const [activePhoto, setActivePhoto] = useState<FieldPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `${evidence.id}-titulo`;
  const dialogTitleId = `${evidence.id}-visor-titulo`;
  const dialogDescriptionId = `${evidence.id}-visor-descripcion`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activePhoto && dialog && !dialog.open) dialog.showModal();
    if (!activePhoto && dialog?.open) dialog.close();
  }, [activePhoto]);

  return (
    <section id={evidence.id} aria-labelledby={titleId} className={`${styles.section} space-y-5`}>
      <header className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold text-blue-700"><i className="fas fa-camera" aria-hidden="true" />{evidence.label}</p>
        <Heading id={titleId} className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{evidence.title}</Heading>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{evidence.description}</p>
      </header>

      <div className={`${styles.gallery} ${group === 'almacen' ? styles.panoramas : ''} ${group === 'visita' ? styles.visit : ''}`}>
        {evidence.photos.map((photo) => (
          <figure key={photo.src} className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <button type="button" onClick={() => setActivePhoto(photo)} aria-label={`Ampliar fotografía: ${photo.title}`} className={`${styles.photoButton} group ${focusStyle}`}>
              <span className={`${styles.photoFrame} ${photo.width > photo.height ? styles.landscape : ''}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 40vw" className="object-contain" />
              </span>
              <span className="flex min-h-11 items-center justify-center gap-2 border-y border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-blue-700 transition-colors group-hover:bg-blue-50"><i className="fas fa-expand" aria-hidden="true" />Ampliar fotografía</span>
            </button>
            <figcaption className="space-y-2 p-5">
              <PhotoHeading className="text-lg font-bold leading-snug text-slate-900">{photo.title}</PhotoHeading>
              <p className="text-base leading-relaxed text-slate-600">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <aside aria-label="Relación de las fotografías con el proyecto" className="rounded-r-lg border-l-2 border-blue-400 bg-blue-50/60 px-4 py-4 text-base leading-relaxed text-slate-700 sm:px-5">
        <p className="mb-1 font-semibold text-blue-900">Relación con el proyecto</p>
        <p>{evidence.connection}</p>
      </aside>

      <dialog ref={dialogRef} aria-labelledby={dialogTitleId} aria-describedby={dialogDescriptionId} onCancel={() => setActivePhoto(null)} onClose={() => setActivePhoto(null)} onClick={(event) => { if (event.target === event.currentTarget) setActivePhoto(null); }} className={styles.dialog}>
        {activePhoto && (
          <>
            <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-4 sm:px-6">
              <div className="min-w-0"><p className="text-sm font-semibold text-blue-700">{evidence.label}</p><h2 id={dialogTitleId} className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">{activePhoto.title}</h2></div>
              <button type="button" onClick={() => setActivePhoto(null)} aria-label="Cerrar fotografía" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 ${focusStyle}`}><i className="fas fa-xmark text-xl" aria-hidden="true" /></button>
            </header>
            <div className={styles.dialogImage}><Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="95vw" loading="eager" className="object-contain" /></div>
            <div className="space-y-3 p-4 sm:px-6">
              <p id={dialogDescriptionId} className="text-base leading-relaxed text-slate-700">{activePhoto.caption}</p>
              <a href={activePhoto.src} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-blue-700 underline underline-offset-4 ${focusStyle}`}>Abrir archivo original<span className="sr-only"> (otra pestaña)</span></a>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
