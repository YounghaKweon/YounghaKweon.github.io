export default function Navbar() {
  const sections = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
      <div className="px-6 md:px-16 lg:px-32 h-16 flex items-center justify-between">
        <span className="font-mono text-sm font-bold text-cyan-400 tracking-widest">YK</span>
        <div className="flex gap-6">
          {sections.map((section) => (
            <a
              key={section}
              href={"#" + section.toLowerCase()}
              className="text-sm text-slate-500 hover:text-cyan-400 transition-colors"
            >
              {section}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
