"use client";

import React from "react";
import { Moment } from "@/types";
import { Title, Subtitle } from "@/components/ui";
import MomentSlider from "./MomentSlider";
import { bottomToTop } from "@/lib/animations";
import { motion } from "framer-motion";
interface CraftedMomentsSectionProps {
  moments: Moment[];
  title?: string;
  subtitle?: string;
  sectionSubtitle?: string;
}

/**
 * CraftedMomentsSection Component
 * Single Responsibility: Orchestrates the moments gallery section layout
 * Interface Segregation: Only accepts necessary data
 * Dependency Inversion: Delegates rendering to specialized components
 */
const CraftedMomentsSection: React.FC<CraftedMomentsSectionProps> = ({
  moments,
  title = "Moments That Matter",
  subtitle = "CRAFTED FOR",
  sectionSubtitle = "Capture Every Experience",
}) => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="page-wrapper">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
           <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
          <Subtitle className="!text-black md:mb-10 mb-6">
            {subtitle}
          </Subtitle>
          <Title bordered="true" borderColor="black" className="text-4xl md:text-5xl lg:text-[90px] leadingnone !text-black">
            {title}
          </Title>
          </motion.div>
        </div>

        {/* Slider Component */}
        <MomentSlider moments={moments} />
      </div>
    </section>
  );
};

export default CraftedMomentsSection;
