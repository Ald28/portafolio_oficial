import { Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "../data/socialLinks";
const icons = { github: Github, linkedin: Linkedin, email: Mail };
const Footer = () => (
  <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-slate-400 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row"><p className="text-sm">© {new Date().getFullYear()} Aldo Sánchez. Desarrollo con propósito.</p><div className="flex gap-4">{socialLinks.map((item) => { const Icon = icons[item.name]; return <a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={item.name} className="transition hover:text-white"><Icon size={18} /></a>; })}</div></div></footer>
);
export default Footer;
