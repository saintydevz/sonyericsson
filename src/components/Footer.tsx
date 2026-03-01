"use client";

import React from 'react';
import { MessageCircle, Facebook, MapPin, Truck } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B8860B]/50 to-transparent"></div>

            <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                <div className="grid md:grid-cols-3 gap-16 mb-20">
                    <div className="space-y-6">
                        <div className="flex flex-col">
                            <span className="font-bubbly text-3xl tracking-wide leading-none">Sony Ericsson</span>
                            <span className="text-xs font-bold tracking-widest text-[#219150] leading-none mt-2">Action Vault</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed font-medium">
                            Experience the mid-2000s translucent aesthetic. Premium vintage deadstock delivered exclusively in Cairo.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a href="https://facebook.com" className="p-4 bg-gray-900 rounded-2xl hover:bg-[#219150] hover:text-black transition-all">
                                <Facebook size={20} />
                            </a>
                            <a href="https://wa.me/201030605000" className="p-4 bg-gray-900 rounded-2xl hover:bg-[#219150] hover:text-black transition-all">
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-sm font-bold tracking-widest text-[#B8860B]">Delivery & Pickup</h4>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-gray-900 rounded-xl group-hover:bg-[#E67E22] transition-colors">
                                    <Truck className="text-white" size={20} />
                                </div>
                                <div>
                                    <p className="font-bold tracking-wide text-sm">Cairo Wide Delivery</p>
                                    <p className="text-xs text-gray-500 mt-1 tracking-wide">Small service fee applies</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-gray-900 rounded-xl group-hover:bg-[#219150] transition-colors">
                                    <MapPin className="text-white" size={20} />
                                </div>
                                <div>
                                    <p className="font-bold tracking-wide text-sm">Direct Pickup</p>
                                    <p className="text-xs text-gray-500 mt-1 tracking-wide">Cairo, Egypt HQ</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-sm font-bold tracking-widest text-[#B8860B]">Order Inquiry</h4>
                        <p className="text-gray-400 text-sm font-medium">Click below to start a formal order request via WhatsApp. High demand items.</p>
                        <div className="flex flex-col gap-4">
                            <a href="https://wa.me/201030605000" className="flex items-center justify-between bg-gray-900 p-5 rounded-[1.5rem] hover:bg-[#219150] hover:text-black transition-all group">
                                <div className="flex items-center gap-4">
                                    <MessageCircle className="text-[#219150] group-hover:text-black" />
                                    <span className="font-bold tracking-wide text-sm">Inquiry Line 1</span>
                                </div>
                                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-all" />
                            </a>
                            <a href="https://wa.me/201090503022" className="flex items-center justify-between bg-gray-900 p-5 rounded-[1.5rem] hover:bg-[#219150] hover:text-black transition-all group">
                                <div className="flex items-center gap-4">
                                    <MessageCircle className="text-[#219150] group-hover:text-black" />
                                    <span className="font-bold tracking-wide text-sm">Inquiry Line 2</span>
                                </div>
                                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-all" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-bold tracking-wide text-gray-600">© 2026 Sony Ericsson Action Special Edition</p>
                    <div className="flex gap-8 text-xs font-bold tracking-wide text-gray-600">
                        <a href="#" className="hover:text-[#219150]">Privacy</a>
                        <a href="#" className="hover:text-[#219150]">Terms</a>
                        <a href="#" className="hover:text-[#219150]">Authenticity</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const ArrowRight = ({ size, className }: { size: number, className: string }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
)

export default Footer;
