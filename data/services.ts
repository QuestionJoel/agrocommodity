import type { IconName } from "@/components/icon";

export const services: {
  title: string;
  icon: IconName;
  image: string;
  description: string;
  detail: string;
}[] = [
  {
    title: "Commodity Sourcing",
    icon: "leaf",
    image: "/images/services/commodity-sourcing.webp",
    description: "Identifying agricultural commodities from potential Nigerian producers and suppliers.",
    detail: "We review the commodity, quantity, specifications and destination you require before exploring supply options. Availability remains subject to supplier confirmation.",
  },
  {
    title: "Quality Assurance",
    icon: "shield",
    image: "/images/services/quality-assurance.webp",
    description: "Coordinating quality checks against agreed buyer and market requirements.",
    detail: "We discuss sampling, inspection and testing arrangements according to the commodity and the buyer’s requirements.",
  },
  {
    title: "Export and Logistics",
    icon: "truck",
    image: "/images/services/export-logistics.webp",
    description: "Supporting export preparation and logistics coordination for agricultural commodities.",
    detail: "Documentation and delivery arrangements are discussed for each transaction and depend on the destination and agreed terms.",
  },
  {
    title: "Market Access",
    icon: "chart",
    image: "/images/services/market-access.webp",
    description: "Connecting Nigerian sourcing opportunities with domestic and international buyers.",
    detail: "We help prospective buyers and suppliers explore commercial opportunities based on their respective requirements.",
  },
  {
    title: "Supplier Partnerships",
    icon: "users",
    image: "/images/services/supplier-partnerships.webp",
    description: "Welcoming farmers, cooperatives and merchants interested in supplying agricultural commodities.",
    detail: "Suppliers can introduce their products and capabilities for discussion. Any commercial relationship depends on mutual review and agreement.",
  },
  {
    title: "Buyer Support",
    icon: "headset",
    image: "/images/services/buyer-support.webp",
    description: "Helping buyers communicate requirements and understand the sourcing process.",
    detail: "We discuss specifications, packaging, samples and delivery expectations before a commercial quotation is considered.",
  },
];

export const serviceProcess: { title: string; description: string; icon: IconName }[] = [
  { title: "Understand Your Need", description: "Discuss your commodity and trading requirements.", icon: "search" },
  { title: "Source and Coordinate", description: "Identify potential producers and suppliers.", icon: "leaf" },
  { title: "Ensure Quality", description: "Discuss checks against agreed specifications.", icon: "shield" },
  { title: "Trade and Export", description: "Review commercial terms and export arrangements.", icon: "truck" },
  { title: "Deliver Value", description: "Coordinate the arrangements agreed by the parties.", icon: "users" },
];
