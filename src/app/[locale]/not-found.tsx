import Link from "next/link";
import LunoMascot from "@/components/LunoMascot";
import Starfield from "@/components/Starfield";

export default function NotFound() {
  return (
    <section className="luno-sky relative grid min-h-[70vh] place-items-center overflow-hidden px-6 text-center">
      <Starfield />
      <div className="relative">
        <div className="mb-6 flex justify-center">
          <LunoMascot size={120} mood="sleepy" idPrefix="nf" />
        </div>
        <p className="font-display text-6xl font-bold text-content">404</p>
        <p className="mt-3 max-w-sm text-content-secondary">
          this little corner of the night sky is empty. let&rsquo;s find your way back.
        </p>
        <Link
          href="/en"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-on-primary shadow-soft transition-transform hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
