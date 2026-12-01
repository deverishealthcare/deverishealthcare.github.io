import { company } from "@/lib/company";
import type { InquiryTopic } from "@/lib/inquiries";

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About us", id: "about" },
  { label: "Products", id: "products" },
  { label: "Marketing & Reach", id: "services" },
  { label: "Company", id: "company-profile" },
  { label: "Contact", id: "contact" },
] as const;

export type Product = {
  id: string;
  name: string;
  generic: string;
  badge: string;
  form: string;
  pack: string;
  indications: string[];
  features: string[];
  image: string;
  alt: string;
  accentColor: string;
  therapeuticCategory: string;
};

export const products: readonly Product[] = [
  {
    id: "qvamycin",
    name: "Qvamycin",
    generic: "Clindamycin 100 mg + Clotrimazole 100 mg + Tinidazole 100 mg",
    badge: "Gynaecology Care",
    form: "Softgel Capsules for Vaginal Use",
    pack: "10 x 1 x 7 Softgel Capsules",
    indications: [
      "Vulvovaginal Candidiasis",
      "Bacterial Vaginosis",
      "Leucorrhea",
      "Recurrent UTI & mixed vaginal infections",
    ],
    features: [
      "Triple-action synergy: Antibacterial (Clindamycin) + Antifungal (Clotrimazole) + Antiprotozoal (Tinidazole)",
      "Formulated as softgel vaginal capsules for optimal patient comfort and local compliance",
      "Comprehensive broad-spectrum coverage for mixed aerobic-anaerobic vaginal infections",
    ],
    image: "/images/products/qvamycin.jpg",
    alt: "Qvamycin Clindamycin, Clotrimazole and Tinidazole softgel vaginal capsules packaging",
    accentColor: "#be185d", // vibrant magenta pink matching package
    therapeuticCategory: "Gynaecology & Women's Health",
  },
  {
    id: "enzoflora",
    name: "Enzoflora",
    generic: "Bacillus Clausii Spores Suspension — 2 Billion Spores / 5 ml",
    badge: "Probiotic Suspension",
    form: "Oral Spores Suspension",
    pack: "10 Mini Bottles of 5 ml each (Oral Liquid)",
    indications: [
      "Acute & chronic diarrhoea management",
      "Restoration of intestinal bacterial flora after antibiotic therapy",
      "Gut immunity enhancement & microbial balance",
      "Digestive comfort in adults and paediatric patients",
    ],
    features: [
      "Resistant to gastric acid barrier, reaching the gut fully viable",
      "Poly-antibiotic resistant strain allowing co-administration during antibiotic regimens",
      "Ready-to-drink convenient 5 ml mini-bottles, tasteless and odourless for high compliance",
    ],
    image: "/images/products/enzoflora.jpg",
    alt: "Enzoflora Bacillus Clausii Spores oral suspension mini bottles and carton",
    accentColor: "#1d4ed8", // clean medical blue matching carton
    therapeuticCategory: "Gastroenterology & Probiotics",
  },
  {
    id: "flowlact",
    name: "Flowlact",
    generic: "Lactulose Solution Suspension",
    badge: "Sugar Free • Orange Flavour",
    form: "Oral Suspension / Syrup",
    pack: "200 ml Bottle (also available in 170 ml)",
    indications: [
      "Constipation relief without excessive straining",
      "Bowel comfort extended beyond postpartum recovery",
      "Favourable profile during breastfeeding and gentle on delicate systems",
      "Enhances physiological absorption of vital minerals",
    ],
    features: [
      "Sugar-free formulation, suitable for calorie-conscious & diabetic patients",
      "Palatable orange flavour ensuring high patient acceptance",
      "Gentle osmotic action promoting natural bowel motility without dependency",
    ],
    image: "/images/products/flowlact.jpg",
    alt: "Flowlact Lactulose Solution suspension bottle orange flavoured sugar-free syrup",
    accentColor: "#c2410c", // warm orange-terracotta matching packaging
    therapeuticCategory: "Gastroenterology & Digestive Health",
  },
];

