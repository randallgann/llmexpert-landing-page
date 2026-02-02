"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What file types can I upload?",
    answer:
      "llmexpert.io supports a wide range of file types including PDF, Word documents (DOC, DOCX), text files, images (JPEG, PNG, GIF), audio files (MP3, WAV, M4A), video files (MP4, MOV, AVI), and YouTube channels/videos. Our AI processes and indexes content from all these formats.",
  },
  {
    question: "How is my data secured?",
    answer:
      "Your data security is our top priority. All uploads are encrypted in transit and at rest. We use industry-standard encryption protocols and never share your data with third parties. Your knowledge base is completely private and only accessible by you.",
  },
  {
    question: "Can I integrate with other tools?",
    answer:
      "Yes! Premium and Enterprise plans include API access for custom integrations. You can connect llmexpert.io to your existing workflows, applications, and services. We also offer webhooks for real-time notifications.",
  },
  {
    question: "How accurate are the AI responses?",
    answer:
      "Our AI provides highly accurate responses based on your uploaded content. It cites sources so you can verify answers. The accuracy depends on the quality and completeness of your knowledge base - the more relevant content you add, the better the responses.",
  },
  {
    question: "What happens if I exceed my plan limits?",
    answer:
      "If you approach your document or query limits, we'll notify you in advance. You can upgrade your plan at any time to increase your limits. We never delete your content - you just won't be able to add more until you upgrade or a new billing cycle begins.",
  },
  {
    question: "Can I import YouTube channels?",
    answer:
      "Yes! With Premium and Enterprise plans, you can import entire YouTube channels or individual videos. Our AI transcribes the audio and indexes the content, making it searchable alongside your other documents.",
  },
]

export function FAQ() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Frequently asked <span className="text-gradient-blue">questions</span>
          </h2>
          <p className="text-muted-foreground">Everything you need to know about llmexpert.io</p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-card/30"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
