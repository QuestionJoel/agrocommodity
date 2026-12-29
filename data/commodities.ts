export const commodityCategories = [
  "Oilseeds and Nuts",
  "Spices and Botanicals",
  "Grains and Legumes",
  "Industrial Agricultural Commodities",
] as const;

export type CommodityCategory = (typeof commodityCategories)[number];

export type Commodity = {
  id: string;
  slug: string;
  name: string;
  scientificName: string | null;
  category: CommodityCategory;
  shortDescription: string;
  description: string;
  image: string | null;
  catalogueImage: string;
  imageAlt: string | null;
  gallery: string[];
  countryOfOrigin: string | null;
  availableGrades: string[] | null;
  qualitySpecifications: string[] | null;
  packagingOptions: string[] | null;
  minimumOrderQuantity: string | null;
  supplyAvailability: string;
  industrialApplications: string[];
  featured: boolean;
  publicationStatus: "published" | "planned";
};

export const commercialConfirmation = "Subject to buyer requirements and supplier confirmation.";
export const sourcingAvailability = "Available for sourcing upon request.";

type CommodityInput = Pick<Commodity, "slug" | "name" | "category" | "shortDescription" | "description" | "industrialApplications"> &
  Partial<Omit<Commodity, "slug" | "name" | "category" | "shortDescription" | "description" | "industrialApplications" | "catalogueImage">>;

function commodity(input: CommodityInput): Commodity {
  return {
    id: input.slug,
    scientificName: null,
    image: null,
    catalogueImage: `/images/catalogue/${input.slug}.webp`,
    imageAlt: null,
    gallery: [],
    countryOfOrigin: null,
    availableGrades: null,
    qualitySpecifications: null,
    packagingOptions: null,
    minimumOrderQuantity: null,
    supplyAvailability: sourcingAvailability,
    featured: false,
    publicationStatus: "planned",
    ...input,
  };
}

export const commodities: Commodity[] = [
  commodity({
    slug: "sesame-seeds", name: "Sesame Seeds", category: "Oilseeds and Nuts",
    shortDescription: "Seeds used in baking, tahini production and edible oil processing.",
    description: "Sesame seeds are used in food manufacturing, bakery products, tahini production and edible oil processing.",
    industrialApplications: ["Baking", "Tahini", "Edible oil"],
    image: "/images/commodities/sesame-seeds.webp", imageAlt: "Illustrative image of ivory sesame seeds in a wooden bowl",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "dried-hibiscus", name: "Dried Hibiscus", category: "Spices and Botanicals",
    shortDescription: "Dried red calyces used in herbal teas, beverages and food colouring.",
    description: "Dried hibiscus calyces are used in herbal teas, beverages and natural food colouring.",
    industrialApplications: ["Herbal teas", "Beverages", "Food colouring"],
    image: "/images/commodities/dried-hibiscus.webp", imageAlt: "Illustrative image of dried red hibiscus calyces",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "raw-cashew-nuts", name: "Raw Cashew Nuts", category: "Oilseeds and Nuts",
    shortDescription: "Raw in-shell nuts sourced for kernel processing and food products.",
    description: "Raw cashew nuts in shell are processed to obtain kernels for food manufacturing.",
    industrialApplications: ["Kernel processing", "Food manufacturing"],
    image: "/images/commodities/raw-cashew-nuts.webp", imageAlt: "Illustrative image of raw in-shell cashew nuts and shelled kernels",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "dried-ginger", name: "Dried Ginger", category: "Spices and Botanicals",
    shortDescription: "Dried ginger rhizomes used in spices, beverages and food processing.",
    description: "Dried ginger is used in spice blends, beverage preparation and food processing.",
    industrialApplications: ["Spice blends", "Beverages", "Food processing"],
    image: "/images/commodities/dried-ginger.webp", imageAlt: "Illustrative image of dried ginger roots and slices",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "soybeans", name: "Soybeans", category: "Grains and Legumes",
    shortDescription: "A versatile legume used in food, animal feed and oil processing.",
    description: "Soybeans are processed for food ingredients, animal feed and soybean oil.",
    industrialApplications: ["Food ingredients", "Animal feed", "Oil processing"],
    image: "/images/commodities/soybeans.webp", imageAlt: "Illustrative image of dry yellow soybeans in a wooden bowl",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "cocoa-beans", name: "Cocoa Beans", category: "Industrial Agricultural Commodities",
    shortDescription: "Cocoa beans used in chocolate, cocoa powder and cocoa butter production.",
    description: "Cocoa beans are processed into cocoa liquor, cocoa butter and cocoa powder.",
    industrialApplications: ["Chocolate", "Cocoa powder", "Cocoa butter"],
    image: "/images/commodities/cocoa-beans.webp", imageAlt: "Illustrative image of dried brown cocoa beans, including a split bean",
    featured: true, publicationStatus: "published",
  }),
  commodity({
    slug: "shea-nuts", name: "Shea Nuts", category: "Oilseeds and Nuts",
    shortDescription: "Nuts used in shea butter processing.",
    description: "Shea nuts are processed to extract shea butter.",
    industrialApplications: ["Shea butter processing"],
    publicationStatus: "published",
  }),
  commodity({
    slug: "turmeric", name: "Turmeric", category: "Spices and Botanicals",
    shortDescription: "A spice used in food and colouring applications.",
    description: "Turmeric is used in spice blends and food colouring.",
    industrialApplications: ["Spice blends", "Food colouring"],
    publicationStatus: "published",
  }),
  commodity({
    slug: "maize", name: "Maize", category: "Grains and Legumes",
    shortDescription: "A cereal used in food and animal feed processing.",
    description: "Maize is processed into food ingredients and animal feed.",
    industrialApplications: ["Food processing", "Animal feed"],
    publicationStatus: "published",
  }),
  commodity({
    slug: "groundnuts", name: "Groundnuts", category: "Grains and Legumes",
    shortDescription: "Legumes used in food products and oil processing.",
    description: "Groundnuts are used in food manufacturing and groundnut oil production.",
    industrialApplications: ["Food manufacturing", "Oil processing"],
    publicationStatus: "published",
  }),
  commodity({
    slug: "gum-arabic", name: "Gum Arabic", category: "Industrial Agricultural Commodities",
    shortDescription: "A natural gum used in food and industrial formulations.",
    description: "Gum Arabic is used as an ingredient in food and industrial formulations.",
    industrialApplications: ["Food formulations", "Industrial formulations"],
    publicationStatus: "published",
  }),
  commodity({
    slug: "palm-kernel-shells", name: "Palm Kernel Shells", category: "Industrial Agricultural Commodities",
    shortDescription: "Shell material from palm kernel processing used as biomass fuel.",
    description: "Palm kernel shells are a by-product of palm kernel processing and can be used as biomass fuel.",
    industrialApplications: ["Biomass fuel"],
    publicationStatus: "published",
  }),
];

export const featuredCommodities = commodities.filter(
  (item) => item.featured && item.publicationStatus === "published",
);

export const publishedCommodities = commodityCategories.flatMap(category =>
  commodities.filter(item => item.category === category && item.publicationStatus === "published"),
);
