"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Moment } from "@/types";
import { Content } from "../ui";

interface MomentCardProps {
  moment: Moment;
  onHover?: (isHovered: boolean) => void;
}

/**
 * MomentCard Component
 * Single Responsibility: Renders individual moment card with image and title
 * Open/Closed: Extensible via onHover callback without modification
 */
const MomentCard: React.FC<MomentCardProps> = ({ moment, onHover }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover?.(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    onHover?.(false);
  };

  return (
    <div
      className="flex flex-col gap- group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-[380px] rounded-[48%_52%_46%_54%/34%_38%_36%_40%]">
        <Image
          src={moment.image}
          alt={moment.title ?? "Moment image"}
          fill
          sizes="280px"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300" />
      </div>

        <Content
          className={`text-center mt-6 font-normal transition-all duration-300 `}
        >
          {moment.title}
        </Content>
    </div>
  );
};

export default MomentCard;
