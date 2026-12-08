import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import IntensivePortal from "./IntensivePortal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "محاكي نُمو | NUMO Academic Simulator" },
  description: BRAND.metadataDescription,
  openGraph: {
    title: "محاكي نُمو | NUMO Academic Simulator",
    description: BRAND.metadataDescription,
    url: "https://numo-intensive-two.vercel.app/",
    images: [{ url: "https://d2ol7oe51mr4n9.cloudfront.net/user_387CgECRaZUrXUVQQOH52f4rZ37/9b3afed2-b6d1-4426-9f1c-08289354042c.png", width: 1536, height: 864, alt: "محاكي نُمو — منصة التدريب الأكاديمي" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "محاكي نُمو | NUMO Academic Simulator",
    description: BRAND.metadataDescription,
    images: ["https://d2ol7oe51mr4n9.cloudfront.net/user_387CgECRaZUrXUVQQOH52f4rZ37/9b3afed2-b6d1-4426-9f1c-08289354042c.png"],
  },
  robots: { index: false, follow: false },
};

export default function IntensivePage() {
  return <IntensivePortal />;
}
