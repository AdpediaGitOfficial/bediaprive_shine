import React from "react";
import { options } from "@/types";
import PackageCard from "./PackageCard";

interface PackagesSectionProps {
  packages: options[];
  title?: string;
  description?: string;
}

const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  title = "Choose your evening",
  description = "Each package includes the complete Bedia Privé experience with varying levels of culinary refinement.",
}) => {
  return (
    <section id="packages" className="bg-pale text-ink py-16 md:py-28">
      <div className="page-wrapper">
        <h2 className="clay-h2">{title}</h2>
        <p className="mt-5 max-w-[32em] text-lg text-taupe">{description}</p>
        <div className="mt-12 md:mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-x-[3.4vw] gap-y-16">
          {packages?.map((pkg) => (
            <PackageCard key={pkg._id || pkg.id} package={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
