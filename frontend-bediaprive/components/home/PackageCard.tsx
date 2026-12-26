"use client";
import React from "react";
import Image from "next/image";
import { options } from "@/types";
import { Title } from "../ui";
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
    <div className="relative w-full h-full group cursor-pointer">
      
      {/* Background Image */}
      {pkg.image && (
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          className="object-cover"
        />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0 transition duration-300
        group-hover:bg-[#0000004D] group-hover:backdrop-blur-[71px]
        [mask-image:linear-gradient(to_top,black_30%,black_60%,transparent_100%)]
        [-webkit-mask-image:linear-gradient(to_top,black_30%,black_60%,transparent_100%)]"
      />

      <div className="relative z-10 flex flex-col h-full p-6 md:p-8 text-white">
        
        <div className="flex-1 flex flex-col justify-between items-center">
          
          {/* TITLE */}
          <div>

            {/* PRICE */}
            <h6 className="text-center mt-8 mb-6 font-euclid opacity-0 group-hover:opacity-100 transition duration-300">
              AED{" "}
              <span className="text-4xl md:text-5xl font-viaoda">
                {pkg.price}
              </span>
              /{pkg.priceDescription}
            </h6>
          </div>

          {/* FEATURES */}
          <div className="space-y-2 border-[0.7px] border-white/40 bg-black/30 p-6 opacity-0 group-hover:opacity-100 transition duration-300">
            {pkg.inclusions.map((inclusion, idx) => (
              <p
                key={idx}
                className="text-sm md:text-base text-gray-100 text-center font-euclid"
              >
                {inclusion}
              </p>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div>
          <button
            onClick={handleButtonClick}
            className="w-full mt-6 py-3 md:py-4 text-xl font-viaoda tracking-wide transition
            bg-black text-white group-hover:bg-white group-hover:text-black"
          >
            {pkg.title.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;