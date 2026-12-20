import { useEffect, useState } from "react";
import { navLinks } from "../data/navLinks";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const closeMenu = () => setOpen(false); window.addEventListener("resize", closeMenu); return () => window.removeEventListener("resize", closeMenu); }, []);
  const handleSmoothScroll = (event, href) => { event.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" }); setOpen(false); };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10" aria-label="Navegación principal">
        <a href="#home" onClick={(e) => handleSmoothScroll(e, "#home")} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-slate-900 text-sm font-bold text-white">AS</span>
          <span className="leading-tight"><span className="block text-sm font-bold text-slate-900">Aldo Sánchez</span><span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Software Developer</span></span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">{navLinks.map((link) => <li key={link.href}><a href={link.href} onClick={(e) => handleSmoothScroll(e, link.href)} className="text-sm font-medium text-slate-600 transition hover:text-slate-950">{link.label}</a></li>)}</ul>
        <button className="rounded-md p-2 text-slate-800 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      </nav>
      {open && <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-2 lg:hidden"><ul className="space-y-1">{navLinks.map((link) => <li key={link.href}><a href={link.href} onClick={(e) => handleSmoothScroll(e, link.href)} className="block rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100">{link.label}</a></li>)}</ul></div>}
    </header>
  );
}
