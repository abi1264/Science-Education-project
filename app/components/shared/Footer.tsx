import { GraduationCap, Heart } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="rounded-lg bg-header-background p-2 md:p-4">
      <div className="flex flex-col items-center justify-between gap-0 md:gap-5 md:flex-row">

        {/* Platform Description */}
        <div className="flex items-center gap-2 text-center text-xs text-white sm:text-sm md:text-left">
          <GraduationCap className="size-5 shrink-0" />
          <span>
            Built for Class 9 & 10 Science Students
          </span>
        </div>

        {/* Contact */}
        <a
          href="https://wa.me/9761807892"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl px-3 py-2 text-sm text-white transition-transform duration-300 hover:scale-105"
        >
          <FaWhatsapp size={22} className="text-green-500" />
          Contact us
        </a>

        {/* Copyright */}
        <div className="text-center text-xs text-white sm:text-sm">
          © 2026 Science Notes. All rights reserved.
        </div>
      </div>

    </footer>
  );
}