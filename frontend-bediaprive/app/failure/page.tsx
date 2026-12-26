import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import Footer from "@/components/layout/Footer";
import { getExperienceBySlug } from "@/services/api";
import { notFound } from "next/navigation";

export default async function FailurePage() {

  const errorMessage =  "Something went wrong. Please try again later.";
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
        title="Booking Failed"
        shortDescription={errorMessage}
        description="We were unable to complete your booking. You may retry or contact support for assistance."
        subtitle="Back to Home"
        buttonLink="/"
         bannerUrl={experience.bannerImage}
      />

      <Footer />
    </main>
  );
}
