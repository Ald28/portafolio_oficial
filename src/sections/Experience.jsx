import { BriefcaseBusiness } from "lucide-react";
import { experience } from "../data/experience";

const Experience = () => (
  <section id="experiencia" className="bg-slate-50 px-4 py-12 sm:px-6 lg:py-16 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="grid gap-7 lg:gap-10 lg:grid-cols-[.65fr_1.35fr]"><div className="lg:sticky lg:top-28 lg:self-start"><p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Trayectoria</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Experiencia profesional.</h2><p className="mt-5 max-w-md text-lg leading-8 text-slate-600">Experiencia práctica construyendo, manteniendo y desplegando soluciones en entornos reales.</p></div>
      <div className="border-t border-slate-300">{experience.map((item) => <article key={`${item.company}-${item.date}`} className="grid gap-5 border-b border-slate-300 py-6 sm:grid-cols-[180px_1fr]"><div><p className="text-sm font-bold text-blue-700">{item.date}</p><p className="mt-2 text-sm leading-5 text-slate-500">{item.company}</p></div><div><div className="flex items-center gap-3"><BriefcaseBusiness size={20} className="text-slate-400" /><h3 className="text-xl font-bold text-slate-900">{item.title}</h3></div><ul className="mt-5 space-y-3">{item.items.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-blue-700" />{point}</li>)}</ul></div></article>)}</div>
    </div>
  </div></section>
);
export default Experience;
