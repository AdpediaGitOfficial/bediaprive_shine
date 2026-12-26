import React from "react";
import { Service } from "@/types";
import ServiceCard from "./ServiceCard";
import { Title, Subtitle } from "@/components/ui";

interface ServicesSectionProps {
  services: Service[];
  title?: string;
  subtitle?: string;
}

/**
 * ServicesSection Component
 * Single Responsibility: Manages layout and rendering of multiple services
 * Open/Closed: Extensible for different layouts without modification
 */
const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  title = "Our Services",
  subtitle = "Experience Luxury",
}) => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="page-wrapper">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <Subtitle className="text-primary mb-3">{subtitle}</Subtitle>
          <Title className="text-4xl md:text-5xl mb-6">{title}</Title>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services?.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
