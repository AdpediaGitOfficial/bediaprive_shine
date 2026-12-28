import React from "react";
import { Moment } from "@/types";
import MomentSlider from "./MomentSlider";

interface CraftedMomentsSectionProps {
  moments: Moment[];
  title?: string;
}

const CraftedMomentsSection: React.FC<CraftedMomentsSectionProps> = ({
  moments,
  title = "Moments that matter",
}) => {
  if (!moments?.length) return null;
  return (
    <section className="bg-sand text-ink pt-16 pb-14 md:pt-28 md:pb-20 overflow-hidden">
      <div className="page-wrapper">
        <h2 className="clay-h2">{title}</h2>
      </div>
      <MomentSlider moments={moments} />
    </section>
  );
};

export default CraftedMomentsSection;
