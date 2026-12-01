export const inquiryTopics = [
  "PCD franchise opportunity",
  "Stockist / Distribution",
  "Product inquiry",
  "Institutional / Hospital supply",
  "Business partnerships",
  "General inquiry",
] as const;

export type InquiryTopic = (typeof inquiryTopics)[number];

export type InquirySelection = {
  topic: InquiryTopic;
  context?: string;
};

export function isInquiryTopic(value: string): value is InquiryTopic {
  return inquiryTopics.some((topic) => topic === value);
}

