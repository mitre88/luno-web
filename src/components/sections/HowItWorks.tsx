import Reveal from "@/components/Reveal";
import PhoneMockup, { type PhoneTexts } from "@/components/PhoneMockup";

type Step = { title: string; desc: string };
type HowTexts = {
  eyebrow: string;
  title: string;
  steps: Step[];
};

const VARIANTS = ["home", "breathe", "affirmation"] as const;

export default function HowItWorks({
  t,
  phone,
}: {
  t: HowTexts;
  phone: PhoneTexts;
}) {
  return (
    <section id="how" className="bg-base">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
            {t.eyebrow}
          </span>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-content sm:text-5xl">
            {t.title}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {t.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="rounded-[2.6rem] border border-separator/50 bg-elevated/40 p-3 shadow-soft">
                  <PhoneMockup
                    variant={VARIANTS[i] ?? "home"}
                    texts={phone}
                    idPrefix={`how-${i}`}
                    className="!w-[200px] sm:!w-[210px]"
                  />
                </div>
                <span className="font-display absolute -left-2 -top-2 grid h-11 w-11 place-items-center rounded-full bg-primary text-lg font-bold text-on-primary shadow-soft">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display mt-7 text-xl font-bold text-content">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-xs leading-relaxed text-content-secondary">
                {step.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
