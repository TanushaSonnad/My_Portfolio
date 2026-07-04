import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, Menu, X, ArrowDown } from "lucide-react";
import ShinyText from "./ShinyText";
import tanuPhoto from "./Tanu.png";

interface HeaderProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Header({ activeSection, scrollToSection, theme, onToggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(tanuPhoto);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScrollProgress);
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);

  const handleImageError = () => {
    // If the imported photo fails, fall back to a high-quality professional portrait placeholder
    if (imgSrc !== "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400") {
      setImgSrc("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400");
    }
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const mappedActive = activeSection === "hero" ? "about" : (activeSection === "achievements" ? "projects" : activeSection);

  return (
    <>
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[rgba(229,229,229,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <span 
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="cursor-pointer font-display text-xl font-bold tracking-tight text-[#E5E5E5] flex items-center gap-3"
              >
                <span className="bg-[#FF4D00] text-white w-9 h-9 rounded-none flex items-center justify-center font-mono text-sm font-bold tracking-widest">
                  T
                </span>
                <span className="font-display tracking-tight text-xl font-normal italic">Tanusha</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              <div className="flex items-center space-x-1 mr-4">
                {navItems.map((item) => {
                  const isActive = mappedActive === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`group relative px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                        isActive ? "text-[#FF4D00] font-bold" : "text-stone-400 hover:text-white"
                      }`}
                    >
                      <span className="relative z-10">{item.label}</span>
                      {/* Active / Hover Indicator Line */}
                      <span 
                        className={`absolute bottom-0 left-4 right-4 h-[2px] bg-[#FF4D00] transition-all duration-300 shadow-[0_1px_6px_rgba(255,77,0,0.6)] origin-center ${
                          isActive 
                            ? "opacity-100 scale-x-100" 
                            : "opacity-0 scale-x-50 group-hover:opacity-40 group-hover:scale-x-75"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                onClick={onToggleTheme}
                className="px-3 py-1 bg-[#121212] border border-[rgba(229,229,229,0.1)] text-stone-300 hover:border-[#FF4D00] hover:text-white transition-all text-xs font-mono uppercase tracking-widest"
                title="Toggle visual style"
              >
                {theme === "dark" ? "[LIGHT MODE]" : "[DARK MODE]"}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-stone-400 hover:text-white focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.1)]"
            >
              <div className="px-3 pt-2 pb-6 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-3 font-mono text-xs uppercase tracking-wider ${
                      mappedActive === item.id
                        ? "bg-[#FF4D00] text-white"
                        : "text-stone-400 hover:bg-[#121212] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                <button
                  onClick={() => {
                    onToggleTheme();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#FF4D00] border-t border-[rgba(229,229,229,0.1)] mt-3"
                >
                  Switch to {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Scroll Progress Bar */}
        <div 
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#FF4D00] to-[#FF7700] shadow-[0_1px_8px_#FF4D00] transition-all duration-75 ease-out z-50" 
          style={{ width: `${scrollProgress}%` }} 
        />
      </nav>

      {/* Hero Section */}
      <header id="hero" className="relative pt-40 pb-24 md:py-44 bg-[#0A0A0A] overflow-hidden border-b border-[rgba(229,229,229,0.15)]">
        {/* Editorial Layout Lines */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-white" />
          <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-white" />
          <div className="absolute top-40 left-0 right-0 h-[1px] bg-white" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Bio Column */}
            <div className="md:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#FF4D00] font-mono font-bold">
                  Portfolio Volume 01 / B.E. CSE
                </div>
                <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.95] max-w-lg text-white">
                  <ShinyText text="Tanusha" className="font-bold text-white" />
                </h1>
                <p className="font-display italic text-xl sm:text-2xl text-stone-300 font-normal leading-relaxed">
                  Enthusiastic Computer Science Student &amp; Full Stack Web Developer
                </p>
              </div>

              {/* Decorative Horizontal Line */}
              <div className="w-20 h-[2px] bg-[#FF4D00]" />

              <p className="font-sans text-stone-400 text-sm sm:text-base leading-relaxed max-w-md">
                Dedicated final year engineering student passionate about designing secure full-stack systems, crafting high-fidelity user interfaces, and integrating semantic AI utilities.
              </p>

              {/* Stats Highlights */}
              <div className="grid grid-cols-2 gap-6 pt-2 max-w-md">
                <div className="bg-[#121212] border border-[rgba(229,229,229,0.1)] p-5 rounded-none relative">
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-[#FF4D00]" />
                  <div className="text-stone-500 text-[10px] font-mono uppercase tracking-widest">Focus Area</div>
                  <div className="text-2xl font-display font-bold text-[#E5E5E5] mt-2">Web &amp; AI</div>
                  <div className="text-[10px] text-stone-500 font-mono mt-1">Full-Stack &amp; ML</div>
                </div>
                <div className="bg-[#121212] border border-[rgba(229,229,229,0.1)] p-5 rounded-none relative">
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-stone-500" />
                  <div className="text-stone-500 text-[10px] font-mono uppercase tracking-widest">Projects Completed</div>
                  <div className="text-2xl font-display font-bold text-[#E5E5E5] mt-2">4+ Featured</div>
                  <div className="text-[10px] text-stone-500 font-mono mt-1">Web &amp; AI Tools</div>
                </div>
              </div>

              {/* Social and CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3.5 bg-[#FF4D00] hover:bg-[#E04000] text-white rounded-none font-mono text-xs uppercase tracking-widest transition-all flex items-center gap-2 group"
                >
                  Explore Work
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3.5 bg-transparent text-white border border-[rgba(229,229,229,0.2)] hover:border-white rounded-none font-mono text-xs uppercase tracking-widest transition-all"
                >
                  Get In Touch
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-6 pt-2 text-stone-500">
                <a
                  href="https://github.com/tanusonnad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/tanusonnad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:tanusonnad@gmail.com"
                  className="hover:text-white transition-colors"
                  aria-label="Email Address"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Profile Image Column */}
            <div className="md:col-span-5 flex justify-center items-center">
              <div className="relative">
                {/* Thin Elegant Border Frame */}
                <div className="absolute -inset-4 border border-[rgba(229,229,229,0.15)] pointer-events-none -z-10" />

                {/* Main Avatar Container */}
                <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-none overflow-hidden border border-[rgba(229,229,229,0.2)] shadow-2xl relative bg-[#121212]">
                  <img
                    src={imgSrc}
                    onError={handleImageError}
                    alt="Tanusha"
                    className="w-full h-full object-cover contrast-110 brightness-95 hover:brightness-100 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/45 to-transparent p-5">
                    <div className="font-display text-base font-bold text-white tracking-wide">Tanusha</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-stone-400 mt-1">Computer Science &amp; Engineering</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
