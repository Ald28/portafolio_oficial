import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => (
  <section id="contact" className="bg-slate-950 px-6 py-24 text-white lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  </section>
);
export default Contact;
