import React, { useEffect, useState } from "react";
import { Award, ExternalLink, GraduationCap, X } from "lucide-react";
import { certificates } from "../data/certificates";

const Education = () => {
  const [selected, setSelected] = useState(null);
  const documentUrl = selected && `${import.meta.env.BASE_URL}certificates/${selected.file}`;

  useEffect(() => {
    if (!selected) return undefined;
    const handleEscape = (event) => event.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selected]);

  return (
    <section id="education" className="px-4 py-8 sm:px-6 lg:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">Formación</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Educación y certificaciones.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">Selecciona una acreditación para ver el documento.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {certificates.map((item, index) => {
            const icon = index < 2 ? GraduationCap : Award;
            return (
              <button type="button" key={`${item.title}-${item.year}`} onClick={() => setSelected(item)} className="group flex w-full gap-3 rounded-lg border border-slate-800 p-4 sm:gap-5 sm:p-5 text-left transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-900/5 focus-visible:ring-2 focus-visible:ring-blue-600" aria-label={`Ver documento de ${item.title}`}>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-slate-800 text-emerald-400 transition group-hover:bg-slate-800">{React.createElement(icon, { size: 22 })}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{item.detail || "Certificación"}</p>
                  <h3 className="mt-2 font-bold text-slate-100">{item.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 opacity-70 transition group-hover:opacity-100">Ver documento <ExternalLink size={14} /></span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="document-title" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-5xl overflow-y-auto rounded-xl bg-slate-900 shadow-2xl">
            <button type="button" onClick={() => setSelected(null)} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-slate-950/80 text-white transition hover:bg-slate-950" aria-label="Cerrar documento"><X size={20} /></button>
            <div className="border-b border-slate-800 p-4 pr-16">
              <h3 id="document-title" className="text-xl font-bold text-white">{selected.title}</h3>
              <a href={documentUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                Abrir documento <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="bg-slate-800 p-3 sm:p-6">
              {selected.file.endsWith(".pdf") ? (
                <object data={documentUrl} type="application/pdf" aria-label={selected.title} className="h-[65dvh] w-full rounded-md">
                  <p className="p-4 text-slate-200">Usa «Abrir documento» para ver el PDF en otra pestaña.</p>
                </object>
              ) : (
                <img src={documentUrl} alt={selected.title} className="mx-auto max-h-[65dvh] w-full rounded-md object-contain" />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
