"use client";
import React from "react";
import { motion } from "motion/react";
import { TestimonialsColumn, Testimonial } from "@/components/ui/testimonials-columns-1";

const testimonials: Testimonial[] = [
  {
    text: "This platform revolutionized our resource allocation, streamlining our globally distributed teams. It keeps our productivity exceptionally high.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    name: "Priya Sharma",
    role: "VP of Engineering, Tech Mahindra",
  },
  {
    text: "Implementing these collaborative team workflows was incredibly smooth. The customizable interface made team onboardings effortless.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    name: "Sarah Jenkins",
    role: "Engineering Director, Cloudflare",
  },
  {
    text: "Connecting with world-class engineering talent has never been easier. The vetting and integration are seamless.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
    name: "Arjun Mehta",
    role: "Founder & CEO, DevScale India",
  },
  {
    text: "Our remote-first product teams scaled their velocity by 40% after integrating these optimized resource pools. Brilliant service!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    name: "Elena Rostova",
    role: "Product Lead, Miro",
  },
  {
    text: "The customer satisfaction and support is exceptional, helping us navigate complex compliance and onboarding protocols effortlessly.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    name: "Rajesh Patel",
    role: "Chief Technology Officer, HDFC Bank",
  },
  {
    text: "The smooth talent matching process exceeded our expectations. It has radically simplified how we build global product squads.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    name: "Aisha Rahman",
    role: "Head of People, Zain Group",
  },
  {
    text: "Exceeded all benchmarks for scaling technical infrastructure. Highly recommended for fast-growing global startups.",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=face",
    name: "Farhan Naqvi",
    role: "Technical Partner, Peak XV",
  },
  {
    text: "They delivered a solution that perfectly understood our unique cultural and high-bar technical needs.",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&h=150&fit=crop&crop=face",
    name: "Emily Chen",
    role: "Talent Acquisition, Atlassian",
  },
  {
    text: "Using this automated team hub, our onboarding and shipping velocity skyrocketed. A true game-changer for digital operations!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    name: "Kunal Sen",
    role: "Senior Engineering Manager, Zomato",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function Testimonials() {
  return (
    <section className="bg-transparent py-20 relative overflow-hidden">
      <div className="container z-10 mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <span className="text-xs font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-neutral-200 uppercase tracking-widest py-1 px-4 rounded-full border border-slate-200 dark:border-zinc-700">
              Testimonials
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-neutral-50 leading-[1.25]">
            Loved by leaders, built <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-400 dark:from-neutral-100 dark:via-neutral-300 dark:to-neutral-500">
              for high-velocity teams
            </span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground max-w-sm">
            Read how top agencies and enterprises scale globally using our solutions.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[640px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={16} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={20} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={18} />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
