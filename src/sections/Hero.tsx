import { personalInfo, certifications } from '../data/content';

export default function Hero() {
  const cert = certifications[0];

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div className="relative z-10">
        <p className="text-xs font-mono text-cyan-500 mb-4 tracking-[0.3em] uppercase">
          Software Developer
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-6 leading-relaxed">
          {personalInfo.tagline}
        </p>

        {/* AZ-900 certification badge */}
        <div className="mb-10">
          <a
            href={cert.validationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono px-4 py-2 rounded-full hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
            Microsoft {cert.code} — {cert.name} ↗
          </a>
        </div>

        <div className="flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="bg-cyan-500 text-zinc-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
          >
            See my work
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/10 text-slate-400 px-6 py-3 rounded-lg font-medium hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
