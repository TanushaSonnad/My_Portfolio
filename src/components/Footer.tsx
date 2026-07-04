import { ArrowUp, Award } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#070707] text-[#E5E5E5] py-16 relative overflow-hidden border-t border-[rgba(229,229,229,0.05)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-[rgba(229,229,229,0.08)] pb-12">
          
          {/* Logo & Headline */}
          <div className="md:col-span-8 space-y-4">
            <span 
              onClick={scrollToTop}
              className="cursor-pointer font-display text-xl font-bold tracking-tight text-white flex items-center gap-2.5"
            >
              <span className="bg-[#FF4D00] text-white w-8 h-8 rounded-none flex items-center justify-center font-mono text-sm font-bold">
                T
              </span>
              Tanusha
            </span>
            <p className="font-sans text-stone-400 text-xs max-w-sm leading-relaxed">
              Designing secure full-stack systems, fluid user interfaces, and exploring the intersection of modern Web &amp; AI architectures.
            </p>
          </div>

          {/* Call to Action */}
          <div className="md:col-span-4 flex flex-col justify-center space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              OPEN TO WORK
            </h4>
            <p className="font-sans text-xs text-stone-400 leading-relaxed">
              Available for internship offers, open-source projects, and technical consulting.
            </p>
          </div>

        </div>

        {/* Bottom copyright and button */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-[10px] font-mono text-stone-500 text-center sm:text-left uppercase tracking-wider">
            <span>© 2026 Tanusha. All rights reserved.</span>
          </div>

          {/* Back to top scroll button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-[#121212] hover:bg-[#FF4D00] border border-[rgba(229,229,229,0.1)] hover:border-[#FF4D00] rounded-none transition-all text-stone-400 hover:text-white shadow-md flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider"
            title="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
