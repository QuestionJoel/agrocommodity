import type { IconName } from "@/components/icon";

export const qualityParameters: { title: string; description: string; icon: IconName }[] = [
  { title: "Moisture", description: "Discuss moisture limits for the product and intended market.", icon: "drop" },
  { title: "Purity", description: "Review clean product content against agreed criteria.", icon: "leaf" },
  { title: "Foreign Matter", description: "Consider unwanted material and agreed tolerances.", icon: "search" },
  { title: "Colour", description: "Assess appearance against buyer preferences.", icon: "eye" },
  { title: "Grade", description: "Confirm the requested grade for each transaction.", icon: "layers" },
];

export const qualityPanels: { title: string; description: string; icon: IconName; image: string }[] = [
  { title: "Sampling Procedures", description: "Discuss representative sampling from proposed lots and agree how samples will be collected and identified.", icon: "flask", image: "/images/quality-assurance/sampling.webp" },
  { title: "Physical Inspection", description: "Coordinate visual checks for cleanliness, uniformity and visible defects against buyer requirements.", icon: "eye", image: "/images/quality-assurance/inspection.webp" },
  { title: "Laboratory Testing Coordination", description: "Where testing is required, discuss independent laboratory arrangements and the scope of analysis. Availability and results require confirmation.", icon: "flask", image: "/images/quality-assurance/laboratory.webp" },
  { title: "Packaging and Storage", description: "Review packaging and storage requirements to help protect the commodity during handling and delivery.", icon: "package", image: "/images/quality-assurance/packaging.webp" },
  { title: "Traceability", description: "Discuss available records of origin, lot identification and handling with suppliers for each enquiry.", icon: "pin", image: "/images/quality-assurance/traceability.webp" },
  { title: "Buyer Specific Requirements", description: "Agree on specifications, packaging, documentation and destination requirements before considering a transaction.", icon: "clipboard", image: "/images/quality-assurance/buyer.webp" },
];

export const qualityProcess: { title: string; icon: IconName }[] = [
  { title: "Understand Requirements", icon: "clipboard" },
  { title: "Review Suppliers", icon: "users" },
  { title: "Coordinate Samples", icon: "flask" },
  { title: "Inspect and Verify", icon: "shield" },
  { title: "Review Packaging", icon: "package" },
  { title: "Coordinate Delivery", icon: "truck" },
];
