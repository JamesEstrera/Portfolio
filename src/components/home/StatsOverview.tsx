
import {
  MapPin,
  Files,
  GraduationCap,
  CalendarDays,
  Camera,
  FileText,
  BookOpen,
  Building2,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const statistics = [
  {
    number: "04",
    label: "DESTINATIONS",
    description: "Places explored during the educational tour",
    icon: MapPin,
    tag: "FIELD EXPLORATION",
    type: "destinations",
  },
  {
    number: "00",
    label: "DOCUMENTS",
    description: "Records and memories collected",
    icon: Files,
    tag: "TOUR ARCHIVE",
    type: "documents",
  },
  {
    number: "00",
    label: "ACTIVITIES",
    description: "Experiences and lessons beyond the classroom",
    icon: GraduationCap,
    tag: "LEARNING LOG",
    type: "activities",
  },
  {
    number: "01",
    label: "DAYS",
    description: "A journey filled with new experiences",
    icon: CalendarDays,
    tag: "TOUR DURATION",
    type: "duration",
  },
];

export default function StatsOverview() {
  return (
    <section className="px-6 pb-20 md:px-10">
      {/* Section Heading */}
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-cyan-400">
            TOUR AT A GLANCE
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Expedition Records
          </h2>

          <p className="mt-3 text-base leading-7 text-slate-400">
            A quick overview of my educational journey.
          </p>
        </div>

        <span className="text-xs tracking-widest text-slate-500">
          PORTFOLIO OVERVIEW / 2026
        </span>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group relative min-h-[370px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1420] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 md:p-8"
            >
              {/* Subtle Background Detail */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/[0.04] blur-2xl transition group-hover:bg-cyan-400/[0.09]" />

              {/* Card Header */}
              <div className="relative flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.12]">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <span className="text-[11px] font-medium tracking-[0.18em] text-slate-500">
                  RECORD 0{index + 1}
                </span>
              </div>

              {/* Main Statistic */}
              <div className="relative mt-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-slate-400">
                  {stat.label}
                </p>

                <div className="mt-2 flex items-baseline gap-3">
                  <h3 className="text-6xl font-bold tracking-tight text-white transition duration-300 group-hover:text-cyan-300 xl:text-7xl">
                    {stat.number}
                  </h3>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </div>

                <p className="mt-3 max-w-xs text-sm leading-7 text-slate-400">
                  {stat.description}
                </p>
              </div>

              {/* Individual Card Content */}
              <div className="relative mt-7 border-t border-white/[0.08] pt-6">

                {/* Destinations */}
                {stat.type === "destinations" && (
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-medium tracking-wide text-slate-400">
                        EXPEDITION LOCATIONS
                      </span>

                      <span className="text-xs font-semibold text-cyan-400">
                        4 RECORDS
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4].map((item) => (
                        <div
                          key={item}
                          className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] py-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.05]"
                        >
                          <MapPin size={18} className="text-cyan-400" />

                          <span className="text-xs font-medium text-slate-300">
                            0{item}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                      Four destinations documented
                    </p>
                  </div>
                )}

                {/* Documents */}
                {stat.type === "documents" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-slate-300">
                        <Camera size={18} className="text-cyan-400" />
                        Photographs
                      </div>

                      <span className="text-xs text-slate-500">—</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-slate-300">
                        <FileText size={18} className="text-cyan-400" />
                        Reports
                      </div>

                      <span className="text-xs text-slate-500">—</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-slate-300">
                        <BookOpen size={18} className="text-cyan-400" />
                        Notes
                      </div>

                      <span className="text-xs text-slate-500">—</span>
                    </div>
                  </div>
                )}

                {/* Activities */}
                {stat.type === "activities" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.025] p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-400">
                        <GraduationCap size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Knowledge Gained
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Learning through observation
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.025] p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/[0.08] text-cyan-400">
                        <Building2 size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Industry Exposure
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Exploring real-world workplaces
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Duration */}
                {stat.type === "duration" && (
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07]">
                        <span className="text-[9px] font-semibold tracking-wider text-cyan-400">
                          TOUR
                        </span>

                        <span className="text-xl font-bold text-white">
                          01
                        </span>
                      </div>

                      <div>
                        <p className="text-base font-semibold text-white">
                          One-day journey
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Educational tour experience
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 size={16} className="text-cyan-400" />
                      Tour duration recorded
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400/70 transition-all duration-500 group-hover:w-full" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
