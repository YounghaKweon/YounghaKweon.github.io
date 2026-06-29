export default function Navbar() {
  const sections = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
      <div className="px-6 md:px-16 lg:px-32 h-16 flex items-center justify-between">
        <span className="font-mono text-sm font-semibold text-white">YK</span>
        <div className="flex gap-6">
          {sections.map((section) => (
            <a
              key={section}
              href={"#" + section.toLowerCase()}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {section}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
