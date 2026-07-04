import { Calendar, MapPin, Award, GraduationCap } from "lucide-react";
import { EducationItem } from "../types";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  const educationData: EducationItem[] = [
    {
      institution: "SDM College of Engineering and Technology",
      location: "Dharwad, Karnataka",
      period: "2023 - 2027",
      degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
      performance: "CGPA: 9.57 / 10",
    },
    {
      institution: "Sri Sharada Pre-University College",
      location: "Koppal, Karnataka",
      period: "2021 - 2023",
      degree: "Pre-University Course (PUC) - Science",
      performance: "Grade: 93%",
    },
    {
      institution: "S.F.S High School",
      location: "Koppal, Karnataka",
      period: "2011 - 2021",
      degree: "Secondary School Leaving Certificate (SSLC)",
      performance: "Grade: 91%",
    },
  ];

  return (
    <section id="education" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="border-b border-[rgba(229,229,229,0.1)] pb-4 mb-16 flex justify-between items-baseline">
          <h2 className="font-display text-3xl font-light text-white tracking-tight flex items-center gap-3">
            <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[02]</span>
            Education
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">Academic Track</span>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line connector */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[1px] bg-[rgba(229,229,229,0.15)] -translate-x-1/2" />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-none bg-[#0A0A0A] border border-[#FF4D00] flex items-center justify-center -translate-x-1/2 z-10">
                    <GraduationCap className="w-3.5 h-3.5 text-[#FF4D00]" />
                  </div>

                  {/* Spacer or Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <SpotlightCard className="p-6 relative">
                      {/* Timeline pointer - small square flag */}
                      <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-[#FF4D00] z-30" />

                      {/* Period */}
                      <div className="flex items-center gap-2 text-[#FF4D00] font-mono text-xs mb-3 uppercase tracking-wider relative z-20">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </div>

                      {/* Title & Institution */}
                      <h3 className="font-display text-lg font-bold text-white leading-snug relative z-20">
                        {item.institution}
                      </h3>
                      <p className="font-sans text-xs text-stone-400 mt-2 relative z-20">
                        {item.degree}
                      </p>

                      {/* Location & Performance */}
                      <div className="mt-4 pt-4 border-t border-[rgba(229,229,229,0.1)] flex flex-wrap gap-4 items-center justify-between relative z-20">
                        <div className="flex items-center gap-1 text-stone-500 text-xs font-mono">
                          <MapPin className="w-3.5 h-3.5 text-stone-500" />
                          {item.location}
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] rounded-none text-xs font-mono text-white">
                          <Award className="w-3.5 h-3.5 text-[#FF4D00]" />
                          {item.performance}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>

                  {/* Empty space for alignment on desktop */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
