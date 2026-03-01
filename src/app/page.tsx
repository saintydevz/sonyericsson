import HeroCarousel from '@/components/HeroCarousel';
import ProductCards from '@/components/ProductCards';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import RamadanDecor from '@/components/RamadanDecor';


export default function Home() {
    return (
        <div className="min-h-screen selection:bg-ramadan-gold selection:text-white">
            <RamadanDecor />

            {/* Premium Floating Nav */}
            <nav className="fixed top-8 left-0 right-0 z-50 px-4 pointer-events-none">
                <div className="container mx-auto flex justify-center">
                    <div className="glass-card px-10 py-5 rounded-[2rem] pointer-events-auto flex items-center gap-12 shadow-2xl">
                        <div className="flex flex-col -gap-1">
                            <span className="font-bubbly text-xl tracking-wide leading-none text-black">Sony Ericsson</span>
                            <span className="text-[10px] font-bold tracking-widest text-[#B8860B] leading-none">Action Special</span>
                        </div>

                        <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

                        <div className="hidden md:flex gap-10 text-xs font-bold tracking-wide">
                            <a href="#products" className="hover:text-amber-600 transition-all duration-300">Vault</a>
                            <a href="#offers" className="hover:text-amber-600 transition-all duration-300">Offers</a>
                            <a href="#faq" className="hover:text-amber-600 transition-all duration-300">Inquiry</a>
                        </div>

                        <a href="https://wa.me/201030605000" className="bg-black text-white px-6 py-2 rounded-xl text-xs font-bold tracking-wide hover:bg-gray-800 transition-all">
                            Contact
                        </a>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <section className="relative">
                <HeroCarousel />

            </section>

            {/* Ramadan Kareem Greeting */}
            <section className="py-24 text-center relative z-10 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="inline-block mb-4 p-4 rounded-full bg-white/50 glass-card">
                        <span className="text-3xl">🌙</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bubbly tracking-tight mb-4">
                        Ramadan <span className="text-[#B8860B]">Kareem</span>
                    </h2>
                    <p className="text-gray-500 font-medium tracking-wide text-sm">
                        Bringing the charm of the 2000s to your Ramadan nights.
                    </p>
                </div>
            </section>

            <div id="products">
                <ProductCards />
            </div>

            <div id="faq">
                <FAQ />
            </div>

            <Footer />
        </div>
    );
}
