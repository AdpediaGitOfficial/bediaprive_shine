"use client";

import React from "react";
import { options } from "@/types";
import PackageCard from "./PackageCard";
import { Title, Subtitle, Content } from "@/components/ui";
import RiseIn from "@/components/three-d/RiseIn";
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
        <RiseIn className="pb-14">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-8">
            {packages?.map((pkg) => (
              <div
                key={pkg._id || pkg.id}
                className="lg:[&:nth-child(3n+1)]:[--rest-ry:9deg] lg:[&:nth-child(3n)]:[--rest-ry:-9deg]"
              >
                <PackageCard package={pkg} />
              </div>
            ))}
          </div>
        </RiseIn>
      </div>
    </section>
  );
};

export default PackagesSection;