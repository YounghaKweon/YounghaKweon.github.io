import { skills } from '../data/content';
import { useInView } from '../hooks/useInView';

export default function Skills() {
  const { ref, inView } = useInView();

  const categories = [
    { label: "Languages", items: skills.languages },
    { label: "Frameworks", items: skills.frameworks },
    { label: "AI / ML", items: skills.aiml },
    { label: "Tools & Cloud", items: skills.tools },
  ];

  return (
    <section
      ref={ref}
      id="skills"
      className={`py-24 px-6 md:px-16 lg:px-32 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-4xl">
        <p className="text-xs font-mono text-cyan-500 mb-3 tracking-[0.3em] uppercase border-l-2 border-cyan-500 pl-3">
          Skills
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">What I work with</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="bg-white/[0.03] backdrop-blur-sm rounded-xl border border-white/8 p-5 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300"
            >
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">
                {cat.label}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="text-slate-300 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
