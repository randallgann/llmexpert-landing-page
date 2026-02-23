"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "I added the chat bubble to my Shopify store in 20 minutes. Now customers get instant answers about sizing and shipping — my support inbox is half what it was.",
    author: "Sarah Chen",
    role: "E-Commerce Owner",
    company: "Bloom & Thread",
    avatar: "/professional-woman-headshot.png",
  },
  {
    quote:
      "Our docs site used to get the same 10 questions over and over in GitHub issues. The LLMExpert widget answers them instantly now. New contributors actually find what they need.",
    author: "Marcus Williams",
    role: "Open Source Maintainer",
    company: "Flowstate UI",
    avatar: "/professional-man-headshot.png",
  },
  {
    quote:
      "We embedded it on our help center and ticket volume dropped 40% in the first month. It answers from our actual knowledge base — not generic ChatGPT responses.",
    author: "Emily Rodriguez",
    role: "Head of Customer Success",
    company: "Launchpad",
    avatar: "/professional-woman-executive-headshot.png",
  },
]

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            Loved by <span className="text-gradient-blue">website owners</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            See why website owners trust LLMExpert to answer their visitors' questions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-4 sm:p-6 rounded-xl border border-border bg-card/50"
            >
              <div className="flex gap-1 mb-3 sm:mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-sm sm:text-base text-foreground mb-4 sm:mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt=""
                  aria-hidden="true"
                  className="w-9 sm:w-10 h-9 sm:h-10 rounded-full object-cover bg-muted"
                />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
