import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './MenuCarousel.css';

const MenuCarousel = () => {
    // 14 Dummy Items
    // Real Menu Items from Public Folder
    const menuFiles = [
        "Campesina-con-lechera-y-guayaba.jpeg",
        "Campesina-con-lechera.jpeg",
        "Costeña-con-lechera-y-guayaba.jpeg",
        "La-mas-quesuda-con-mozarella.jpeg",
        "Piña-campesino-y-lechera.jpeg",
        "Piña-con-lechera.jpeg",
        "Pollo-con-lechera-y-dulce-de-maiz.jpeg",
        "Pollo-con-lecheray-yshowy.jpeg",
        "Pollo-y-maicitos-con-lechera.jpeg",
        "Quesuda-sencilla-con-guayaba.jpeg",
        "Quesuda-sencilla-con-lechera.jpeg",
        "Salchicha-showy-y-dulce-de-maiz.jpeg",
        "Salchicha-zenu-con-lechera.jpeg",
        "Salchicha-zenu-con-showy.jpeg"
    ];

    const menuItems = menuFiles.map((fileName, index) => {
        // Format title: remove extension, replace hyphens with spaces, capitalize
        const rawTitle = fileName.replace('.jpeg', '').replace(/-/g, ' ');
        const title = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);

        return {
            id: index + 1,
            category: index % 2 === 0 ? "Recomendada" : "Favorita",
            title: title,
            image: `/${fileName}`,
            price: "$15.000", // Default price, can be updated if needed
            color: "bg-white"
        };
    });

    return (
        <section id="menu" className="bg-brand-pink py-24 overflow-hidden relative">

            {/* Header Section from Reference */}
            <div className="text-center mb-16 relative z-10 px-4">
                <h2 className="text-5xl md:text-6xl font-display text-white drop-shadow-sm mb-3 tracking-wide">
                    Favoritas de Queso
                </h2>
                <p className="text-white font-body text-lg md:text-xl font-medium opacity-90">
                    Intentamos no tener favoritos, ¡pero es imposible evitarlo!
                </p>
            </div>

            <div className="max-w-[1600px] mx-auto relative px-4 sm:px-12">

                {/* Custom Navigation Buttons */}
                <div className="swiper-button-prev-custom absolute top-1/2 left-4 md:left-20 z-20 transform -translate-y-1/2 cursor-pointer text-brand-black hover:text-white transition-colors">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-2 border-transparent hover:border-white transition-all shadow-lg">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </div>
                </div>
                <div className="swiper-button-next-custom absolute top-1/2 right-4 md:right-20 z-20 transform -translate-y-1/2 cursor-pointer text-brand-black hover:text-white transition-colors">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-2 border-transparent hover:border-white transition-all shadow-lg">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </div>
                </div>

                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    loop={true}
                    spaceBetween={30}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 2.5,
                        slideShadows: false,
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    modules={[EffectCoverflow, Pagination, Navigation]}
                    className="mySwiper !pb-12 !overflow-visible"
                    initialSlide={2}
                >
                    {menuItems.map((item) => (
                        <SwiperSlide key={item.id} style={{ width: '260px', height: '400px' }} className="transition-all duration-300">
                            {/* Card - Pure White, Rounded */}
                            <div className="bg-pink-50/90 rounded-[30px] p-5 h-full flex flex-col shadow-2xl transform transition-transform hover:-translate-y-2">

                                {/* Image - Black Square with rounded corners */}
                                <div className="aspect-square w-full bg-[#111] rounded-[20px] overflow-hidden relative mb-5 shadow-inner group">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                </div>

                                {/* Content - Left Aligned Text */}
                                <div className="flex-1 flex flex-col items-start text-left pl-1">
                                    <span className="text-brand-pink font-bold text-sm uppercase tracking-wide mb-1 block">
                                        {item.category}
                                    </span>
                                    <h3 className="text-3xl font-display text-brand-black leading-none mb-auto">
                                        {item.title}
                                    </h3>

                                    <button className="mt-4 text-gray-500 font-medium text-sm flex items-center gap-1 hover:text-brand-pink transition-colors group">
                                        Ordenar ahora
                                        <span className="group-hover:translate-x-1 transition-transform inline-block ml-1">→</span>
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default MenuCarousel;
