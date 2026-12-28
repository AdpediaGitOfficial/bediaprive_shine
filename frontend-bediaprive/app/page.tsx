
import { Suspense } from "react";
import {
  HeroSection,
  PackagesSection,
  ReservationCTA,
  JourneySection,
  HandsSection,
  StudioSection,
  CraftedMomentsSection,
  WhatsIncludedSection,
  
} from "@/components/home";
import Footer from "@/components/layout/Footer";
import { getExperienceBySlug } from "@/services/api";

import { notFound } from "next/navigation";

export default async function Home() {
  // Fetch experience data from API on page load
  let experience;
  try {
    experience = await getExperienceBySlug();
  } catch (err: any) {
    // if the backend returned a 404, reroute to the built‑in not-found UI
    if (err?.status === 404 || err?.message === "NotFound") {
      notFound();
    }
    // rethrow other errors to be handled by Next's error boundary
    throw err;
  }
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title={experience.title}
        subtitle="VIP Access Only"
        shortDescription={experience.shortDescription}
        description={experience.description}
      />
      <JourneySection />
      <HandsSection videoUrl={experience.bannerImage} />
      <StudioSection imageSrc={experience.journeyImage?.[0]} />

      {/* Services Section */}
      <CraftedMomentsSection moments={experience.images} />
      <WhatsIncludedSection
        items={experience.includes}
      />

      {/* Packages Section */}
      <PackagesSection
        packages={experience.options}
      />

      {/* Reservation CTA */}
      <Suspense fallback={<div className="py-36 bg-sand text-ink">Loading...</div>}>
        <ReservationCTA experience={experience}  />
      </Suspense>

      <Footer />
    </main>
  );
}
