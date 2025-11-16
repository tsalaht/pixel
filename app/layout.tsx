import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import Particles from "@/components/ui/Particles";
import { MainNav } from "../components/MainNav";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixel Studio",
  description:
    "Pixel Studio crafts immersive digital experiences for modern brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();

  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        <div className="global-background" aria-hidden="true">
          <Particles
            particleCount={500}
            particleSpread={10}
            speed={0.05}
            alphaParticles
            particleBaseSize={100}
            sizeRandomness={1}
            cameraDistance={10}
            moveParticlesOnHover
            particleHoverFactor={3}
            particleColors={["#F18A27"]}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          />
        </div>
        <div className="site-wrapper">
          <header className="site-header">
            <Link href="/" className="site-brand" aria-label="Pixel Studio home">
              <Image
                src="/logo.svg"
                alt="Pixel Studio"
                width={180}
                height={90}
                priority
              />
            </Link>
            <MainNav />
            <div className="header-actions">
              <Link href="/shop" className="header-shop" aria-label="Visit the shop">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fill="currentColor"
                    d="M7 4a5 5 0 0 1 10 0h3a1 1 0 0 1 .97 1.24l-2 8A1 1 0 0 1 18 14H6a1 1 0 0 1-.97-1.24l2-8A1 1 0 0 1 7 4Zm2 0h6a3 3 0 0 0-6 0ZM6.18 16h11.64a2 2 0 0 1 1.98 2.28l-.28 2A2.5 2.5 0 0 1 17.05 22H6.95a2.5 2.5 0 0 1-2.47-1.72l-.28-2A2 2 0 0 1 6.18 16Z"
                  />
                </svg>
                <span>Shop</span>
              </Link>
              <details className="language-switcher">
                <summary aria-label="Select language">
                  <span className="language-flag" role="img" aria-hidden="true">
                    🇬🇧
                  </span>
                  <span>EN</span>
                </summary>
                <div className="language-switcher__menu" role="menu">
                  <Link href="?lang=en" role="menuitem">
                    <span className="language-flag" role="img" aria-hidden="true">
                      🇬🇧
                    </span>
                    English
                  </Link>
                  <Link href="?lang=fr" role="menuitem">
                    <span className="language-flag" role="img" aria-hidden="true">
                      🇫🇷
                    </span>
                    Français
                  </Link>
                </div>
              </details>
            </div>
          </header>

          <main className="site-main">{children}</main>

          <footer className="site-footer">
            <span>© {currentYear} Pixel Studio. All rights reserved.</span>
            <nav aria-label="Footer navigation">
              <Link href="/portfolio">Our Work</Link>
              <Link href="/about-us">Team</Link>
              <Link href="/shop">Shop</Link>
              <Link href="mailto:hello@pixelstudio.com">Contact</Link>
            </nav>
          </footer>
        </div>
      </body>
    </html>
  );
}
