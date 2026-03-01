"use client";

import React from 'react';
import Image from 'next/image';

const products = [
    {
        id: 'clock-orange',
        name: "Classic Time,",
        subName: "Modern Soul.",
        desc: "Timeless Analog Design meets vibrant Y2K Aesthetic. Experience the charm of the 2000s with modern reliability.",
        price: 199,
        originalPrice: 250,
        tag: "Sunset Edition",
        image: "/orangeclocknobg.png",
        accent: "text-stroke-orange",
        btnColors: "from-[#E69B56]/90 to-[#D38B46]/90 text-white"
    },
    {
        id: 'clock-green',
        name: "Electric Vibes,",
        subName: "Silent Tick.",
        desc: "High-precision Japanese movement in our iconic translucent green frame. A true collector's piece from the vault.",
        price: 199,
        originalPrice: 250,
        tag: "Electric Edition",
        image: "/greenclocknobg.png",
        accent: "text-stroke-green",
        btnColors: "from-[#2ECC71]/90 to-[#27AE60]/90 text-white"
    },
    {
        id: 'pocket',
        name: "Vault Defense,",
        subName: "Neon Flash.",
        desc: "The 'must-have' mid-2000s mobile sock. Perfect for protecting modern essentials like AirPods or festival cash.",
        price: 99,
        originalPrice: 125,
        tag: "High-Vis Edition",
        image: "/pocketnobg.png",
        accent: "text-stroke-orange",
        btnColors: "from-[#E69B56]/90 to-[#D38B46]/90 text-white"
    }
];

const bundle = {
    name: "The Action Bundle,",
    subName: "Starter Pack.",
    desc: "The ultimate 2000s icon combo. Includes the Electric Green Clock and the Heavy-Duty Mobile Sock. Exclusive to Green.",
    price: 250,
    originalPrice: 300,
    tag: "Green Bundle Only",
    image: "/bundleimagenobg.png",
    accent: "text-stroke-dark",
    btnColors: "from-[#1A1A1A]/90 to-black/90 text-white"
};

const ProductCards = () => {
    const whatsappUrl = (item: string) => `https://wa.me/201030605000?text=I'm interested in ordering: ${item}`;

    const renderCard = (p: any) => (
        <div key={p.id || p.name} className="flex flex-col max-w-sm mx-auto w-full">
            {/* Image Container */}
            <div className="image-container-bg rounded-t-[2rem] rounded-b-xl w-full aspect-square relative flex items-center justify-center p-8 mb-6">
                <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-8 drop-shadow-xl"
                />
            </div>

            {/* Bubbly Title Area */}
            <div className="text-center mb-6">
                <h3 className={`font-bubbly text-5xl leading-[0.8] mb-1 ${p.accent}`}>
                    {p.name}
                </h3>
                <h3 className={`font-bubbly text-5xl leading-[0.8] ${p.accent}`}>
                    {p.subName}
                </h3>
            </div>

            {/* Description */}
            <p className="text-center text-[#1A1A1A] font-medium text-[15px] leading-relaxed mb-6 px-2">
                {p.desc}
            </p>

            {/* Price Drop/Tag - Replaced Uppercase with Title Case */}
            <div className="flex justify-center items-center gap-3 mb-6">
                <span className="font-bold text-lg text-[#1A1A1A]">EGP {p.price}</span>
                <span className="text-gray-400 line-through text-sm">EGP {p.originalPrice}</span>
                <span className="text-[10px] bg-gray-100 px-3 py-1 rounded-full font-bold tracking-widest text-gray-500">
                    {p.tag}
                </span>
            </div>

            {/* Shop Button with Background Image Overlay */}
            <a
                href={whatsappUrl(`${p.name} ${p.subName}`)}
                className={`relative w-full py-5 flex items-center justify-center rounded-2xl font-bold text-xl overflow-hidden group shadow-md hover:shadow-lg transition-all bg-gradient-to-r ${p.btnColors}`}
            >
                {/* Background Image Layer (on top of the gradient, under the text) */}
                <div
                    className="absolute inset-0 bg-[length:120%_auto] bg-center bg-no-repeat opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700"
                    style={{ backgroundImage: `url(${p.image})` }}
                ></div>

                {/* Button Text */}
                <span className="relative z-10 text-white drop-shadow-md tracking-wide">Shop Now</span>
            </a>
        </div>
    );

    return (
        <section id="products" className="py-32 bg-[#FDFBF7]">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Standard Products Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 mb-24">
                    {products.map(renderCard)}
                </div>

                {/* Bundle Section - Downsized and simple */}
                <div id="offers" className="max-w-md mx-auto pt-8 border-t border-gray-200">
                    <div className="text-center mb-10">
                        <span className="tracking-[0.3em] font-bold text-xs text-gray-400">Exclusive Offer</span>
                    </div>
                    {renderCard(bundle)}
                </div>

            </div>
        </section>
    );
};

export default ProductCards;
