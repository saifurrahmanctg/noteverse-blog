"use client";

import { Lightbulb, FilePenLine, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Lightbulb className="w-10 h-10 text-primary" />,
      title: "Create an Idea",
      desc: "Start by writing your thoughts, ideas, or stories in seconds.",
    },
    {
      icon: <FilePenLine className="w-10 h-10 text-primary" />,
      title: "Write & Format",
      desc: "Use our clean editor to format your content with ease.",
    },
    {
      icon: <Send className="w-10 h-10 text-primary" />,
      title: "Publish & Share",
      desc: "Publish your post and share it with the world instantly.",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Create, write, and publish your ideas beautifully in just a few
            simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl border bg-base-200 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-center text-center">
                {step.icon}
                <h3 className="text-xl font-semibold mt-4">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
