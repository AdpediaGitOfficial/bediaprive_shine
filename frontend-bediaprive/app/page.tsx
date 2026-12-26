
import { Suspense } from "react";
import {
  HeroSection,
  PackagesSection,
  ReservationCTA,
  JourneySection,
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
        bannerUrl={experience.bannerImage}
      />
      <JourneySection imageSrc={experience.journeyImage[0]} />

      {/* Services Section */}
      <CraftedMomentsSection moments={experience.images} />
      <WhatsIncludedSection
        title="What's Included"
        subtitle="YOUR EXPERIENCE"
        items={experience.includes}
        columns={3}
      />

      {/* Packages Section */}
      <PackagesSection
        packages={experience.options}
        title="Celebrate Packages"
        subtitle="Curated Experiences"
      />

      {/* Reservation CTA */}
      <Suspense fallback={<div className="py-36 bg-black text-white">Loading...</div>}>
        <ReservationCTA experience={experience}  />
      </Suspense>

      <Footer />
    </main>
  );
}
