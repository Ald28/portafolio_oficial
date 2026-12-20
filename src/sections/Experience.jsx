import { BriefcaseBusiness } from "lucide-react";
import { experience } from "../data/experience";

const Experience = () => (
  <section id="experiencia" className="px-4 py-8 sm:px-6 lg:py-10 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="grid gap-7 lg:gap-10 lg:grid-cols-[.65fr_1.35fr]"><div className="lg:sticky lg:top-28 lg:self-start"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">Trayectoria</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">Experiencia profesional.</h2><p className="mt-5 max-w-md text-lg leading-8 text-slate-400">Experiencia práctica construyendo, manteniendo y desplegando soluciones en entornos reales.</p></div>
      <div className="border-t border-slate-700">{experience.map((item) => <article key={`${item.company}-${item.date}`} className="grid gap-5 border-b border-slate-700 py-6 sm:grid-cols-[180px_1fr]"><div><p className="text-sm font-bold text-emerald-400">{item.date}</p><p className="mt-2 text-sm leading-5 text-slate-400">{item.company}</p></div><div><div className="flex items-center gap-3"><BriefcaseBusiness size={20} className="text-slate-400" /><h3 className="text-xl font-bold text-slate-100">{item.title}</h3></div><ul className="mt-5 space-y-3">{item.items.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-400"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />{point}</li>)}</ul></div></article>)}</div>
    </div>
  </div></section>
);
export default Experience;
