"use client";

import React from "react";
import { Title, Subtitle } from "@/components/ui";
import { motion } from "framer-motion";
import { bottomToTop } from "@/lib/animations";
import RiseIn from "@/components/three-d/RiseIn";
import Tilt from "@/components/three-d/Tilt";
interface IncludedItem {
  id: string;
  title: string;
  description?: string;
}

interface WhatsIncludedSectionProps {
  title?: string;
  subtitle?: string;
  items: IncludedItem[];
  columns?: 2 | 3;
}

/**
 * WhatsIncludedSection Component
 * Single Responsibility: Displays what's included in a service/package
 * Interface Segregation: Only accepts necessary data structure
 */
const WhatsIncludedSection: React.FC<WhatsIncludedSectionProps> = ({
  title = "What's Included",
  subtitle = "YOUR EXPERIENCE",
  items,
  columns = 3,
}) => {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  };

  return (
    <section className="py-16 md:py-24 bg-black text-white">
      <div className="page-wrapper">
        {/* Header */}

        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Subtitle className=" md:mb-10 mb-6">{subtitle}</Subtitle>
            <Title
              bordered="true"
              borderColor="white"
              className="text-4xl md:text-5xl lg:text-6xl"
            >
              {title}
            </Title>
          </motion.div>
        </div>

        {/* Grid of Items */}
        <RiseIn className="pb-10">
          <div className={`grid ${gridCols[columns]} gap-8 md:gap-10`}>
            {items?.map((item, i) => (
              <IncludedItemCard key={i} item={item} />
            ))}
          </div>
        </RiseIn>
      </div>
    </section>
  );
};

/**
 * IncludedItemCard Component
 * Single Responsibility: Renders individual included item
 * Liskov Substitution: Can be replaced with custom card component
 */
interface IncludedItemCardProps {
  item: IncludedItem;
}

const IncludedItemCard: React.FC<IncludedItemCardProps> = ({ item }) => {
  return (
    <Tilt max={16} className="[--rest-rx:14deg] [--rest-ry:-7deg]">
      <div className="slab h-full border border-white/20 flex items-center justify-center p-6 md:p-10 hover:border-white transition-colors duration-300">
        <h3
          className="depth-layer text-lg md:text-2xl font-normal font-viaoda tracking-wide text-center"
          style={{ "--z": "28px" } as React.CSSProperties}
        >
          {item.title}
        </h3>
      </div>
    </Tilt>
  );
};

export default WhatsIncludedSection;
