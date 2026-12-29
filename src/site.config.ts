import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Kettle Ridge Heating & Air",
  tagline: "Same-day heating and cooling repair, with your options in writing.",
  description: "Kettle Ridge Heating & Air repairs and installs furnaces, air conditioners, heat pumps and ductless mini-splits in Aurora and the east Denver suburbs. Same-day repair calls and written good-better-best options.",
  url: "https://example.com",
  businessType: "hvac",
  look: "rounded",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(720) 555-0142",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Aurora",
      state: "CO",
      zip: "80012",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "07:00", closes: "18:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "08:00", closes: "14:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "aurora", name: "Aurora", kind: "city" },
      { id: "centennial", name: "Centennial", kind: "city" },
      { id: "parker", name: "Parker", kind: "city" },
      { id: "commerce-city", name: "Commerce City", kind: "city" },
      { id: "arapahoe-county", name: "Arapahoe County", kind: "county" },
    ],
  },
  services: [
    { id: "furnace-repair", name: "Furnace repair", description: "We diagnose no-heat calls, short cycling and ignition problems, and give you written prices before any work starts." },
    { id: "ac-repair", name: "AC repair", description: "Our vans carry common capacitors, motors and contactors, so most air conditioner repairs are finished on the first visit." },
    { id: "heat-pump-installation", name: "Heat pump installation", description: "We install cold-climate heat pumps, either alone or paired with a gas furnace, and size each one to your house." },
    { id: "ductless-mini-splits", name: "Ductless mini-splits", description: "Mini-splits heat and cool garages, additions, basements and rooms your ductwork never reached." },
    { id: "furnace-and-ac", name: "Furnace and AC replacement", description: "When repair no longer makes sense, you get good, better and best options with equipment and prices side by side." },
    { id: "seasonal-tune-ups", name: "Seasonal tune-ups", description: "An AC check in spring and a furnace check in fall, each with cleaning, safety tests and a written report with photos." },
    { id: "yearly-maintenance-plan", name: "Yearly maintenance plan", description: "For $189 a year you get both tune-ups, priority scheduling, no diagnostic fee and 15% off repairs." },
    { id: "indoor-air-quality", name: "Indoor air quality", description: "Media filter cabinets, whole-home humidifiers and air purifiers, recommended only after we test your home." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
