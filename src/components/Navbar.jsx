import { useState } from "react";
import { Award, BriefcaseBusiness, Code2, Folder, Mail, Menu, UserRound, X } from "lucide-react";
import { navLinks } from "../data/navLinks";
import brandLogo from "../assets/logo_a.png";

const icons = {
  "#home": UserRound,
  "#projects": Folder,
  "#skills": Code2,
  "#experiencia": BriefcaseBusiness,
  "#education": Award,
  "#contact": Mail,
};

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="portfolio-sidebar">
      <div className="sidebar-brand">
        <a href="#home" onClick={() => { setOpen(false); }}><img src={brandLogo} alt="" className="h-9 w-9 shrink-0 object-contain" /> Aldo Sánchez</a>
        <button type="button" className="sidebar-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="portfolio-navigation">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav id="portfolio-navigation" className={open ? "sidebar-nav is-open" : "sidebar-nav"} aria-label="Navegación principal">
        {navLinks.map(({ href, label }) => {
          const Icon = icons[href];
          return (
            <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => { setOpen(false); }}>
              <Icon size={17} aria-hidden="true" /> {label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
