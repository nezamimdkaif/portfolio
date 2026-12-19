import { Planet } from "./Space";

/* Mission-panel style section label: mono code + planet marker + heading. */
export default function SectionHead({ title, color, note }: { title: string; color: string; note?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="h-sec flex items-center gap-3">
          <Planet color={color} className="h-8 w-8 shrink-0" /> {title}
        </h2>
      </div>
      {note && <p className="max-w-[420px] text-[14px] text-ink-soft">{note}</p>}
    </div>
  );
}
