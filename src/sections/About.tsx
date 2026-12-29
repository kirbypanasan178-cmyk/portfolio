import { Reveal } from "../components/shared/Reveal";

export const About = () => {
  return (
    <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
          01 / ABOUT ME
        </h2>
        <span className="font-mono text-[11px] text-zinc-500">MERN · QA · CpE</span>
      </div>

      <div className="space-y-3.5 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
        <p>
          I&apos;m a full-stack developer and quality-focused engineer working primarily in the{" "}
          <span className="font-medium text-zinc-100">MERN stack</span> and{" "}
          <span className="font-medium text-zinc-100">TypeScript</span>. Most of my recent work has
          gone into <span className="font-medium text-zinc-100">PharmaLink (Pharmacare)</span> — a
          B2B pharmacy e-commerce and admin platform with real inventory, real payments, and real
          production edge cases.
        </p>
        <p>
          On the backend, I engineer Express &amp; MongoDB APIs, Redis caching and order
          idempotency, and PayPal/PayMongo webhooks. On the quality side, I write{" "}
          <span className="font-medium text-zinc-100">Jest unit &amp; API tests</span> as I build
          and validate contracts and failure paths in{" "}
          <span className="font-medium text-zinc-100">Postman</span> before shipping.
        </p>
        <p>
          As a Computer Engineering student at the University of Mindanao, I&apos;ve also shipped
          desktop POS systems and IoT-connected mobile apps—giving me hands-on experience debugging
          across web, desktop, database, and hardware layers.
        </p>
      </div>
    </Reveal>
  );
};
