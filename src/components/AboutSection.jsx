import React from 'react';

const AboutSection = () => {
    const images = [
        { id: 1, color: "bg-blue-400", rotate: "-rotate-2" },
        { id: 2, color: "bg-green-400", rotate: "rotate-3" },
        { id: 3, color: "bg-yellow-400", rotate: "-rotate-1" },
    ];

    return (
        <section id="about" className="bg-brand-pink py-20 px-4 overflow-hidden relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Image Grid */}
                    <div className="relative h-[500px] w-full hidden md:block">
                        {images.map((img, index) => (
                            <div
                                key={img.id}
                                className={`absolute w-48 h-64 border-4 border-white shadow-xl ${img.color} ${img.rotate} transition-transform hover:scale-110 hover:z-50`}
                                style={{
                                    top: `${index * 50}px`,
                                    left: `${index * 80}px`,
                                    zIndex: index
                                }}
                            >
                                <div className="flex items-center justify-center h-full text-white font-display text-2xl opacity-50">
                                    FOTO
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile simplified grid */}
                    <div className="md:hidden flex flex-col gap-4 mb-8">
                        <div className="w-full h-64 bg-yellow-400 border-4 border-white shadow-lg flex items-center justify-center">
                            <span className="font-display text-white text-2xl opacity-50">FOTO</span>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="bg-brand-black/90 p-8 md:p-12 border-4 border-brand-yellow shadow-[8px_8px_0px_#fff] transform rotate-1">
                        <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
                            HISTORIA DE <span className="text-brand-yellow">CAMPEONES</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                            Las Quesudas de Alejas: arepas de queso recién hechas, rellenas de sabor y coronadas con toppings irresistibles que convierten cada mordisco en una experiencia única e inolvidable.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="h-1 flex-1 bg-brand-pink"></div>
                            <span className="text-brand-yellow font-display text-xl">DESDE 2020</span>
                            <div className="h-1 flex-1 bg-brand-pink"></div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
