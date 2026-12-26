export interface NavigationItem {
  label: string
  href: string
}

export interface HeroSlide {
  id: string
  title: string
  subtitle: string
  description: string
  imageUrl: string
}
export interface GoogleReview {
  _id: string
  authorName: string
   placeId: string
  rating: number
  text: string
  profilePhotoUrl: string
  reviewTime: number
  media?: {
    videos?: string[]
    images?: string[]
  }
  source?: string
  isActive?: boolean
}

export interface ContentCard {
  id: string
  type: 'image' | 'cta' | 'imagecard'
  imageUrl?: string
  title?: string
  subtitle?: string
  description?: string
  ctaText?: string
  ctaLink?: string
}

export interface Testimonial {
  id: string
  author: string
  authorImage: string
  rating: number
  text: string
  daysAgo: number
  isVideo?: boolean
}

export interface FooterLink {
  label: string
  href: string
}

export interface SocialMedia {
  name: string
  icon: string
  href: string
}

export interface AboutSectionProps {
  title: string
  description: string
  imageUrl: string
  imagePosition?: "left" | "right"
}

export interface AboutPageData {
  hero: {
    title: string
    subtitle: string
    description: string
    imageUrl: string
    points: string
  }
  mission: AboutSectionProps & { imagePosition: "right" }
  vision: AboutSectionProps & { imagePosition: "left" }
  fullWidth: {
    title: string
    subtitle: string
    backgroundImageUrl: string
  }
}

export interface Product {
  id: string
  title: string
  price: number
  originalPrice?: number
  imageUrl: string
  videoUrl?: string
  category: string
  slug: string
  description?: string
  longDescription?: string
  materials?: MaterialOption[]
  materialDescriptions?: Record<string, string>
}

export interface MaterialOption {
  id: string
  name: string
  description?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  subtitle?: string
}

// Homepage Section Types
export interface ServiceFeature {
  id: string
  icon?: string
  label: string
  value: string | number
  description?: string
}

export interface Service {
  id: string
  title: string
  subtitle: string
  description: string
  imageUrl: string
  features: ServiceFeature[]
}

export type options = {
  _id: string;
  id?: string; // backward compatibility (old hardcoded shape)
  title: string;
  price: number;
  currency: string;
  priceDescription: string;
  image: string;
  description: string;
  inclusions: string[];
};

export interface Moment {
  _id: string
  image: string
  title?: string
}

export interface CTASection {
  title: string
  subtitle: string
  description?: string
  buttonText: string
  buttonLink: string
  backgroundImage?: string
}
export type Experience = {
  _id?: string; // API shape
  id?: string; // old hardcoded shape
  title: string;
  bannerImage: string;
  images:Moment[];
  categoryId: string;
  shortDescription: string;
  description: string;
  overview: string;
  defaultSlots: {
    _id?: string; // API shape
    id: string; // used by UI as the slot key
    label: string;
    startTime: string;
    endTime: string;
    capacity: number;
  }[];
  includes: {
    id: string;
    title: string;
  }[];
  nonAvailabilityDates: string[];
  nonAvailabilityDays: string[];
  options: options[];
  showOnHomepage: boolean;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  slug: string;
  journeyImage: string[];
};