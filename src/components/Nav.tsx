import { profile, sections } from "@/lib/data";
import { getAssetPath } from "@/utils";

export default function Nav() {
  return (
    <>
    <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-semibold focus:text-ink">Skip to projects</a>
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-page/90 backdrop-blur">
      <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-display text-[17px] font-bold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-sun text-[13px]">MK</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav className="flex items-center gap-1 text-[13.5px] font-medium">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hidden rounded-full px-3 py-1.5 text-ink-body hover:bg-accent-sand md:inline-block">
              {s.label}
            </a>
          ))}
          <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="btn btn-sun ml-2 !py-1.5 !text-[13px]">
            Resume
          </a>
        </nav>
      </div>
    </header>
    </>
  );
}
