import { AuspiciousDates } from "@houyat/components/AuspiciousDates";
import { defaultAlmanacDate } from "@houyat/lib/almanac";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Auspicious Dates · Hou Yat",
  description: "A 2026–2028 wedding date finder using a traditional lunar almanac reference.",
  alternates: { canonical: "/houyat/dates" },
  openGraph: {
    title: "Auspicious Dates · Hou Yat",
    url: "https://afterthebeepstudio.ca/houyat/dates",
  },
};

export default function DatesPage() {
  return <AuspiciousDates initialDate={defaultAlmanacDate()} />;
}
