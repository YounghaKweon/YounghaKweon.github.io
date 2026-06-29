import { personalInfo } from '../data/content';
import { useInView } from '../hooks/useInView';

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <section
      ref={ref}
      id="contact"
      className={`py-24 px-6 md:px-16 lg:px-32 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
    >
      <div className="max-w-xl">
        <p className="text-sm font-mono text-blue-400 mb-3 tracking-widest uppercase">Contact</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Me</h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          I'm looking for software engineering roles with H-1B sponsorship.
          If you have an opportunity or just want to connect, please reach out.
        </p>
        <div className="space-y-4">
          <a
            href={"mailto:" + personalInfo.email}
            className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
          >
            <span className="font-mono text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">email</span>
            <span>{personalInfo.email}</span>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
          >
            <span className="font-mono text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">github</span>
            <span>github.com/YounghaKweon</span>
          </a>

          <div className="flex items-center gap-3 text-slate-500">
            <span className="font-mono text-sm bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">location</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
