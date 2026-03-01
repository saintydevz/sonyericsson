"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ShoppingCart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const items = [
    {
        id: 1,
        type: "single",
        name: "Classic Time,",
        sub: "Modern Soul.",
        color: "Sunset Edition",
        image: "/orangeclocknobg.png",
        description: "Timeless analog design meets vibrant Y2K aesthetic. Experience the charm of the 2000s.",
        price: 199,
        originalPrice: 250,
        strokeClass: "text-stroke-orange",
        bg: "from-[#F5F2EB]"
    },
    {
        id: 2,
        type: "single",
        name: "Electric Vibes,",
        sub: "Silent Tick.",
        color: "Electric Green",
        image: "/greenclocknobg.png",
        description: "Vintage deadstock from the mid-2000s. High-precision Japanese movement with a silent aesthetic.",
        price: 199,
        originalPrice: 250,
        strokeClass: "text-stroke-green",
        bg: "from-[#F5F2EB]"
    },
    {
        id: 3,
        type: "single",
        name: "Vault Defense,",
        sub: "Neon Flash.",
        color: "Neon High-Vis Green",
        image: "/pocketnobg.png",
        description: "The must-have protection. Perfect for AirPods, vapes, or a high-end festival cash pouch.",
        price: 99,
        originalPrice: 125,
        strokeClass: "text-stroke-orange",
        bg: "from-[#F5F2EB]"
    },
    {
        id: 4,
        type: "bundle",
        name: "The Action Bundle,",
        sub: "Starter Pack.",
        color: "Limited Green Edition",
        image: "/bundleimagenobg.png",
        description: "The ultimate mid-2000s starter pack. Includes the electric green clock and the neon pouch at a special price.",
        price: 250,
        originalPrice: 300,
        strokeClass: "text-stroke-dark",
        bg: "from-[#F5F2EB]"
    }
];

const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % items.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setCurrent((prev) => (prev + 1) % items.length);
    const prev = () => setCurrent((prev) => (prev === 0 ? items.length - 1 : prev - 1));

    return (
        <div className="relative w-full min-h-[850px] flex items-center justify-center pt-32 pb-48 overflow-hidden bg-white">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`absolute inset-0 bg-gradient-to-br ${items[current].bg} via-transparent to-transparent opacity-100 z-0 transition-colors duration-1000`}
                />
            </AnimatePresence>

            <div className="container mx-auto px-4 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        <div className="text-left pb-24">
                            {/* Removed uppercase */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-gray-100 text-gray-500 text-xs font-bold tracking-[0.2em] mb-8 shadow-sm"
                            >
                                <Sparkles size={14} className="animate-pulse text-[#E67E22]" />
                                {items[current].type === 'bundle' ? 'Exclusive Deal' : 'Limited Ramadan Edition'}
                            </motion.div>

                            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tight">
                                <span className={`font-bubbly ${items[current].strokeClass} block mb-2`}>
                                    {items[current].name}
                                </span>
                                <span className={`font-bubbly ${items[current].strokeClass} block`}>
                                    {items[current].sub}
                                </span>
                            </h1>

                            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
                                {items[current].description}
                            </p>

                            <div className="flex flex-wrap items-center gap-10 mb-12">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] mb-1">Ramadan Price</span>
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-5xl font-bubbly tracking-tighter text-black">EGP {items[current].price}</span>
                                        <span className="text-xl text-gray-300 line-through font-bold">EGP {items[current].originalPrice}</span>
                                    </div>
                                </div>
                                <div className="h-12 w-px bg-gray-200 hidden md:block"></div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold tracking-[0.2em] mb-1">Status</span>
                                    <span className="text-red-500 font-bold text-sm tracking-widest bg-red-50 px-3 py-1 rounded-full">
                                        Almost Out!
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-5">
                                {/* Applied same background image effect to hero button */}
                                <a
                                    href={`https://wa.me/201030605000?text=I'm interested in the ${items[current].name} ${items[current].sub}`}
                                    className="relative px-8 py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg overflow-hidden group shadow-md hover:shadow-lg transition-all border border-gray-800"
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
                                        style={{ backgroundImage: `url(${items[current].image})` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/95 z-0"></div>

                                    <ShoppingCart size={22} className="relative z-10 text-white group-hover:scale-110 transition-transform" />
                                    <span className="relative z-10 tracking-wide text-white">Order in Cairo</span>
                                </a>
                            </div>
                        </div>

                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                            className="relative aspect-square flex items-center justify-center p-8 bg-[#F5F2EB] rounded-[3rem]"
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={items[current].image}
                                    alt={items[current].name}
                                    fill
                                    className="object-contain p-12 drop-shadow-2xl transition-all duration-1000 group-hover:scale-105"
                                    priority
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Premium Controls */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30">
                <button onClick={prev} className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm active:scale-95 text-black">
                    <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-2 rounded-full transition-all duration-500 ${i === current ? 'bg-black w-8' : 'bg-gray-300 w-2'}`}
                        />
                    ))}
                </div>
                <button onClick={next} className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm active:scale-95 text-black">
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default HeroCarousel;
