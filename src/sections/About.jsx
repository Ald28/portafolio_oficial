import React from "react";
import { Code2, ServerCog, Workflow } from "lucide-react";
const strengths = [
  { icon: Code2, title: "Desarrollo de producto", text: "Aplicaciones web y APIs pensadas para resolver necesidades reales del negocio." },
  { icon: Workflow, title: "Automatización", text: "Procesos más eficientes mediante integraciones y herramientas a medida." },
  { icon: ServerCog, title: "Visión integral", text: "Experiencia en desarrollo, soporte TI, servidores y despliegues en producción." },
];
const About = () => (
  <section id="about" className="bg-slate-50 px-4 py-12 sm:px-6 lg:py-16 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="grid gap-6 lg:gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Perfil profesional</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Tecnología con criterio de negocio.</h2></div><div className="max-w-3xl text-lg leading-8 text-slate-600"><p>Soy egresado de Diseño y Desarrollo de Software en TECSUP y estudiante de Ingeniería de Sistemas en la UPC. Desarrollo soluciones digitales que simplifican operaciones, conectan información y ayudan a los equipos a trabajar mejor.</p><p className="mt-5">Mi experiencia combina desarrollo full stack, automatización y soporte de infraestructura. Esa perspectiva me permite construir soluciones técnicamente sólidas y alineadas con el entorno donde realmente serán utilizadas.</p></div></div>
    <div className="mt-8 grid border-y border-slate-200 md:grid-cols-3">{strengths.map(({ icon, title, text }, index) => <article key={title} className={`py-5 md:px-6 ${index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0" : ""}`}>{React.createElement(icon, { size: 24, className: "mb-5 text-blue-700", strokeWidth: 1.8 })}<h3 className="text-lg font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
  </div></section>
);
export default About;
