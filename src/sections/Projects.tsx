import { projects } from '../data/content';
import { useInView } from '../hooks/useInView';

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      id="projects"
      className={`py-24 px-6 md:px-16 lg:px-32 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <div className="max-w-5xl">
        <p className="text-sm font-mono text-blue-400 mb-3 tracking-widest uppercase">Projects</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Things I've built</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 flex flex-col hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
            >
              <h3 className="font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>
              <p className="text-xs text-blue-400 italic mb-4">{project.highlight}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-blue-500/10 text-blue-300 px-2 py-1 rounded-md border border-blue-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-white transition-colors"
                >
                  GitHub →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
