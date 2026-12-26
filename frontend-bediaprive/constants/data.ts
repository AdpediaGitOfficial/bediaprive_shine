import {
  FooterLink,
  SocialMedia,
  CTASection,
} from "@/types";


export const footerLinks: FooterLink[] = [
  { label: "Contact Us", href: "/contact" },
  { label: "About Us", href: "/about" },
  { label: "Faq", href: "/faq" },
  { label: "Terms & Conditions", href: "/terms" },
];

export const socialMedia: SocialMedia[] = [
  {
    name: "Instagram",
    icon: "/images/icons/insta.svg",
    href: "https://www.instagram.com/bediaprive/ ",
  },
];

export const openingHours = {
  weekdays: {
    days: "Tuesday - Sunday",
    hours: "2:00 p.m. - 10:00 p.m.",
  },
};

// Homepage Packages
// export const homePackages: Package[] = [
//   {
//     id: "1",
//     title: "Classic",
//     description: "Perfect for a simple and elegant pottery experience",
//     price: 549,
//     features: [
//       "1 glass of non-alcoholic champagne per person",
//       "1 glass bottle of still water",
//       "Brie cheese",
//       "Mixed premium nuts",
//       "Fresh baguette bread",
//     ],
//     imageUrl: "/images/packages/1.jpg",
//     cta: {
//       text: " Reserve Classic",
//       link: "/packages/classic",
//     },
//   },
//   {
//     id: "2",
//     title: "Signature",
//     description: "A refined experience with premium selections",
//     price: 649,
//     features: [
//       "1 bottle of non-alcoholic champagne (serves 2)",
//       "Cheese platter: 3 premium cheeses",
//       "Seasonal fruit platter",
//       "Mixed premium nuts",
//       "Dried fruits: figs & apricots",
//       "Fresh baguette bread",
//       "1 glass bottle of still water (VOSS)",
//     ],
//     imageUrl: "/images/packages/2.jpg",
//     cta: {
//       text: "Reserve Signature",
//       link: "/packages/signature",
//     },
//   },
//   {
//     id: "3",
//     title: "Prestige",
//     description: "A luxurious pottery and dining experience",
//     price: 899,
//     features: [
//       "1 bottle of non-alcoholic champagne (serves 2)",
//       "Premium cheese platter: 5 selected cheeses",
//       "Premium seasonal fruit platter",
//       "Mixed premium nuts",
//       "Dried fruits: figs & apricots",
//       "Grissini sticks",
//       "Gourmet jam",
//       "Premium Patchi chocolates",
//       "Fresh baguette bread",
//       "1 glass bottle of still water (VOSS)",
//       "1 glass bottle of sparkling water (VOSS)",
//     ],
//     imageUrl: "/images/packages/3.jpg",
//     cta: {
//       text: "Reserve Prestige",
//       link: "/packages/prestige",
//     },
//   },
// ]

// CTA Section
export const homeReservationCTA: CTASection = {
  title: "Reserve Your Experience",
  subtitle: "Moments That Matter",
  description:
    "Crafted for those seeking more than ordinary moments. Your journey into luxury and creativity awaits.",
  buttonText: "Reserve Now",
  buttonLink: "/reservation",
  backgroundImage: "/images/cta-background.jpg",
};
