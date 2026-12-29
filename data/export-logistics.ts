import type { IconName } from "@/components/icon";

export const exportServices: { title: string; description: string; image: string; icon: IconName }[] = [
  { title: "Commodity Preparation", description: "Coordinate discussions on cleaning, sorting and grading against agreed buyer requirements.", image: "preparation", icon: "leaf" },
  { title: "Packaging and Storage", description: "Review suitable packaging, labelling and storage conditions for the commodity and destination.", image: "packaging", icon: "package" },
  { title: "Export Documentation", description: "Identify documents relevant to each shipment, including origin and phytosanitary documents where applicable.", image: "documentation", icon: "file" },
  { title: "Inland Transportation", description: "Discuss transport options from sourcing locations to agreed storage or export points.", image: "transport", icon: "truck" },
  { title: "International Freight Coordination", description: "Explore sea or air freight arrangements with service providers based on volume and destination.", image: "freight", icon: "globe" },
  { title: "Shipping Terms (Incoterms)", description: "Discuss the responsibilities and costs under the trade term agreed for each transaction.", image: "terms", icon: "users" },
];

export const exportProcess: { title: string; short: string; icon: IconName }[] = [
  { title: "Receive Requirement", short: "Receive Requirement", icon: "clipboard" },
  { title: "Source and Prepare", short: "Source & Prepare", icon: "leaf" },
  { title: "Quality Check", short: "Quality Check", icon: "shield" },
  { title: "Documentation Coordination", short: "Document", icon: "file" },
  { title: "Logistics Arrangement", short: "Arrange Freight", icon: "truck" },
  { title: "Delivery to Buyer", short: "Coordinate Delivery", icon: "globe" },
];

export const tradeTerms = ["EXW", "FCA", "FOB", "CFR", "CIF"];
export const prospectiveMarkets = ["China", "India", "Turkey", "UAE", "EU"];
