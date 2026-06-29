import { personalInfo } from '../data/content';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div className="relative z-10">
        <p className="text-sm font-mono text-blue-400 mb-3 tracking-widest uppercase">
          Software Developer
        </p>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-white via-blue-100 to-indigo-300 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          {personalInfo.tagline}
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-400 transition-colors shadow-lg shadow-blue-500/25"
          >
            See my work
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 text-slate-300 px-6 py-3 rounded-lg font-medium hover:border-white/40 hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
