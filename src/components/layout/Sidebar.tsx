
import {
  LayoutDashboard,
  UserRound,
  MapPin,
  FileText,
  BookOpen,
  Images,
} from "lucide-react";

const navItems = [
  { number: "01", label: "Overview", href: "#overview", icon: LayoutDashboard },
  { number: "02", label: "About", href: "#about", icon: UserRound },
  { number: "03", label: "Destinations", href: "#destinations", icon: MapPin },
  { number: "04", label: "Documentation", href: "#documentation", icon: FileText },
  { number: "05", label: "Learnings", href: "#learnings", icon: BookOpen },
  { number: "06", label: "Gallery", href: "#gallery", icon: Images },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[250px] border-r border-white/10 bg-[#080d16]/90 px-6 py-8 backdrop-blur-xl md:flex md:flex-col">

      <a href="#overview" className="mb-14 flex items-center gap-3">

        <div>
          <h1 className="text-xl font-bold tracking-[0.25em] text-white"></h1>
          <p className="text-[9px] tracking-[0.3em] text-cyan-400">
            BEYOND THE CLASSROOM
          </p>
        </div>
      </a>


      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.number}
              href={item.href}
              className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 transition-all duration-200 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {/* Navigation Icon */}
              <Icon
                size={17}
                strokeWidth={1.8}
                className="shrink-0 text-slate-500 transition-colors duration-200 group-hover:text-cyan-400"
              />

              {/* Number */}
              <span className="text-[10px] text-slate-600 transition group-hover:text-cyan-400">
                {item.number}
              </span>

              {/* Label */}
              <span className="font-medium">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Bottom Information */}
      <div className="mt-auto rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[10px] font-semibold tracking-widest text-cyan-300">
          </span>
        </div>

        <p className="text-xs leading-5 text-slate-400">
          An educational journey beyond the traditional classroom.
        </p>

        <p className="mt-4 text-[10px] text-slate-600">
          JAMES PORTFOLIO © 2026
        </p>
      </div>
    </aside>
  );
}
