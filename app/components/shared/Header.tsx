
import { GraduationCap, FlaskConical, Award } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full rounded-lg bg-header-background p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        {/* Brand and Educator Identity */}
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 sm:size-14">
            <GraduationCap className="size-9 text-header-icon sm:size-10" />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold text-white sm:text-xl md:text-2xl">
              Science and Technology Notes
            </span>

            <span className="text-xs text-white/75 sm:text-sm">
              Class 9 & 10 | Science and Technology Learning Platform
            </span>

            <div className="mt-2">
              <span className="block text-xs font-medium uppercase tracking-widest text-white/60">
                Science and Technology Educator
              </span>

              <span className="text-xl font-extrabold tracking-wide text-white sm:text-2xl md:text-3xl">
                Abishek Thapa
              </span>
            </div>
          </div>
        </div>

        {/* Subject Identity */}
        <div className="flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-3 py-2">
          <FlaskConical className="size-5 text-white" />
          <span className="hidden text-sm font-medium text-white sm:block">
            Science and Technology
          </span>
        </div>
      </div>
    </header>
  );
}
