import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { socialLinks } from "../data/socialLinks";
import miFoto from "../assets/images/aldo_img.jpg";
import miCV from "../assets/pdf/SANCHEZ PICHIHUA ALDO.pdf";

const icons = { github: Github, linkedin: Linkedin, email: Mail };

const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-white pt-[72px]">
    <div className="absolute inset-y-0 right-0 hidden w-[34%] bg-slate-50 lg:block" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-8 pt-9 sm:px-6 sm:py-12 lg:gap-12 lg:grid-cols-[1.2fr_.8fr] lg:px-10">
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Disponible para nuevas oportunidades</div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">Desarrollador Full Stack · Lima, Perú</p>
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-6xl xl:text-7xl">Desarrollo software que convierte procesos en soluciones.</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Especializado en Laravel y React. Diseño aplicaciones web, APIs y automatizaciones confiables, con foco en el negocio, la experiencia de usuario y el mantenimiento a largo plazo.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">Ver proyectos <ArrowRight size={17} /></a>
          <a href={miCV} download="Aldo_Sanchez_CV.pdf" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-500"><Download size={17} /> Descargar CV</a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6"><div className="flex items-center gap-2 text-sm text-slate-500"><MapPin size={16} /> Lima, Perú</div><div className="flex items-center gap-4">{socialLinks.map((item) => { const Icon = icons[item.name]; return <a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={item.name} className="text-slate-500 transition hover:text-blue-700"><Icon size={19} /></a>; })}</div></div>
      </div>
      <div className="relative mx-auto w-full max-w-xs lg:max-w-md">
        <div className="absolute hidden sm:block -left-5 -top-5 h-full w-full rounded-xl border border-slate-200" />
        <img src={miFoto} alt="Aldo Sánchez, desarrollador full stack" className="relative aspect-[4/5] w-full rounded-xl object-cover object-top grayscale-[15%] shadow-2xl shadow-slate-900/15" />
        <div className="relative -mt-4 mx-3 lg:absolute lg:-bottom-4 lg:left-0 lg:right-4 rounded-lg border border-slate-200 bg-white p-5 shadow-xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Stack principal</p><p className="mt-1 font-semibold text-slate-900">Laravel · React · PHP · JavaScript</p></div>
      </div>
    </div>
  </section>
);
export default Hero;
