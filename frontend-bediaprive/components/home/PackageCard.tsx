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

  return (
    <article className="flex flex-col">
      <Tilt max={7} className="clay-photo aspect-[4/5]">
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-sand">
          {pkg.image && (
            <Image
              src={pkg.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </Tilt>

      <div className="mt-8 flex items-baseline justify-between gap-3">
        <h3 className="clay-h3">{pkg.title}</h3>
        <p className="shrink-0 text-taupe">
          <span className="text-xl font-medium text-ink">AED {pkg.price}</span>
          {pkg.priceDescription && <> / {pkg.priceDescription}</>}
        </p>
      </div>

      {!!pkg.inclusions?.length && (
        <ul className="mt-4 mb-7 text-taupe">
          {pkg.inclusions.map((inclusion, idx) => (
            <li key={idx} className="border-t border-ink/15 py-2.5">
              {inclusion}
            </li>
          ))}
        </ul>
      )}

      <button type="button" onClick={handleButtonClick} className="btn-clay mt-auto w-full">
        Reserve {pkg.title}
      </button>
    </article>
  );
};

export default PackageCard;
