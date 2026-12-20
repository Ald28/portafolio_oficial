import React from "react";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { skillsData } from "../data/skills";

const groups = [
  { key: "frontend", title: "Frontend", icon: Code2 },
  { key: "backend", title: "Backend", icon: Server },
  { key: "database", title: "Bases de datos", icon: Database },
  { key: "tools", title: "Herramientas", icon: Wrench },
];

const Skills = () => (
  <section id="skills" className="bg-white px-4 py-12 sm:px-6 lg:py-16 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Capacidades técnicas</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Herramientas para construir de principio a fin.</h2><p className="mt-5 text-lg leading-8 text-slate-600">Un stack versátil para transformar una necesidad en una solución desplegada, mantenible y lista para crecer.</p></div>
      <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ key, title, icon }) => <article key={key} className="bg-white p-5">{React.createElement(icon, { size: 24, className: "text-blue-700", strokeWidth: 1.8 })}<h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3><div className="mt-5 flex flex-wrap gap-2">{skillsData[key].map((skill) => <span key={skill} className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600">{skill}</span>)}</div></article>)}
      </div>
    </div>
  </section>
);
export default Skills;
