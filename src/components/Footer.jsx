import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-brand-black text-white py-12 px-4 border-t-8 border-brand-yellow relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                {/* Location & Hours */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-display text-brand-pink mb-4">UBÍCANOS</h3>
                    <p className="text-gray-300 flex flex-col gap-1">
                        <span className="font-bold text-white">Calle 57a # 66bb 46</span>
                        <span>Valadares, Bello</span>
                    </p>
                    <div className="pt-2">
                        <p className="font-bold text-brand-yellow">HORARIO DE ATENCIÓN</p>
                        <p className="text-gray-300">5:50 PM - 11:00 PM</p>
                    </div>
                </div>

                {/* Delivery Info */}
                <div className="space-y-4 flex flex-col items-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 animate-pulse">
                        <span className="text-3xl">🛵</span>
                    </div>
                    <h3 className="text-2xl font-display text-brand-yellow">DOMICILIOS</h3>
                    <p className="text-gray-300">
                        ¡Solo en Bello!
                    </p>
                    <a
                        href="https://wa.me/573042097399"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold hover:bg-[#128C7E] transition-colors"
                    >
                        <span>WhatsApp: 304 209 7399</span>
                    </a>
                </div>

                {/* Brand / Copyright */}
                <div className="space-y-4 flex flex-col justify-between">
                    <div>
                        <h3 className="text-3xl font-display text-white transform -rotate-2 inline-block border-b-4 border-brand-pink pb-1">
                            LAS QUESUDAS
                        </h3>
                        <p className="text-gray-400 text-sm mt-4">
                            Sabor auténtico que golpea fuerte en cada mordisco.
                        </p>
                    </div>
                    <p className="text-gray-600 text-xs mt-auto">
                        © 2026 Las Quesudas de Aleja. Hecho con puro sabor.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
