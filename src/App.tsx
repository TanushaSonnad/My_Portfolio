import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import Header from "./components/Header";
import ClickSpark from "./components/ClickSpark";
import Footer from "./components/Footer";

const About = lazy(() => import("./components/About"));
const Education = lazy(() => import("./components/Education"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Achievements = lazy(() => import("./components/Achievements"));
const Contact = lazy(() => import("./components/Contact"));

interface LazySectionProps {
  id: string;
  className?: string;
  minHeight?: string;
  isLoaded: boolean;
  onVisible: () => void;
  children: React.ReactNode;
}

function LazySection({ id, className = "", minHeight = "150px", isLoaded, onVisible, children }: LazySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoaded) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible();
        }
      },
      { rootMargin: "250px 0px" } // pre-render 250px before entering viewport
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isLoaded, onVisible]);

  return (
    <div 
      id={id} 
      ref={containerRef} 
      className={className} 
      style={{ minHeight: isLoaded ? "auto" : minHeight }}
    >
      {isLoaded ? (
        <Suspense fallback={
          <div className="w-full flex items-center justify-center py-20 font-mono text-xs text-stone-600 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
              Loading...
            </div>
          </div>
        }>
          {children}
        </Suspense>
      ) : (
        <div className="w-full flex items-center justify-center py-20 font-mono text-xs text-stone-700 uppercase tracking-widest opacity-40">
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-stone-500" />
            Loading {id}...
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [loadedSections, setLoadedSections] = useState<Record<string, boolean>>({
    about: false,
    education: false,
    skills: false,
    projects: false,
    achievements: false,
    contact: false,
  });

  const markLoaded = (id: string) => {
    setLoadedSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Load and sync theme configuration
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("theme-light");
    } else {
      document.documentElement.classList.remove("theme-light");
    }
  }, [theme]);

  const isScrollingRef = useRef<boolean>(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  // Track scroll position to update navbar links
  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      // If we are at the top of the page, force "about" to be the active section
      if (window.scrollY < 120) {
        setActiveSection("about");
        return;
      }

      // If we are at the bottom of the page, force "contact" to be the active section
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      const sections = ["about", "education", "skills", "projects", "achievements", "contact"];
      let currentSection = activeSection;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // We consider a section active if its top has scrolled past the 160px mark, but its bottom is still below the 160px mark
          if (rect.top <= 160 && rect.bottom > 160) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    // Ensure section is marked as loaded before scrolling
    if (id in loadedSections) {
      setLoadedSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    }

    // Use a slight timeout so React can render the component if it wasn't loaded yet
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        isScrollingRef.current = true;
        setActiveSection(id);

        if (scrollTimeoutRef.current) {
          window.clearTimeout(scrollTimeoutRef.current);
        }

        const offset = 80; // height of fixed header + buffer
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });

        scrollTimeoutRef.current = window.setTimeout(() => {
          isScrollingRef.current = false;
        }, 800);
      }
    }, 10);
  };

  const handleSelectSkill = (skill: string | null) => {
    setSelectedSkill(skill);
    if (skill) {
      // Pre-load projects section immediately
      setLoadedSections((prev) => ({ ...prev, projects: true }));
      // Smooth scroll directly to Projects to see highlighted results
      scrollToSection("projects");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-stone-200 selection:bg-[#FF4D00] selection:text-white antialiased transition-colors duration-300">
      <ClickSpark sparkColor="#FF4D00" sparkCount={10} sparkSpeed={4.5} sparkRadius={2.5} />
      
      {/* Ambient Glowing Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
        <div className="absolute top-1/4 left-1/12 w-[350px] h-[350px] rounded-full bg-[#FF4D00]/[0.015] blur-[100px] animate-pulse" style={{ animationDuration: "12s" }} />
        <div className="absolute top-2/3 right-1/12 w-[450px] h-[450px] rounded-full bg-[#FF4D00]/[0.012] blur-[120px] animate-pulse" style={{ animationDuration: "18s" }} />
        <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] rounded-full bg-[#FF4D00]/[0.015] blur-[90px] animate-pulse" style={{ animationDuration: "15s" }} />
      </div>
      
      {/* Navigation and Hero Section */}
      <Header 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Structural Layout */}
      <main className="relative">
        <LazySection id="about" isLoaded={loadedSections.about} onVisible={() => markLoaded("about")} minHeight="300px">
          <About />
        </LazySection>

        <LazySection id="education" isLoaded={loadedSections.education} onVisible={() => markLoaded("education")} minHeight="300px">
          <Education />
        </LazySection>

        <LazySection id="skills" isLoaded={loadedSections.skills} onVisible={() => markLoaded("skills")} minHeight="300px">
          <Skills onSelectSkill={handleSelectSkill} selectedSkill={selectedSkill} />
        </LazySection>

        <LazySection id="projects" isLoaded={loadedSections.projects} onVisible={() => markLoaded("projects")} minHeight="400px">
          <Projects selectedSkill={selectedSkill} />
        </LazySection>

        <LazySection id="achievements" isLoaded={loadedSections.achievements} onVisible={() => markLoaded("achievements")} minHeight="300px">
          <Achievements />
        </LazySection>

        <LazySection id="contact" isLoaded={loadedSections.contact} onVisible={() => markLoaded("contact")} minHeight="400px">
          <Contact />
        </LazySection>
      </main>

      {/* Footer copyright & final Call To Action */}
      <Footer />
    </div>
  );
}
