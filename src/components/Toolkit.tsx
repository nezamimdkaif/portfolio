import { skills } from "@/lib/data";
import SectionHead from "./SectionHead";

const C = ["#FFB627", "#2CCFA8", "#4EB4FF", "#FF8FB3", "#FF6B4A", "#FFE3A3"];

// Where each group of tools was actually used (projects and experience on this page).
const USED: Record<string, string> = {
  "UAV systems": "Multirotor builds, VTOL, flight-log analysis",
  "Testing and analysis": "Flight-log analysis, precision landing, eYRC",
  "Embedded and interfaces": "Flight-control firmware, IRoC-U ground station",
  Software: "Drone SLAM Simulator, precision landing, eYRC",
  Tools: "Internship report, simulator manual, firmware builds",
};

export default function Toolkit() {
  return (
    <section id="toolkit" className="shell py-14">
      <SectionHead title="Toolkit" color="#4EB4FF" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*:last-child]:lg:col-span-1">
        {skills.map((s, i) => (
          <div key={s.area} className="flex flex-col rounded-2xl border-2 border-ink bg-white p-4">
            <p className="flex items-center gap-2 font-display text-[15px] font-bold text-ink">
              <span className="h-3 w-3 rounded-sm border-2 border-ink" style={{ background: C[i % C.length] }} />
              {s.area}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {s.items.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            {USED[s.area] && (
              <p className="mt-3 border-t border-dashed border-ink/20 pt-2.5 text-[13.5px] text-ink-soft">
                <span className="font-semibold text-ink">Used in:</span> {USED[s.area]}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
