import { company } from "@/lib/company";
import type { InquiryTopic } from "@/lib/inquiries";

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About us", id: "about" },
  { label: "What we do", id: "capabilities" },
  { label: "Products", id: "portfolio" },
  { label: "Quality", id: "quality" },
] as const;

export type Capability = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  detail: string;
  highlights: readonly string[];
  topic: InquiryTopic;
};

export const capabilities: readonly Capability[] = [
  {
    id: "marketing",
    title: "Pharmaceutical marketing",
    category: "Brand promotion",
    description: "We promote our brands to healthcare professionals with product information, visual aids, and field engagement.",
    image: "/images/products/medicine-container.jpg",
    alt: "Illustrative medicine container and tablet, not Deveris packaging",
    detail: "As a marketing company, our work is to bring the right product information to the right healthcare professionals. We support our brands with visual aids, product literature, and field visits, and we listen to feedback from the field to improve how we serve our partners.",
    highlights: ["Product visual aids and literature", "Field promotion to healthcare professionals", "Feedback from the field shapes our range"],
    topic: "Business partnerships",
  },
  {
    id: "distribution",
    title: "Distribution & franchise",
    category: "Partner network",
    description: "We build distribution and PCD pharma franchise partnerships in territories across India.",
    image: "/images/distribution.jpg",
    alt: "Illustrative image of pharmaceutical cartons ready for distribution",
    detail: "We welcome distributors, wholesalers, and franchise partners. We discuss the territory, product mix, and local requirements to determine whether there is a good fit, and then support our partners with product information, marketing material, and supply coordination.",
    highlights: ["PCD pharma franchise opportunities", "Distributor and wholesale inquiries", "Territory, product mix, and supply planning"],
    topic: "Distribution & franchise",
  },
  {
    id: "supply",
    title: "Product sourcing & supply",
    category: "Partner manufacturing",
    description: "Our products are manufactured by our partner facilities; we coordinate quality, documentation, and supply.",
    image: "/images/manufacturing.jpg",
    alt: "Illustrative image of pharmaceutical products on a production line at a partner facility",
    detail: "Deveris does not manufacture products. Our range is produced by our partner manufacturing facilities, and we work with them on specifications, packaging, quality documentation, and production planning so our partners receive consistent supply.",
    highlights: ["Products made by partner manufacturing facilities", "Specifications and packaging coordination", "Quality documents and supply planning"],
    topic: "Product inquiry",
  },
];

export type Product = {
  id: string;
  brand: string;
  generic: string;
  category: string;
  form: string;
  pack: string;
  composition: string;
  positioning: string;
  highlights: readonly string[];
  theme: "rose" | "blue" | "red";
  rx: boolean;
};

export const products: readonly Product[] = [
  {
    id: "qvamycin",
    brand: "Qvamycin",
    generic: "Clindamycin + Clotrimazole + Tinidazole Softgel Capsules for Vaginal Use",
    category: "Women's care",
    form: "Softgel capsules",
    pack: "10 × 1 × 7 softgel capsules",
    composition: "Clindamycin 100 mg + Clotrimazole 100 mg + Tinidazole 100 mg",
    positioning: "Positioned for vulvovaginal candidiasis, bacterial vaginosis, leucorrhoea, and recurrent UTI, as per pack.",
    highlights: ["Triple combination softgel", "For vaginal use", "Rx product"],
    theme: "rose",
    rx: true,
  },
  {
    id: "enzoflora",
    brand: "Enzoflora",
    generic: "Bacillus Clausii Spores Suspension",
    category: "Probiotic",
    form: "Oral suspension",
    pack: "10 mini bottles × 5 ml",
    composition: "Bacillus Clausii — 2 billion spores / 5 ml",
    positioning: "Positioned in diarrhoea and to improve immunity, as per pack. For oral use only.",
    highlights: ["2 billion spores / 5 ml", "10 mini bottles of 5 ml", "For oral use only"],
    theme: "blue",
    rx: false,
  },
  {
    id: "flowlact",
    brand: "Flowlact",
    generic: "Lactulose Solution Suspension",
    category: "Digestive care",
    form: "Syrup / suspension",
    pack: "170 ml / 200 ml",
    composition: "Lactulose solution",
    positioning: "Positioned for bowel movement without excessive straining, as per pack.",
    highlights: ["Sugar free", "Tasty orange flavour", "170 ml / 200 ml pack"],
    theme: "red",
    rx: false,
  },
];

export const productFilters = [
  { id: "all", label: "All products" },
  { id: "womens-care", label: "Women's care" },
  { id: "probiotic", label: "Probiotic" },
  { id: "digestive-care", label: "Digestive care" },
] as const;

export const questions = [
  {
    question: "Is Deveris a manufacturing company?",
    answer: "No. Deveris Health Care is a pharmaceutical marketing company. Our products are manufactured by our partner manufacturing facilities, and we focus on marketing, distribution, and partner support.",
  },
  {
    question: "What products does Deveris market?",
    answer: "Our initial range includes Qvamycin softgel capsules, Enzoflora Bacillus Clausii spores suspension, and Flowlact lactulose solution suspension. Select a product on this page to inquire about it.",
  },
  {
    question: "How do I explore distribution or franchise opportunities?",
    answer: "Choose Distribution & franchise in the inquiry form. Include your organization, territory, and the products you are interested in so we can discuss current opportunities and the requirements for your market.",
  },
  {
    question: "Are these prescription products?",
    answer: "Qvamycin is an Rx product and is to be sold against a valid prescription only. Please follow the pack instructions and applicable regulations for each product.",
  },
  {
    question: "What quality documentation can I request?",
    answer: "Documentation depends on the product and market. Select Quality & documentation and tell us what you need, whether it is product specifications, batch documentation, or packaging and labeling information.",
  },
] as const;

export const companyNote = company.productsNote;
