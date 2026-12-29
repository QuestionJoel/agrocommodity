import type { IconName } from "@/components/icon";

export const coreValues: { name: string; icon: IconName; meaning: string }[] = [
  { name: "Integrity", icon: "shield", meaning: "Clear and honest communication." },
  { name: "Quality", icon: "target", meaning: "Attention to agreed product requirements." },
  { name: "Partnership", icon: "users", meaning: "Respectful commercial relationships." },
  { name: "Sustainability", icon: "leaf", meaning: "Responsible sourcing practices." },
  { name: "Professionalism", icon: "building", meaning: "Care in commercial coordination." },
  { name: "Reliability", icon: "clipboard", meaning: "Practical, transparent follow-through." },
];

export const businessFocus: { title: string; text: string; icon: IconName; image: string }[] = [
  { title: "Our Business Operations", icon: "layers", image: "/images/about/business-operations.webp",
    text: "We facilitate agricultural commodity sourcing, brokerage and supply, helping buyers and potential suppliers discuss commercial requirements." },
  { title: "Our Agricultural Commodity Focus", icon: "leaf", image: "/images/about/commodity-focus.webp",
    text: "Our featured commodities include sesame seeds, dried hibiscus, raw cashew nuts, dried ginger, soybeans and cocoa beans." },
  { title: "Our Sourcing and Trading Approach", icon: "truck", image: "/images/about/sourcing-approach-v2.webp",
    text: "We review buyer requirements and explore potential supply options. Samples, quality arrangements and commercial terms are discussed as needed." },
  { title: "Quality and Transparency Commitment", icon: "shield", image: "/images/about/quality-inspection.webp",
    text: "We prioritise clear specifications, appropriate verification arrangements and open communication throughout sourcing discussions." },
  { title: "Domestic and International Market Focus", icon: "globe", image: "/images/about/international-markets.webp",
    text: "We welcome enquiries from Nigerian and international businesses seeking agricultural commodities from Nigeria." },
  { title: "Partnership Opportunities", icon: "users", image: "/images/about/partnership-opportunities.webp",
    text: "We welcome introductions from farmers, producer groups, suppliers and buyers interested in exploring potential commercial relationships." },
];
