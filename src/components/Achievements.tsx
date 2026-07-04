import { Award, Trophy, ShieldCheck, Users, Flame, BookOpen } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

export default function Achievements() {
  const achievements = [
    {
      icon: <Trophy className="w-4 h-4 text-[#FF4D00]" />,
      title: "1st Prize - Poster Presentation",
      subtitle: "IGNITRON Event • GM University, Davanagere",
      desc: "Won 1st Prize in Poster Presentation in the event IGNITRON held at GM University, Davanagere.",
    },
    {
      icon: <Flame className="w-4 h-4 text-[#FF4D00]" />,
      title: "Top 6 Performer - Unix Shell Programming",
      subtitle: "Inter-College Competition",
      desc: "Top 6 performers of Unix Shell programming held in our college.",
    },
  ];

  const certifications = [
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#FF4D00]" />,
      title: "Java Foundations Certificate",
      issuer: "Infosys Springboard",
      desc: "Java Foundations certificate – Infosys Springboard.",
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#FF4D00]" />,
      title: "Agile Scrum Certificate",
      issuer: "Infosys Springboard",
      desc: "Agile Scrum Certificate – Infosys Springboard.",
    },
  ];

  const leadership = [
    {
      icon: <Users className="w-4 h-4 text-[#FF4D00]" />,
      title: "Insignia College Fest Coordinator",
      desc: "Coordinated INSIGNIA college fest activities by managing a team of 10+ members and handling event organization successfully.",
    },
    {
      icon: <BookOpen className="w-4 h-4 text-[#FF4D00]" />,
      title: "Active 'Developer Team' Member",
      desc: "Active member of 'Developer Team' of our college.",
    },
  ];

  return (
    <section id="achievements" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Achievements & Certifications */}
          <div className="lg:col-span-6 space-y-12">
            
            {/* Achievements Sub-Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[rgba(229,229,229,0.1)]">
                <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[05]</span>
                <h2 className="font-display text-2xl font-light text-white tracking-tight">
                  Achievements
                </h2>
              </div>

              <div className="space-y-4">
                {achievements.map((item, idx) => (
                  <SpotlightCard
                    key={idx}
                    className="p-5 rounded-none flex gap-4"
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="p-2.5 bg-[#1A1A1A] rounded-none border border-[rgba(229,229,229,0.08)] flex items-center justify-center">
                          {item.icon}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-base font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <div className="font-mono text-[9px] uppercase text-[#FF4D00] tracking-widest">
                          {item.subtitle}
                        </div>
                        <p className="font-sans text-xs text-stone-400 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            {/* Certifications Sub-Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[rgba(229,229,229,0.1)]">
                <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[06]</span>
                <h2 className="font-display text-2xl font-light text-white tracking-tight">
                  Certifications
                </h2>
              </div>

              <div className="space-y-4">
                {certifications.map((item, idx) => (
                  <SpotlightCard
                    key={idx}
                    className="p-5 rounded-none flex gap-4"
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="p-2.5 bg-[#1A1A1A] rounded-none border border-[rgba(229,229,229,0.08)] flex items-center justify-center">
                          {item.icon}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-base font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <div className="font-mono text-[9px] uppercase text-[#FF4D00] tracking-widest">
                          Issued by: {item.issuer}
                        </div>
                        <p className="font-sans text-xs text-stone-400 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Leadership & Activities */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[rgba(229,229,229,0.1)]">
              <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[07]</span>
              <h2 className="font-display text-2xl font-light text-white tracking-tight">
                Leadership &amp; Activities
              </h2>
            </div>

            <div className="space-y-4">
              {leadership.map((item, idx) => (
                <SpotlightCard
                  key={idx}
                  className="p-6 rounded-none flex gap-4 flex-col justify-start relative"
                >
                  <div className="absolute top-0 left-0 w-1 h-1 bg-[#FF4D00] z-30" />
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#1A1A1A] rounded-none border border-[rgba(229,229,229,0.08)] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="font-display text-base font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-stone-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
