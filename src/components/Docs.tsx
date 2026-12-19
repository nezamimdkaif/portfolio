import { ArrowUpRight, FileText } from "lucide-react";
import { docs } from "@/lib/data";
import { getAssetPath } from "@/utils";
import SectionHead from "./SectionHead";

export default function Docs() {
  return (
    <section id="docs" className="shell py-14">
      <SectionHead title="Reports and manuals" color="#FF8FB3" note="Written by me, with real data and screenshots." />
      <ul className="overflow-hidden rounded-2xl border-2 border-ink bg-white">
        {docs.map((d, i) => (
          <li key={d.href} className={i ? "border-t-2 border-dashed border-ink/20" : ""}>
            <a href={getAssetPath(d.href)} target="_blank" rel="noreferrer" className="group grid items-center gap-3 p-4 transition-colors hover:bg-accent-sand/50 sm:grid-cols-[40px_1fr_auto]">
              <span className="hidden h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-sun sm:grid">
                <FileText size={18} />
              </span>
              <span>
                <span className="block font-display text-[16.5px] font-bold text-ink">{d.title}</span>
                <span className="mt-0.5 block text-[13px] text-ink-soft">
                  {d.type} · {d.meta} · {d.date}
                </span>
              </span>
              <span className="flex items-center gap-1 text-[13px] font-semibold text-accent">
                Open PDF <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
