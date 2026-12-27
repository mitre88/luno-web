import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { APP_STORE_URL } from "@/lib/appStore";

type Props = {
  locale: Locale;
  label: string;
  height?: number;
};

// Width of each official badge artwork at its original 40 px height.
const ARTWORK_WIDTH: Record<Locale, number> = {
  en: 119.66407,
  es: 119.66407,
  fr: 126.50751,
};

// Official App Store badge in the page language, linked to the listing.
// The artwork is scaled to the requested height and otherwise unmodified.
export default function AppStoreBadge({ locale, label, height = 52 }: Props) {
  return (
    <a
      href={APP_STORE_URL}
      aria-label={label}
      rel="noopener"
      className="inline-block shrink-0"
    >
      <Image
        src={`/badge-${locale}.svg`}
        alt=""
        width={Math.round((ARTWORK_WIDTH[locale] / 40) * height)}
        height={height}
        unoptimized
      />
    </a>
  );
}
