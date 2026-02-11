import React from 'react';

const FeaturedSection = () => {
    return (
        <section className="bg-brand-black py-12 px-4 border-t border-gray-900">
            <div className="max-w-7xl mx-auto text-center">
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Coca-Cola Style Text */}
                    <div className="group cursor-pointer">
                        <span className="font-display text-4xl md:text-5xl text-white group-hover:text-[#F40009] transition-colors" style={{ fontFamily: 'sans-serif', fontStyle: 'italic', fontWeight: '900' }}>
                            Coca-Cola
                        </span>
                    </div>

                    {/* Postobon Style Text */}
                    <div className="group cursor-pointer">
                        <span className="font-display text-4xl md:text-5xl text-white group-hover:text-[#E31D2B] transition-colors tracking-tighter" style={{ fontWeight: '800' }}>
                            POSTOBÓN
                        </span>
                    </div>

                    {/* Generic Placeholders for balance if needed, or just keep the two requested */}
                </div>
            </div>
        </section>
    );
};

export default FeaturedSection;
