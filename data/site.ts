export const company = {
  brand: "Afro Commodities",
  parent: "Bold Gab Ayomikun Investment Limited",
  parentShort: "BGAI LTD",
  location: "Abeokuta, Ogun State, Nigeria",
  registrationNumber: "1084378",
  address: "BGAI Building, Onabisi Onabanjo Way, Ajebo Road, Mile 7, Odeda, Ogun State, Nigeria",
};

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Commodities", href: "/commodities" },
  { label: "Services", href: "/services" },
  { label: "Commodity Sourcing", href: "/sourcing" },
  { label: "Quality Assurance", href: "/quality-assurance" },
  { label: "Export & Logistics", href: "/export-logistics" },
  { label: "Contact", href: "/#contact" },
];

export const sourcingSteps = [
  { title: "Submit Requirements", description: "Tell us the commodity, quantity, specs and destination.", icon: "clipboard" },
  { title: "Sourcing Review", description: "We review potential supply options.", icon: "search" },
  { title: "Product Evaluation", description: "Discuss samples and quality verification.", icon: "package" },
  { title: "Commercial Quotation", description: "Confirm pricing, availability and terms.", icon: "file" },
  { title: "Agreement & Fulfilment", description: "Coordinate agreed sourcing and delivery.", icon: "truck" },
] as const;
