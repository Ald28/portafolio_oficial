import { Mail, MapPin, Phone } from "lucide-react";
import ContactItem from "./ContactItem";

const ContactInfo = () => (
  <div>
    <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">Contacto</p>
    <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">¿Construimos algo valioso?</h2>
    <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">Estoy disponible para oportunidades como desarrollador web, backend o full stack, y para proyectos de automatización y APIs.</p>
    <div className="mt-9 space-y-5">
      <ContactItem icon={Mail} title="Correo" content="aldopichihua123@gmail.com" href="mailto:aldopichihua123@gmail.com" />
      <ContactItem icon={Phone} title="Teléfono" content="+51 910 524 480" href="tel:+51910524480" />
      <ContactItem icon={MapPin} title="Ubicación" content="Lima, Perú" />
    </div>
  </div>
);
export default ContactInfo;
