import React from "react";
import { Code2, ServerCog, Workflow } from "lucide-react";
const strengths = [
  { icon: Code2, title: "Desarrollo de producto", text: "Aplicaciones web y APIs pensadas para resolver necesidades reales del negocio." },
  { icon: Workflow, title: "Automatización", text: "Procesos más eficientes mediante integraciones y herramientas a medida." },
  { icon: ServerCog, title: "Visión integral", text: "Experiencia en desarrollo, soporte TI, servidores y despliegues en producción." },
];
const About = () => (
  <section id="about" className="px-4 pb-8 pt-5 sm:px-6 lg:pb-10 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="max-w-4xl space-y-3 leading-7 text-slate-400"><p>Soy egresado y Bachiller de la carrera en Diseño y Desarrollo de Software en TECSUP y estudiante de Ingeniería de Sistemas en la UPC. Desarrollo soluciones digitales que simplifican operaciones, conectan información y ayudan a los equipos a trabajar mejor.</p><p>Mi experiencia combina desarrollo full stack, automatización y soporte de infraestructura. Esa perspectiva me permite construir soluciones técnicamente sólidas y alineadas con el entorno donde realmente serán utilizadas.</p></div>
    <div className="mt-5 grid border-y border-slate-800 md:grid-cols-3">{strengths.map(({ icon, title, text }, index) => <article key={title} className={`py-5 md:px-6 ${index > 0 ? "border-t border-slate-800 md:border-l md:border-t-0" : ""}`}>{React.createElement(icon, { size: 24, className: "mb-5 text-emerald-400", strokeWidth: 1.8 })}<h3 className="text-lg font-bold text-slate-100">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></article>)}</div>
  </div></section>
);
export default About;
