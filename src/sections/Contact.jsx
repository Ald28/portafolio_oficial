import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => (
  <section id="contact" className="bg-slate-950 px-4 py-12 sm:px-6 lg:py-16 text-white lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  </section>
);
export default Contact;
