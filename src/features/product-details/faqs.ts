import type { ProductDetail } from "@/lib/products/schema";

export type Faq = {
  question: string;
  answer: string;
};

// General questions shown on every product page.
export const FAQS = {
  delivery: {
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on the product and your location. You will see the exact date at checkout.",
  },
  returns: {
    question: "Can I return this product?",
    answer:
      "Please contact our support team before sending a product back, and we will help you with the return.",
  },
  payment: {
    question: "Which payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards. All prices are shown in US dollars.",
  },
  assistant: {
    question: "Can I ask questions about this product?",
    answer:
      "Yes. Our AI shopping assistant can answer questions about any product in the shop and help you compare options.",
  },
} satisfies Record<string, Faq>;

// "Ships in 3-5 business days" -> "Ships in 3-5 business days."
function asSentence(text: string): string {
  const trimmed = text.trim();
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

/** Uses the product's own shipping and return info when it has them. */
export function buildFaqs(
  product: Pick<ProductDetail, "shippingInformation" | "returnPolicy">,
): Faq[] {
  return [
    {
      question: FAQS.delivery.question,
      answer: product.shippingInformation
        ? asSentence(product.shippingInformation)
        : FAQS.delivery.answer,
    },
    {
      question: FAQS.returns.question,
      answer: product.returnPolicy
        ? asSentence(product.returnPolicy)
        : FAQS.returns.answer,
    },
    FAQS.payment,
    FAQS.assistant,
  ];
}
