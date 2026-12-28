import React from "react";

interface IncludedItem {
  id: string;
  title: string;
  description?: string;
}

interface WhatsIncludedSectionProps {
  title?: string;
  items: IncludedItem[];
}

const WhatsIncludedSection: React.FC<WhatsIncludedSectionProps> = ({ title = "What’s included", items }) => {
  if (!items?.length) return null;
  return (
    <section className="bg-clay text-cream py-16 md:py-28">
      <div className="page-wrapper grid lg:grid-cols-[4fr_8fr] gap-10 lg:gap-[5vw]">
        <h2 className="clay-h2">{title}</h2>
        <ul className="grid sm:grid-cols-2 gap-x-12 border-t border-cream/30">
          {items.map((item, i) => (
            <li key={i} className="border-b border-cream/30 py-6 text-[22px] md:text-[26px] leading-tight tracking-[-0.01em]">
              {item.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhatsIncludedSection;
