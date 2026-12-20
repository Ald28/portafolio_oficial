import { Fragment, useEffect, useSyncExternalStore } from "react";
import MainLayout from "./layouts/MainLayout";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Education from "./sections/Education";

const sections = new Map([
  ["#projects", <Projects />],
  ["#skills", <Skills />],
  ["#experiencia", <Experience />],
  ["#education", <Education />],
  ["#contact", <Contact />],
]);

const phoneViewport = window.matchMedia("(max-width: 639px)");

function subscribeViewport(listener) {
  phoneViewport.addEventListener("change", listener);
  return () => phoneViewport.removeEventListener("change", listener);
}

function isPhoneViewport() {
  return phoneViewport.matches;
}

function subscribe(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function getSection() {
  const hash = window.location.hash;
  return sections.has(hash) ? hash : "#home";
}

export default function App() {
  const section = useSyncExternalStore(subscribe, getSection);
  const isPhone = useSyncExternalStore(subscribeViewport, isPhoneViewport);

  useEffect(() => {
    if (isPhone && section !== "#home") {
      document.getElementById(section.slice(1))?.scrollIntoView({ block: "start" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [section, isPhone]);

  return (
    <MainLayout activeSection={section}>
      {(isPhone || section === "#home") && <><Hero /><About /></>}
      {isPhone
        ? Array.from(sections, ([id, content]) => <Fragment key={id}>{content}</Fragment>)
        : sections.get(section)}
    </MainLayout>
  );
}
