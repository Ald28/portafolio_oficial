import { useState } from "react";
import { Send } from "lucide-react";
import emailjs from "emailjs-com";

const fieldClass = "mt-2 w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white sm:text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const sendEmail = (event) => {
    event.preventDefault(); setLoading(true); setStatus(null);
    const form = event.currentTarget;
    emailjs.sendForm("service_bc0nwbu", "template_qrnnarj", form, "aRVg1UHsQK_C2qO6n")
      .then(() => { setStatus({ type: "success", message: "Mensaje enviado correctamente. Te responderé pronto." }); form.reset(); }, () => setStatus({ type: "error", message: "No se pudo enviar el mensaje. Intenta nuevamente o escríbeme por correo." }))
      .finally(() => setLoading(false));
  };
  return (
    <form onSubmit={sendEmail} className="w-full min-w-0 self-start rounded-xl border border-slate-800 bg-slate-900/60 p-4 sm:p-6 lg:p-8">
      <div className="grid gap-4 sm:grid-cols-2"><label className="min-w-0 text-sm font-medium text-slate-300">Nombre<input type="text" name="name" required autoComplete="name" className={fieldClass} placeholder="Tu nombre" /></label><label className="min-w-0 text-sm font-medium text-slate-300">Correo<input type="email" name="email" required autoComplete="email" className={fieldClass} placeholder="tu@email.com" /></label></div>
      <label className="mt-6 block text-sm font-medium text-slate-300">Mensaje<textarea rows="6" name="message" required className={`${fieldClass} resize-none`} placeholder="Cuéntame sobre la oportunidad o proyecto..." /></label>
      {status && <p role="status" className={`mt-5 text-sm ${status.type === "success" ? "text-emerald-400" : "text-red-400"}`}>{status.message}</p>}
      <button type="submit" disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black disabled:cursor-not-allowed disabled:opacity-50">{loading ? "Enviando..." : "Enviar mensaje"}<Send size={16} /></button>
    </form>
  );
};
export default ContactForm;
