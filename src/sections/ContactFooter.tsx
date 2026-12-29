import { Send } from "lucide-react";
import { Reveal } from "../components/shared/Reveal";

interface ContactFooterProps {
  onOpenConnect: () => void;
}

export const ContactFooter = ({ onOpenConnect }: ContactFooterProps) => {
  return (
    <footer id="contact" className="scroll-mt-20 pt-4">
      <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              AVAILABLE FOR FULL-STACK &amp; QA ROLES
            </span>
            <h2 className="mt-2 text-xl font-bold text-zinc-100">
              Ready to build &amp; ship reliable software?
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Open to full-time, internship, and commission-based Full-Stack or QA Engineering roles.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConnect}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_rgba(16,185,129,0.28)]"
          >
            <Send className="h-4 w-4" />
            Let&apos;s Connect
          </button>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-zinc-800/80 pt-4 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <span>Davao City, Philippines</span>
          <span>&copy; {new Date().getFullYear()} Kirby John Panasan</span>
        </div>
      </Reveal>
    </footer>
  );
};
