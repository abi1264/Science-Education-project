
import { GraduationCap, FlaskConical } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full rounded-lg bg-header-background px-3 py-2 shadow-sm sm:px-4 sm:py-3">
      <div className="flex items-center justify-between gap-2">
        {/* Brand and Educator Identity */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 sm:size-12 md:size-14">
            <GraduationCap className="size-7 text-header-icon sm:size-8 md:size-10" />
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-bold leading-tight text-white sm:text-lg md:text-2xl">
              Science and Technology Notes and Resources
            </span>

            <div className="mt-1 flex flex-col">
              <span className="text-[9px] font-medium uppercase tracking-wider text-white/60 sm:text-xs sm:tracking-widest">
                Science and Technology Educator
              </span>

              <span className="text-base font-extrabold leading-tight tracking-wide text-white sm:text-xl md:text-3xl">
                Abishek Thapa
              </span>
            </div>
          </div>
        </div>

        {/* Subject Identity */}
        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2 py-2 sm:gap-2 sm:px-3">
          <FlaskConical className="size-4 text-white sm:size-5" />

          <span className="hidden text-sm font-medium text-white sm:block">
            Science and Technology
          </span>
        </div>
      </div>
    </header>
  );
}
