"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: "Where do you ship to?",
        answer: "We ship exclusively within Cairo, Egypt. A small shipping fee applies depending on your location, or you can opt for a pickup."
    },
    {
        question: "What is the condition of these products?",
        answer: "Everything we sell is Vintage Deadstock, meaning they are brand new and unused in their original mid-2000s box/packaging."
    },
    {
        question: "What movement does the clock use?",
        answer: "The clock features a high-precision Japanese Quartz movement with a silent ticking mechanism."
    },
    {
        question: "What can I fit in the Mobile Sock?",
        answer: "It's perfect for all generations of AirPods, Galaxy Buds, small power banks, Vapes, Zippo lighters, or as a festival pouch for cash and IDs."
    },
    {
        question: "Can I get a different color for the bundle?",
        answer: "No, the Action Bundle (Clock + Pocket) is exclusively available in Electric Green and has very limited stock."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-4xl font-bubbly mb-12 text-center text-[#1A1A1A]">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-gray-100 pb-4">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex justify-between items-center text-left py-4 focus:outline-none"
                            >
                                <span className="text-xl font-bold">{faq.question}</span>
                                {openIndex === i ? <ChevronUp className="text-sony-orange" /> : <ChevronDown className="text-gray-400" />}
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-gray-600 pb-4 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
