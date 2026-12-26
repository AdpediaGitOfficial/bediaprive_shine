import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/layout/Footer";
import { getExperienceBySlug } from "@/services/api";
import { notFound } from "next/navigation";

export default async function SuccessPage() {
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
      <HeroSection
        title="Booking Confirmed!"
        shortDescription="Your reservation was successful."
        description="We've received your booking and will be in touch shortly with details. We look forward to hosting you!"
        subtitle="Back to Home"
        buttonLink="/"
         bannerUrl={experience.bannerImage}
      />

      <Footer />
    </main>
  );
}