export type Service = {
  id: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  highlights: readonly string[];
  topic: InquiryTopic;
  image: string;
  alt: string;
};

export const marketingServices: readonly Service[] = [
  {
    id: "pcd-franchise",
    title: "PCD Pharma Franchise",
    category: "Franchise Partnerships",
    description: "Monopoly-based PCD franchise opportunities across districts with promotional inputs, visual aids, and steady supply support.",
    detail: "We partner with dedicated medical representatives, distributors, and franchise entrepreneurs looking to establish strong regional pharmaceutical presence with quality formulations.",
    highlights: [
      "District-wise monopoly distribution rights",
      "Comprehensive promotional tools (LBLs, visual aids, reminder cards, catch covers)",
      "Competitive net rates and attractive margins",
    ],
    topic: "PCD franchise opportunity",
    image: "/images/distribution.jpg",
    alt: "Pharmaceutical distribution packaging and marketing materials",
  },
  {
    id: "distribution",
    title: "Stockist & Wholesale Distribution",
    category: "Supply Chain",
    description: "Fast-moving pharmaceutical distribution partnerships across Madhya Pradesh and pan-India retail chemist networks.",
    detail: "We supply our branded formulations through reliable supply chains, ensuring consistent stock availability, verified batch releases, and prompt order dispatch.",
    highlights: [
      "Timely dispatch and batch-wise quality documentation",
      "Transparent billing, pricing, and credit terms",
      "Direct communication with company leadership",
    ],
    topic: "Stockist / Distribution",
    image: "/images/manufacturing.jpg",
    alt: "Pharmaceutical product supply and wholesale distribution",
  },
  {
    id: "ethical-marketing",
    title: "Ethical & Doctor Promotion",
    category: "Medical Marketing",
    description: "Science-backed medical detailing and marketing for gynaecologists, physicians, paediatricians, and gastroenterologists.",
    detail: "Deveris Health Care focuses on ethical brand building with healthcare professionals. Our portfolio addresses common clinical challenges in women's health and digestive wellness.",
    highlights: [
      "Evidence-based clinical product briefs",
      "Doctor-focused detailing support and sample assistance",
      "Therapeutic focus on high-prescription clinical segments",
    ],
    topic: "Product inquiry",
    image: "/images/about-lab.jpg",
    alt: "Healthcare and medical professional collaboration",
  },
];

export const questions = [
  {
    question: "Is Deveris Health Care a manufacturing company or a marketing company?",
    answer: "Deveris Health Care (OPC) Private Limited is a specialized pharmaceutical marketing firm. We focus on ethical promotion, PCD franchise partnerships, distribution, and commercializing high-quality branded formulations manufactured by certified WHO-GMP partner facilities.",
  },
  {
    question: "What are your initial products and therapeutic segments?",
    answer: "Our initial product range includes Qvamycin (Clindamycin, Clotrimazole & Tinidazole Softgel Vaginal Capsules) for gynaecology and women's health; Enzoflora (Bacillus Clausii 2 Billion Spores Suspension 5 ml) for gut microbiota and diarrhoea; and Flowlact (Lactulose Solution 200 ml Sugar-Free Orange Flavour) for gentle constipation relief.",
  },
  {
    question: "How can I apply for a PCD franchise or distributorship?",
    answer: "You can submit the inquiry form on this page, email deverishealthcare@gmail.com, or call +91 75665 89549. Please specify your target territory, district, and previous pharmaceutical marketing or distribution experience.",
  },
  {
    question: "Where does my online inquiry go?",
    answer: "Every inquiry submitted through this website is stored in our secure database and instantly synced with the company's internal Google Sheet tracker (when configured), so our business development team can respond promptly.",
  },
  {
    question: "Where is the registered office of Deveris Health Care?",
    answer: `Our registered office is located at ${company.officeAddress}. We are registered with ROC Gwalior under CIN ${company.cin}.`,
  },
] as const;
