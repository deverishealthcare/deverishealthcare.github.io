const office = {
  street: "82, Karoli Nagar",
  city: "Dewas",
  state: "Madhya Pradesh",
  postalCode: "455001",
  country: "India",
} as const;

const officeAddress = `${office.street}, ${office.city}, ${office.state} ${office.postalCode}, ${office.country}`;

export const company = {
  name: "Deveris Health Care",
  legalName: "Deveris Health Care (OPC) Private Limited",
  description: "Deveris Health Care is a specialized pharmaceutical marketing company headquartered in Dewas, Madhya Pradesh, delivering high-quality branded formulations across Gynaecology, Gastroenterology, and Probiotics.",
  role: "Pharmaceutical Marketing Firm",
  cin: "U21002MP2026OPC085740",
  incorporation: { reported: "25 July 2026", alternate: "24 July 2026" },
  status: "Active",
  type: "A non-government One Person Company, limited by shares.",
  roc: "ROC Gwalior",
  director: "Pooja Choudhary",
  activity: "Marketing & distribution of allopathic pharmaceutical preparations & healthcare products",
  authorizedCapital: "₹10,00,000",
  paidUpCapital: "₹1,00,000",
  email: "deverishealthcare@gmail.com",
  phone: { label: "+91 75665 89549", href: "tel:+917566589549", international: "+917566589549" },
  office,
  officeAddress,
  mapsUrl: `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: officeAddress })}`,
  mcaUrl: "https://www.mca.gov.in/",
} as const;
