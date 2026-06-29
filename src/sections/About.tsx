import { useInView } from '../hooks/useInView';

const coursework = [
  {
    title: "Word Game",
    tech: ["Python"],
    github: null,
    note: null,
  },
  {
    title: "EventSphere",
    tech: ["TypeScript", "Expo", "AzureSQL"],
    github: "https://github.com/YounghaKweon/EventShpere",
    note: "Team of 5 · Mobile App",
  },
  {
    title: "Pizza-Choice",
    tech: ["Angular", "Firebase"],
    github: "https://github.com/YounghaKweon/cs336",
    note: null,
  },
  {
    title: "Come on Time",
    tech: ["React", "Web Speech API", "XLSX"],
    github: "https://github.com/YounghaKweon/Airport-Translation-Model",
    note: "Calvin Hackathon 2025",
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      id="about"
      className={`py-24 px-6 md:px-16 lg:px-32 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <div className="max-w-4xl">
        <p className="text-sm font-mono text-blue-400 mb-3 tracking-widest uppercase">About</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Built for teamwork.
          <br /> Trained under pressure.
        </h2>
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left column: bio text */}
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              I'm a Computer Science student at Calvin University in Grand Rapids, MI,
              expected to graduate in December 2026. I have built diverse applications —
              ranging from solo command-line game to team-developed mobile app —
              using Python, TypeScript, React, and Angular, with Firebase and Azure as my primary cloud services.
              I'm currently working on projects that combine React frontends with
              Gemini API and RAG pipelines.
            </p>
            <p>
              Before computer science, I served 18 months as a Drill Sergeant in the
              Republic of Korea Army (ROKA), training over 1,600 recruits. That experience
              taught me how to stay calm under pressure,
              and work and lead in harmony with people from widely different backgrounds.
            </p>
            <p>
              I'm fluent in English and Korean, and I'm authorized to work in the
              U.S. on OPT/CPT with H-1B sponsorship eligibility.
            </p>
          </div>

          {/* Right column: compact stats + coursework side by side on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Compact stat cards */}
            <div>
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                Overview
              </h3>
              <div className="space-y-3">
                <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                  <p className="text-xl font-bold text-white">1,600+</p>
                  <p className="text-xs text-slate-400 mt-0.5">Recruits trained as Drill Sergeant</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                  <p className="text-xl font-bold text-white">4</p>
                  <p className="text-xs text-slate-400 mt-0.5">AI-powered projects shipped in the last year</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                  <p className="text-xl font-bold text-white">Bilingual</p>
                  <p className="text-xs text-slate-400 mt-0.5">English & Korean — fluent in both</p>
                </div>
              </div>
            </div>

            {/* Coursework projects */}
            <div>
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                Coursework
              </h3>
              <div className="space-y-2">
                {coursework.map((proj) => (
                  <div
                    key={proj.title}
                    className="bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10"
                  >
                    {proj.github ? (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white hover:text-blue-300 transition-colors"
                      >
                        {proj.title} →
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white">{proj.title}</p>
                    )}
                    {proj.note && (
                      <p className="text-xs text-slate-500 mt-0.5">{proj.note}</p>
                    )}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
