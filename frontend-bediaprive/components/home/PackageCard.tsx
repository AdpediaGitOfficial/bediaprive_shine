"use client";
import React from "react";
import Image from "next/image";
import { options } from "@/types";
import Tilt from "@/components/three-d/Tilt";
import { usePackageContext } from "@/contexts/PackageContext";

interface PackageCardProps {
  package: options;
}

const PackageCard: React.FC<PackageCardProps> = ({ package: pkg }) => {
  const { setSelectedPackageId } = usePackageContext();

  const handleButtonClick = () => {
    setSelectedPackageId(pkg._id);

    setTimeout(() => {
      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const layer = (z: number) => ({ "--z": `${z}px` }) as React.CSSProperties;

  return (
    <Tilt max={8} className="h-full">
      <div className="absolute inset-0 overflow-hidden bg-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.55)]">
        {pkg.image && (
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.15)_40%,rgba(0,0,0,0.6)_100%)]" />
      </div>

      <div className="relative flex flex-col h-full min-h-[540px] p-6 pb-10 md:p-8 md:pb-12 text-white [transform-style:preserve-3d]">
        <h6 className="depth-layer text-center mt-4 mb-10 font-euclid" style={layer(60)}>
          AED{" "}
          <span className="text-4xl md:text-5xl font-viaoda">{pkg.price}</span>
          /{pkg.priceDescription}
        </h6>

        {!!pkg.inclusions?.length && (
          <div
            className="depth-layer mt-auto w-full space-y-2 border-[0.7px] border-white/40 bg-black/70 p-6"
            style={layer(35)}
          >
            {pkg.inclusions.map((inclusion, idx) => (
              <p key={idx} className="text-sm md:text-base text-gray-100 text-center font-euclid">
                {inclusion}
              </p>
            ))}
          </div>
        )}

        <button
          onClick={handleButtonClick}
          className={`depth-layer w-full py-3 md:py-4 text-xl font-viaoda tracking-wide transition-colors
          bg-black text-white hover:bg-white hover:text-black ${pkg.inclusions?.length ? "mt-6" : "mt-auto"}`}
          style={layer(75)}
        >
          {pkg.title.toUpperCase()}
        </button>
      </div>
    </Tilt>
  );
};

export default PackageCard;
