export const inquiryTopics = [
  "Product inquiry",
  "Distribution & franchise",
  "Business partnerships",
  "Quality & documentation",
  "Company registration",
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

