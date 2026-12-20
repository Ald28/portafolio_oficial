import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { socialLinks } from "../data/socialLinks";
import miFoto from "../assets/images/aldo-portrait.png";
import miCV from "../assets/pdf/SANCHEZ PICHIHUA ALDO.pdf";

const icons = { github: Github, linkedin: Linkedin, email: Mail };

const Hero = () => (
  <section id="home" className="portfolio-hero">
    <div className="hero-layout">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">Portafolio profesional</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hola, soy <span className="text-emerald-400">Aldo Sánchez</span></h1>
        <p className="mt-2 text-2xl text-slate-200 sm:text-3xl">Desarrollador Full Stack</p>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">Especializado en Laravel y React. Diseño aplicaciones web, APIs y automatizaciones confiables, con foco en el negocio, la experiencia de usuario y el mantenimiento a largo plazo.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">Ver proyectos <ArrowRight size={17} /></a>
          <a href={miCV} download="Aldo_Sanchez_CV.pdf" className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"><Download size={17} /> Descargar CV</a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-6 "><div className="flex items-center gap-2 text-sm text-slate-400"><MapPin size={16} /> Lima, Perú</div><div className="flex items-center gap-4">{socialLinks.map((item) => { const Icon = icons[item.name]; return <a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={item.name} className="text-slate-400 transition hover:text-emerald-400"><Icon size={19} /></a>; })}</div></div>
      </div>
      <div className="hero-portrait">
        <img src={miFoto} alt="Retrato de Aldo Sánchez" width="302" height="303" className="h-auto w-full rounded-full" />
      </div>
    </div>
  </section>
);
export default Hero;
