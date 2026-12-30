import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://atmaram.live",
  ),
  title: "Atmaram Korgaonkar | DevOps Engineer",
  description:
    "Explore my AWS, Terraform, Kubernetes and GitOps projects, from network design to application delivery and monitoring.",
  openGraph: {
    title: "Atmaram Korgaonkar | DevOps Engineer",
    description: "Cloud infrastructure and automation projects",
    images: ["/cloud.webp"],
  },
  icons: { icon: "/logo.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
