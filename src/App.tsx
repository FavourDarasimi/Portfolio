import { useEffect, useRef, useState } from "react";

import NavBar from "./components/NavBar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { Toaster } from "sonner";
import Snowfall from "./components/Snowfall";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  const navRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDarkMode ? "#0b0b0b" : "#ffffff");
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" theme={isDarkMode ? "dark" : "light"} />
      <Snowfall />
      <div className="max-w-[1180px] mx-auto w-full">
        <NavBar
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((darkMode) => !darkMode)}
          navRef={navRef}
          homeRef={homeRef}
          aboutRef={aboutRef}
          skillsRef={skillsRef}
          servicesRef={servicesRef}
          projectsRef={projectsRef}
          contactRef={contactRef}
          scrollToSection={scrollToSection}
        />
        <Home
          homeRef={homeRef}
          projectsRef={projectsRef}
          scrollToSection={scrollToSection}
        />
        <About aboutRef={aboutRef} />
        <Skills skillsRef={skillsRef} />
        <Services servicesRef={servicesRef} />
        <Projects projectsRef={projectsRef} />
        <Contact contactRef={contactRef} />
        <Footer />
      </div>
    </div>
  );
}

export default App;
