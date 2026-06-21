type Props = {
  comingSoonLabel: string;
  onLabel: string;
  className?: string;
};

// Apple-styled badge. The app is not live yet, so this is a non-linking
// "coming soon" badge (Apple's marketing guidelines reserve the live badge for
// shipped apps). Swap to a real App Store link once the listing is published.
export default function AppStoreBadge({ comingSoonLabel, onLabel, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-2xl border border-content/15 bg-[#0b0a1f] px-5 py-3 text-white shadow-soft ${className}`}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.365 1.43c0 1.14-.42 2.2-1.12 2.98-.78.9-2.06 1.6-3.16 1.5-.13-1.1.42-2.25 1.06-2.95.74-.83 2.05-1.46 3.22-1.53zM20.7 17.2c-.55 1.28-.82 1.85-1.53 2.98-.99 1.57-2.39 3.53-4.13 3.55-1.54.02-1.94-1.01-4.03-1-2.09.01-2.53 1.02-4.07 1-1.74-.02-3.06-1.78-4.05-3.35C-.86 17.45-1.13 12.2 1.6 9.43c.97-1 2.27-1.63 3.68-1.65 1.6-.02 2.6 1.06 4.03 1.06 1.4 0 2.25-1.07 4.06-1.06.93.04 2.92.38 4.2 2.85-3.69 2.02-3.09 7.27.13 8.97z" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-medium text-white/70">{comingSoonLabel}</span>
        <span className="font-display text-lg font-semibold">{onLabel}</span>
      </span>
    </span>
  );
}
