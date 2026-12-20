import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Code2, Database, Server, Wrench } from "lucide-react";
import { skillsData } from "../data/skills";

const groups = [
  { key: "frontend", title: "Frontend", icon: Code2 },
  { key: "backend", title: "Backend", icon: Server },
  { key: "database", title: "Bases de datos", icon: Database },
  { key: "tools", title: "Herramientas", icon: Wrench },
];

const Skills = () => {
  const [active, setActive] = useState(0);

  return (
  <section id="skills" className="px-4 py-8 sm:px-6 lg:py-10 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">Capacidades técnicas</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Habilidades técnicas</h2>
      <div id="skill-cards" className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-[#263331] sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ key, title, icon }, index) => <article key={key} className={`bg-[#172021] p-5 ${index === active ? "" : "hidden sm:block"}`}>{React.createElement(icon, { size: 24, className: "text-emerald-400", strokeWidth: 1.8 })}<h3 className="mt-3 text-lg font-bold text-slate-100">{title}</h3><div className="mt-3 flex flex-wrap gap-2">{skillsData[key].map((skill) => <span key={skill} className="rounded border border-slate-800 bg-[#172021] px-2.5 py-1.5 text-xs font-medium text-slate-400">{skill}</span>)}</div></article>)}
      </div>
      <div className="mt-3 flex items-center justify-center gap-4 sm:hidden">
        <button type="button" aria-label="Habilidad anterior" aria-controls="skill-cards" disabled={active === 0} onClick={() => setActive(active - 1)} className="rounded-md border border-slate-700 p-2 disabled:opacity-40">
          <ChevronLeft aria-hidden="true" />
        </button>
        <span aria-live="polite" className="text-sm tabular-nums text-slate-400">{active + 1} / {groups.length}</span>
        <button type="button" aria-label="Siguiente habilidad" aria-controls="skill-cards" disabled={active === groups.length - 1} onClick={() => setActive(active + 1)} className="rounded-md border border-slate-700 p-2 disabled:opacity-40">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
  );
};
export default Skills;
