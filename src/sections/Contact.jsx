import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => (
  <section id="contact" className="px-4 py-8 sm:px-6 lg:py-10 text-white lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="grid items-start gap-6 lg:gap-10 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  </section>
);
export default Contact;
