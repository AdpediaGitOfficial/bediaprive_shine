import React from "react";
import Image from "next/image";
import { Service, ServiceFeature } from "@/types";
import { Title, Subtitle, Content } from "@/components/ui";

interface ServiceFeatureDisplayProps {
  feature: ServiceFeature;
}

/**
 * ServiceFeatureDisplay Component
 * Single Responsibility: Displays a single service feature
 * Interface Segregation: Only receives what's needed
 */
const ServiceFeatureDisplay: React.FC<ServiceFeatureDisplayProps> = ({
  feature,
}) => {
  return (
    <div className="flex flex-col items-center text-center">
      {feature.icon && (
        <div className="text-4xl mb-3">{feature.icon}</div>
      )}
      <p className="font-semibold text-lg mb-1">{feature.label}</p>
      <p className="text-2xl font-bold text-primary mb-2">{feature.value}</p>
      {feature.description && (
        <Content className="text-sm text-gray-600">
          {feature.description}
        </Content>
      )}
    </div>
  );
};

interface ServiceCardProps {
  service: Service;
}

/**
 * ServiceCard Component
 * Single Responsibility: Displays a single service with features
 * Composition: Uses ServiceFeatureDisplay for each feature
 */
const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
      {/* Service Image */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src={service.imageUrl}
          alt={service.title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Service Content */}
      <div className="p-8">
        <Subtitle className="text-primary mb-2">{service.subtitle}</Subtitle>
        <Title className="text-3xl mb-3">{service.title}</Title>
        <Content className="text-gray-600 mb-8">{service.description}</Content>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-6">
          {service?.features?.map((feature) => (
            <ServiceFeatureDisplay key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
