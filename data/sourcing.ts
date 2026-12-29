import type { IconName } from "@/components/icon";

export const sourcingProcess: { title: string; short: string; description: string; icon: IconName }[] = [
  { title: "Share Your Requirement", short: "Receive Request", description: "Tell us the commodity, quality, quantity and market need.", icon: "clipboard" },
  { title: "Identify Potential Suppliers", short: "Find Suppliers", description: "We explore suitable farmers, cooperatives and aggregators.", icon: "users" },
  { title: "Coordinate Samples", short: "Arrange Samples", description: "We discuss sample availability for your evaluation.", icon: "package" },
  { title: "Verify Quality", short: "Check Quality", description: "We coordinate checks against agreed requirements.", icon: "shield" },
  { title: "Facilitate Transaction", short: "Agree Terms", description: "We support discussions on terms and delivery arrangements.", icon: "file" },
];

export const sourcingPanels: { title: string; description: string; image: string; icon: IconName }[] = [
  { title: "Our Supplier Network", description: "We seek to connect with farmers, producer groups, cooperatives and aggregators across Nigeria to explore sourcing options that meet buyer specifications.", image: "/images/sourcing/suppliers.webp", icon: "users" },
  { title: "Buyer Requirements", description: "We review your commodity type, grade, quantity, packaging and destination to identify potential supply options.", image: "/images/sourcing/buyers.webp", icon: "clipboard" },
  { title: "Quality and Sample Coordination", description: "We discuss representative samples and coordinate appropriate quality checks according to agreed specifications. Availability and testing arrangements remain subject to confirmation.", image: "/images/sourcing/quality.webp", icon: "shield" },
];
