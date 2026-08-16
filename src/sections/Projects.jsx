import { useState } from "react";
import { projectsData } from "../data/projects";
import { ArrowUpRight, Github } from "lucide-react";

const Projects = () => {
  const [filter, setFilter] = useState("Todos");
  const categories = ["Todos", "Empresa", "Freelance", "Personales"];
  const filteredProjects = filter === "Todos" ? projectsData : projectsData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="bg-slate-950 px-6 py-24 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-400">Trabajo seleccionado</p><h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Proyectos que generan valor.</h2><p className="mt-5 text-lg leading-8 text-slate-400">Una selección de soluciones empresariales, trabajos freelance y proyectos de desarrollo personal.</p></div><div className="flex flex-wrap gap-2">{categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={`rounded-md px-4 py-2 text-sm font-semibold transition ${filter === category ? "bg-white text-slate-950" : "border border-slate-700 text-slate-300 hover:border-slate-500"}`}>{category}</button>)}</div></div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filteredProjects.map((project, index) => <article key={project.id} className="group flex min-h-[340px] flex-col rounded-lg border border-slate-800 bg-slate-900/60 p-7 transition hover:-translate-y-1 hover:border-slate-600">
          <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-400">{project.category}</span><span className="font-mono text-sm text-slate-600">0{index + 1}</span></div>
          <h3 className="mt-8 text-2xl font-bold tracking-tight">{project.title}</h3><p className="mt-4 text-sm leading-6 text-slate-400">{project.description}</p>
          {(project.role || project.impact) && <div className="mt-5 border-l-2 border-blue-600 pl-4 text-sm">{project.role && <p className="text-slate-300"><span className="text-slate-500">Rol:</span> {project.role}</p>}{project.impact && <p className="mt-1 font-medium text-white">{project.impact}</p>}</div>}
          <div className="mt-auto pt-7"><div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>{(project.demo && project.demo !== "#" || project.code && project.code !== "#") && <div className="mt-5 flex gap-4 border-t border-slate-800 pt-5">{project.demo && project.demo !== "#" && <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-400">Ver proyecto <ArrowUpRight size={16} /></a>}{project.code && project.code !== "#" && <a href={project.code} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white"><Github size={15} /> Código</a>}</div>}</div>
        </article>)}</div>
      </div>
    </section>
  );
};
export default Projects;
