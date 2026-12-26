import { useState } from "react";
import { projectsData } from "../data/projects";
import { ArrowUpRight, Download, Github, LayoutGrid, List } from "lucide-react";

const views = [
  { id: "grid", label: "Cuadrícula", icon: <LayoutGrid size={16} aria-hidden="true" /> },
  { id: "list", label: "Lista", icon: <List size={16} aria-hidden="true" /> },
];

const Projects = () => {
  const [filter, setFilter] = useState("Todos");
  const [view, setView] = useState("grid");
  const [animateCards, setAnimateCards] = useState(false);
  const isList = view === "list";
  const categories = ["Todos", "Empresa", "Freelance", "Personales"];
  const filteredProjects = filter === "Todos" ? projectsData : projectsData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="px-4 py-8 sm:px-6 lg:py-10 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">Trabajo seleccionado</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Proyectos seleccionados</h2></div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Categoría de proyectos" className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => {
                  if (filter === category) return;
                  setAnimateCards(true);
                  setFilter(category);
                }}
                className={`rounded-md border px-4 py-2 text-sm font-semibold transition ${filter === category ? "border-emerald-300 bg-emerald-300 text-slate-950" : "border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Vista de proyectos" className="inline-flex gap-1 rounded-lg border border-slate-700 p-1">
            {views.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => {
                  if (view === id) return;
                  setAnimateCards(true);
                  setView(id);
                }}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400 ${view === id ? "bg-emerald-300 text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>
        </div>
        <div key={`${filter}-${view}`} className={`mt-5 grid gap-4 ${isList ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}>
          {filteredProjects.map((project, index) => <article
            key={project.id}
            style={animateCards ? { animationDelay: `${Math.min(index, 6) * 38}ms` } : undefined}
            className={`flex flex-col rounded-lg border border-slate-800 bg-slate-900/60 transition hover:border-slate-600 ${isList ? "p-5 sm:p-6" : "p-5 sm:p-6 hover:-translate-y-1"} ${animateCards ? "project-card-swirl" : ""}`}
          >
            <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-400">{project.category}</span><span className="tabular-nums text-sm text-slate-400">0{index + 1}</span></div>
            <h3 className={`text-2xl font-bold tracking-tight ${isList ? "mt-3" : "mt-4"}`}>{project.title}</h3><p className={`text-sm leading-6 text-slate-400 ${isList ? "mt-2" : "mt-4"}`}>{project.description}</p>
            {(project.role || project.impact) && <div className="mt-5 border-l-2 border-emerald-500 pl-4 text-sm">{project.role && <p className="text-slate-300"><span className="text-slate-400">Rol:</span> {project.role}</p>}{project.impact && <p className="mt-1 font-medium text-white">{project.impact}</p>}</div>}
            <div className="mt-auto pt-5">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400">
                {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <ProjectLinks project={project} />
            </div>
          </article>)}</div>
      </div>
    </section>
  );
};
function ProjectLinks({ project }) {
  const links = [
    { url: project.demo, label: "Ver proyecto" },
    { url: project.demo1, label: "Demo administrador" },
    { url: project.demo2, label: "Demo psicólogo" },
    { url: project.demo3, label: "Descargar app móvil", isDownload: true },
    { url: project.code, label: "Código", isCode: true },
  ].filter(({ url }) => url && url !== "#");

  if (!links.length) return null;

  return (
    <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-800 pt-5">
      {links.map(({ url, label, isCode, isDownload }) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" className={`flex items-center gap-1.5 text-sm font-semibold ${isCode ? "text-slate-400 hover:text-white" : "text-white hover:text-emerald-400"}`}>
          {isCode && <Github size={15} aria-hidden="true" />}
          {isDownload && <Download size={16} aria-hidden="true" />}
          {label}
          {!isCode && !isDownload && <ArrowUpRight size={16} aria-hidden="true" />}
        </a>
      ))}
    </div>
  );
}

export default Projects;
