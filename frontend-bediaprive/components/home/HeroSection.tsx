import React from "react";
import Image from "next/image";
import Link from "next/link";
import VaseSpin from "@/components/three-d/VaseSpin";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  /** Set on the success and failure pages, which show their own message. */
  buttonLink?: string;
}

const TAGLINE = "The World’s First Luxury Clay & Dine";

/** Puts "Clay & Dine" in the accent colour wherever the headline mentions it. */
const Headline = ({ text }: { text: string }) => (
  <>
    {text.split(/(clay\s*&\s*dine)/i).map((part, i) =>
      i % 2 ? (
        <span key={i} className="text-clay whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      )
    )}
  </>
);

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  description,
  shortDescription,
  buttonLink,
}) => {
  const isMessage = !!buttonLink;
  // A long short description from the dashboard reads as a sentence, not a headline.
  const fits = !!shortDescription && shortDescription.length <= 60;
  const headline = isMessage ? title : fits ? shortDescription : TAGLINE;
  const lead = isMessage || !fits ? shortDescription : "";

  return (
    <section id="top" className="clay-hero">
      <div className="clay-stage">
        <div className="clay-scene">
          <Image
            src="/images/clay/hero.webp"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover"
          />
          <VaseSpin />
        </div>
      </div>

      <header className="relative z-20 page-wrapper flex items-center justify-between gap-6 pt-5 md:pt-7">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt="Bedia Privé"
            width={290}
            height={146}
            priority
            className="h-[46px] md:h-[58px] w-auto logo-ink"
          />
        </Link>
        {!isMessage && (
          <>
            <nav aria-label="Main" className="hidden lg:flex gap-2">
              {[
                ["#journey", "The journey"],
                ["#studio", "The studio"],
                ["#packages", "Packages"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="px-3.5 py-3 transition-colors hover:text-clay">
                  {label}
                </a>
              ))}
            </nav>
            <a href="#booking" className="btn-clay min-h-[46px] px-6">
              Reserve
            </a>
          </>
        )}
      </header>

      <div className="clay-copy page-wrapper">
        <h1 className="clay-h1">
          <Headline text={headline} />
        </h1>
        {lead && <p className="mt-6 max-w-[24em] text-lg font-medium">{lead}</p>}
        {description && (
          <p className="mt-4 md:mt-6 max-w-[25em] text-base md:text-lg leading-relaxed">{description}</p>
        )}
        {isMessage ? (
          <Link href={buttonLink} className="btn-clay mt-6 md:mt-8">
            {subtitle}
          </Link>
        ) : (
          <>
            <a href="#packages" className="btn-clay mt-6 md:mt-8">
              Choose your evening
            </a>
            <p className="mt-5 text-[15px]">{subtitle}. Limited availability.</p>
          </>
        )}
      </div>

      <p className="clay-hint">Drag the vase to spin it</p>
    </section>
  );
};

export default HeroSection;
