import React from 'react';

const QuoteSection = () => {
    return (
        <section className="bg-brand-black text-white py-24 px-4 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <span className="absolute top-10 left-10 text-brand-pink text-6xl opacity-20 font-display">“</span>
            <span className="absolute bottom-10 right-10 text-brand-pink text-6xl opacity-20 font-display">”</span>

            <div className="max-w-4xl mx-auto z-10 relative">
                <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider mb-6 leading-tight">
                    "NO ES SOLO UNA AREPA, ES <span className="text-brand-pink">LA LUCHA</span> CONTRA EL HAMBRE"
                </h2>
                <p className="text-brand-yellow font-display text-xl uppercase tracking-widest">
                    LAS QUESUDAS DE ALEJA
                </p>
            </div>
        </section>
    );
};

export default QuoteSection;
