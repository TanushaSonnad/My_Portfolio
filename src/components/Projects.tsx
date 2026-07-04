import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Edit } from "lucide-react";
import { Project } from "../types";
import SpotlightCard from "./SpotlightCard";

interface ProjectsProps {
  selectedSkill: string | null;
}

export default function Projects({ selectedSkill }: ProjectsProps) {
  const [filter, setFilter] = useState<"all" | "ai" | "web">("all");

  const [githubLinks, setGithubLinks] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("tanu_projects_github_links");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed["wellness-journal"] === "https://github.com/tanusonnad/wellness-journal") {
          parsed["wellness-journal"] = "https://github.com/coral-xyz/backpack.git";
        }
        return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    return {
      "wellness-journal": "https://github.com/coral-xyz/backpack.git",
      "ingredient-scanner": "https://github.com/tanusonnad/ingredient-scanner",
      "pizza-delivery": "https://github.com/tanusonnad/pizza-delivery",
      "insignia-website": "https://github.com/tanusonnad/insignia-fest-site",
    };
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempLink, setTempLink] = useState<string>("");

  const handleUpdateGithubLink = (id: string, newLink: string) => {
    const updated = { ...githubLinks, [id]: newLink };
    setGithubLinks(updated);
    localStorage.setItem("tanu_projects_github_links", JSON.stringify(updated));
  };

  const projectsData: Project[] = [
    {
      id: "wellness-journal",
      title: "AI Powered Wellness Journal",
      description: "An AI-powered digital journal that utilizes Natural Language Processing (NLP) and sentiment analysis to detect emotional tones in user entries. Provides personalized mental wellness feedback, mood trends, and actionable stress-relief exercises.",
      tags: ["react.js", "node.js"],
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=600&h=450",
      github: "https://github.com/tanusonnad/wellness-journal",
    },
    {
      id: "ingredient-scanner",
      title: "Ingredient Scanner",
      description: "A health-tech tool designed to decode complex chemical labels. Built a Python-based scanner that identifies risky ingredients, artificial additives, and potential allergens, displaying an instant toxicity risk matrix.",
      tags: ["Git", "HTML", "CSS"],
      image: "https://images.unsplash.com/photo-1511125609013-149f13149a8c?auto=format&fit=crop&q=80&w=600&h=450",
      github: "https://github.com/tanusonnad/ingredient-scanner",
    },
    {
      id: "pizza-delivery",
      title: "Pizza Delivery Application",
      description: "A complete responsive web application for online pizza ordering. Implemented dynamic cart additions, customizable toppings, user profile updates, and a step-by-step cooking and dispatch progress tracker.",
      tags: ["HTML", "CSS", "JavaScript", "react.js", "node.js"],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600&h=450",
      github: "https://github.com/tanusonnad/pizza-delivery",
    },
    {
      id: "insignia-website",
      title: "Insignia Website",
      description: "Contributed to building the high-traffic official event website for the college fest, 'INSIGNIA'. Crafted highly responsive grid configurations, user registers, and visual event timelines.",
      tags: ["HTML", "CSS", "JavaScript", "react.js", "Git", "GitHub"],
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600&h=450",
      github: "https://github.com/tanusonnad/insignia-fest-site",
    },
  ];

  // Filter based on "all / ai / web" tabs and the click-to-highlight selectedSkill tag from parent
  const filteredProjects = projectsData.filter((project) => {
    // Check main category filter
    const matchesCategory =
      filter === "all" ||
      (filter === "ai" && (project.id === "wellness-journal" || project.id === "ingredient-scanner")) ||
      (filter === "web" && (project.id === "pizza-delivery" || project.id === "insignia-website"));

    return matchesCategory;
  });

  return (
    <section id="projects" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="border-b border-[rgba(229,229,229,0.1)] pb-4 mb-12 flex justify-between items-baseline">
          <h2 className="font-display text-3xl font-light text-white tracking-tight flex items-center gap-3">
            <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[04]</span>
            Featured Projects
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">The Catalog</span>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10 pb-6 border-b border-[rgba(229,229,229,0.1)]">
          <div className="flex gap-2">
            {(["all", "ai", "web"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-none text-xs font-mono uppercase tracking-wider border transition-all ${
                  filter === type
                    ? "bg-[#FF4D00] border-[#FF4D00] text-white shadow-sm font-bold"
                    : "bg-[#121212] border-[rgba(229,229,229,0.1)] text-stone-400 hover:text-white hover:border-[#FF4D00]"
                }`}
              >
                {type === "all" ? "All Projects" : type === "ai" ? "AI & NLP Tools" : "Web Platforms"}
              </button>
            ))}
          </div>

          {selectedSkill && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FF4D00] text-white text-xs font-mono rounded-none">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Skill Highlight: <strong className="underline">{selectedSkill}</strong></span>
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const hasSkillHighlight = selectedSkill && project.tags.includes(selectedSkill);

            return (
              <SpotlightCard
                key={project.id}
                className={`flex flex-col h-full rounded-none border transition-all duration-300 overflow-hidden relative z-20 ${
                  hasSkillHighlight
                    ? "border-[#FF4D00] ring-1 ring-[#FF4D00] scale-[1.01]"
                    : selectedSkill
                    ? "border-[rgba(229,229,229,0.05)] opacity-40 grayscale scale-[0.99]"
                    : "border-[rgba(229,229,229,0.1)]"
                }`}
              >
                {/* Body Content */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-6 relative z-20">
                  <div className="space-y-4">
                    {/* Category Label */}
                    <div className="flex justify-between items-center">
                      {project.id === "wellness-journal" || project.id === "ingredient-scanner" ? (
                        <span className="px-2.5 py-1 bg-[#FF4D00]/10 border border-[#FF4D00]/25 text-[#FF4D00] text-[9px] font-mono font-bold uppercase tracking-widest">
                          [AI INTEGRATED]
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-white/5 border border-white/10 text-stone-400 text-[9px] font-mono font-bold uppercase tracking-widest">
                          [FULL-STACK WEB]
                        </span>
                      )}
                      
                      <div className="flex items-center gap-2 relative z-30">
                        {editingId === project.id ? (
                          <div className="flex items-center gap-1.5 bg-[#1A1A1A] px-2 py-1 border border-[#FF4D00] rounded-none shadow-xl">
                            <input
                              type="text"
                              value={tempLink}
                              onChange={(e) => setTempLink(e.target.value)}
                              placeholder="Enter URL"
                              className="bg-transparent text-[10px] text-white outline-none font-mono w-[100px] sm:w-[150px]"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  handleUpdateGithubLink(project.id, tempLink);
                                  setEditingId(null);
                                } else if (e.key === "Escape") {
                                  setEditingId(null);
                                }
                              }}
                            />
                            <button
                              onClick={() => {
                                handleUpdateGithubLink(project.id, tempLink);
                                setEditingId(null);
                              }}
                              className="text-emerald-400 hover:text-emerald-300 font-mono text-[9px] uppercase font-bold"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-stone-400 hover:text-stone-300 font-mono text-[9px] uppercase font-bold"
                            >
                              X
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setEditingId(project.id);
                                setTempLink(githubLinks[project.id] || project.github);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] hover:border-[#FF4D00] hover:text-white text-stone-400 font-mono text-[9px] uppercase tracking-wider transition-all"
                              title="Edit project URL"
                            >
                              <Edit className="w-2.5 h-2.5" />
                              <span>Edit URL</span>
                            </button>
                            
                            <a
                              href={githubLinks[project.id] || project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-stone-400 hover:text-[#FF4D00] transition-colors p-1.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] hover:border-[#FF4D00]"
                              title="View GitHub Repository"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-stone-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags and CTA Actions */}
                  <div className="space-y-4 pt-4 border-t border-[rgba(229,229,229,0.1)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 rounded-none text-[10px] font-mono border ${
                            selectedSkill === tag
                              ? "bg-[#FF4D00] border-[#FF4D00] text-white font-bold"
                              : "bg-[#1A1A1A] border-[rgba(229,229,229,0.05)] text-stone-300"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Demos and Interaction links */}
                    <div className="inline-flex items-center gap-1.5 text-[10px] text-stone-500 font-mono uppercase tracking-wider">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Code hosted in workspace repo
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
