import { projects, currentProject } from '../data/content';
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
        <p className="text-xs font-mono text-cyan-500 mb-3 tracking-[0.3em] uppercase border-l-2 border-cyan-500 pl-3">
          Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Things I've built</h2>

        {/* Currently building — featured full-width card */}
        <div className="mb-8 bg-cyan-500/5 backdrop-blur-sm rounded-xl border border-cyan-500/25 p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Currently Building</span>
          </div>
          <h3 className="font-semibold text-lg mb-2">
            {currentProject.github ? (
              <a
                href={currentProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-cyan-300 transition-colors"
              >
                {currentProject.title} →
              </a>
            ) : (
              <span className="text-white">{currentProject.title}</span>
            )}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">{currentProject.description}</p>
          <div className="flex flex-wrap gap-2">
            {currentProject.tech.map((t) => (
              <span
                key={t}
                className="text-xs bg-cyan-500/10 text-cyan-300 px-2 py-1 rounded-md border border-cyan-500/20"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Completed projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`bg-white/[0.03] backdrop-blur-sm rounded-xl border border-white/8 p-6 flex flex-col transition-all duration-300 ${
                project.github
                  ? 'hover:border-cyan-500/40 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-cyan-500/5'
                  : ''
              }`}
            >
              <h3 className="font-semibold mb-2">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-cyan-300 transition-colors"
                  >
                    {project.title} →
                  </a>
                ) : (
                  <span className="text-white">{project.title}</span>
                )}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>
              <p className="text-xs text-cyan-500/70 italic mb-4">{project.highlight}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-cyan-500/10 text-cyan-300 px-2 py-1 rounded-md border border-cyan-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
