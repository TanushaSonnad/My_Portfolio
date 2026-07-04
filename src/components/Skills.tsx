import { Code, Server, Database, Wrench, Heart, Sparkles } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

interface SkillsProps {
  onSelectSkill: (skill: string | null) => void;
  selectedSkill: string | null;
}

export default function Skills({ onSelectSkill, selectedSkill }: SkillsProps) {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-5 h-5 text-[#FF4D00]" />,
      skills: ["C", "Java", "Python"],
    },
    {
      title: "Web Technologies",
      icon: <Server className="w-5 h-5 text-[#FF4D00]" />,
      skills: ["HTML", "CSS", "JavaScript", "react.js", "node.js"],
    },
    {
      title: "Core Concepts",
      icon: <Database className="w-5 h-5 text-[#FF4D00]" />,
      skills: [
        "Data Structures and Algorithms (DSA)",
        "Operating Systems",
        "DBMS",
        "Computer Networks",
      ],
    },
    {
      title: "Tools & IDEs",
      icon: <Wrench className="w-5 h-5 text-[#FF4D00]" />,
      skills: ["VS Code", "Git", "GitHub"],
    },
  ];

  const hobbiesList = [
    {
      title: "Drawing",
      desc: "Expressing creativity through sketching, conceptual illustrations, and geometric visual experiments.",
    },
    {
      title: "Reading Books",
      desc: "Expanding horizons by reading about complex technologies, non-fiction chronicles, and classical fiction.",
    },
    {
      title: "Singing",
      desc: "Finding focus and rhythmic balance outside of deep engineering blocks through vocal practice and music.",
    },
  ];

  return (
    <section id="skills" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Technical Skills */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-[rgba(229,229,229,0.1)]">
              <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[03]</span>
              <h2 className="font-display text-2xl font-light text-white tracking-tight">
                Technical Skills
              </h2>
            </div>

            <p className="font-mono text-[10px] text-[#FF4D00] uppercase tracking-wider italic">
              * Click on individual skill tags to filter related projects down below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillCategories.map((category, idx) => (
                <SpotlightCard
                  key={idx}
                  className="p-5 rounded-none flex flex-col justify-between"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-[rgba(229,229,229,0.1)]">
                        <div className="p-2 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)]">
                          {category.icon}
                        </div>
                        <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider">
                          {category.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => {
                          const isSelected = selectedSkill === skill;
                          return (
                            <button
                              key={skill}
                              onClick={() => onSelectSkill(isSelected ? null : skill)}
                              className={`px-2.5 py-1 rounded-none text-[11px] font-mono border transition-all ${
                                isSelected
                                  ? "bg-[#FF4D00] border-[#FF4D00] text-white font-bold"
                                  : "bg-[#1A1A1A] border-[rgba(229,229,229,0.1)] text-stone-300 hover:border-[#FF4D00] hover:text-white"
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 pt-2 border-t border-[rgba(229,229,229,0.05)] flex justify-between items-center">
                      <span className="text-[9px] font-mono text-stone-500">
                        {category.skills.length} Items
                      </span>
                      {selectedSkill && category.skills.includes(selectedSkill) && (
                        <span className="inline-flex items-center gap-1 text-[8px] font-mono font-bold text-white bg-[#FF4D00] px-1.5 py-0.5 rounded-none uppercase tracking-widest">
                          <Sparkles className="w-2 h-2" />
                          Active
                        </span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right Column: Hobbies */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3 pb-2 border-b border-[rgba(229,229,229,0.1)]">
              <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[04]</span>
              <h2 className="font-display text-2xl font-light text-white tracking-tight">
                Hobbies
              </h2>
            </div>

            <div className="space-y-4">
              {hobbiesList.map((hobby, idx) => (
                <SpotlightCard
                  key={idx}
                  className="p-5 rounded-none flex gap-4"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="p-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] flex items-center justify-center">
                        <Heart className="w-4 h-4 text-[#FF4D00]" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                        {hobby.title}
                      </h3>
                      <p className="font-sans text-xs text-stone-400 leading-relaxed">
                        {hobby.desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
