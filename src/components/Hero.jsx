import React from 'react';

const Hero = () => {
    return (
        <section className="relative w-full min-h-[90vh] bg-brand-yellow overflow-hidden flex items-center pt-20">

            {/* Background Decor */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-pink rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="text-center md:text-left space-y-6">
                        <div className="inline-block bg-brand-black text-white px-4 py-1 transform -rotate-2 mb-4">
                            <span className="font-display tracking-widest uppercase text-sm md:text-base">
                                LA MEJOR AREPA DE LA CIUDAD
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-display text-brand-black leading-none drop-shadow-lg">
                            SABOR QUE <br />
                            <span className="text-white text-shadow-lg">GOLPEA</span> <br />
                            FUERTE
                        </h1>

                        <p className="text-xl text-brand-black/80 font-medium max-w-lg mx-auto md:mx-0">
                            Arepas rellenas con el auténtico sazón que te dejará pidiendo la revancha. ¡Prepárate para el impacto!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                            <a href="#menu" className="bg-brand-black text-white hover:bg-white hover:text-brand-black border-2 border-brand-black px-8 py-4 font-display text-xl uppercase tracking-wider transition-all duration-300 shadow-[6px_6px_0px_#fa539b] hover:translate-x-1 hover:translate-y-1 hover:shadow-none inline-block text-center cursor-pointer">
                                VER MENÚ
                            </a>
                        </div>
                    </div>

                    {/* Hero Image / Composition */}
                    <div className="relative">
                        <div className="relative w-full aspect-square max-w-lg mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            {/* Decorative Frames */}
                            <div className="absolute inset-0 border-4 border-brand-black bg-white transform translate-x-4 translate-y-4 z-0"></div>

                            {/* Main Image Holder */}
                            <div className="absolute inset-0 border-4 border-brand-black bg-gray-200 overflow-hidden z-10 flex items-center justify-center">
                                <img
                                    src="/arepa.jpeg"
                                    alt="Arepa deliciosa"
                                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                                />
                            </div>

                            {/* Badge */}
                            <div className="absolute -top-6 -right-6 bg-brand-pink text-white w-24 h-24 rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-bounce z-20">
                                <span className="font-display text-center leading-tight">
                                    100%<br />MAÍZ
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Separator */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-brand-black transform skew-y-2 origin-bottom-right"></div>
        </section>
    );
};

export default Hero;
