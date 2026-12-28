"use client";

import { useEffect, useRef } from "react";

/** The banner video from the dashboard, playing only while it is on screen. */
export default function HandsSection({ videoUrl }: { videoUrl?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React does not always set this attribute, and phones refuse to autoplay without it.
    video.muted = true;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <section className="bg-umber text-cream overflow-hidden grid lg:grid-cols-[5fr_8fr] items-center">
      <div className="px-5 md:px-10 lg:pl-[60px] lg:pr-0 min-[1601px]:!pl-20 pt-16 lg:py-24">
        <h2 className="clay-h2">Made by your own hands</h2>
        <p className="mt-6 max-w-[26em] text-lg text-[#d9c5b0]">
          Beginner-friendly guidance takes you from the first touch of wet clay to a one-of-one artwork.
          Your handmade piece is ready for collection as per timelines.
        </p>
      </div>
      <video
        ref={ref}
        src={videoUrl || "/videos/banner.mp4"}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Hands shaping clay on a potter's wheel"
        className="!max-w-none w-[108%] ml-[4%] my-10 lg:my-14 aspect-[16/11] object-cover rounded-[46%_54%_38%_62%/58%_44%_56%_42%]"
      />
    </section>
  );
}
