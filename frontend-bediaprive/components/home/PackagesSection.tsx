"use client";

import React from "react";
import { options } from "@/types";
import PackageCard from "./PackageCard";
import { Title, Subtitle, Content } from "@/components/ui";
import { useEqualHeight } from "@/hooks/useEqualHeight";
import { bottomToTop } from "@/lib/animations";
import { motion } from "framer-motion";
interface PackagesSectionProps {
  packages: options[];
  title?: string;
  subtitle?: string;
  description?: string;
}

const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  title = "Curated Packages",
  subtitle = "Select Your Experience",
  description = "Each package includes the complete Bedia Privé experience with varying levels of culinary refinement.",
}) => {
  const { refs, maxHeight } = useEqualHeight<HTMLDivElement>();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="page-wrapper">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
           <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
          <Subtitle className="md:mb-10 mb-6 !text-black">
            {subtitle}
          </Subtitle>

          <Title
            bordered="true"
            borderColor="black"
            className="text-4xl md:text-5xl lg:text-6xl !text-black"
          >
            {title}
          </Title>

          <Content className="!text-black mt-5 pb-5">
            {description}
          </Content>
          </motion.div>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {packages?.map((pkg, index) => (
           <div
  key={pkg._id || pkg.id}
  ref={(el) => {
    refs.current[index] = el;
  }}
  style={{
    height: typeof window !== "undefined" && window.innerWidth >= 1024
      ? maxHeight || "auto"
      : "auto",
  }}
  className="transition-all duration-300"
>
  <PackageCard package={pkg} />
</div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;