import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-brand-black/95 backdrop-blur-sm border-b-2 border-brand-yellow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a href="#" className="flex items-center gap-2">
                            <span className="text-lg md:text-2xl font-display text-brand-pink tracking-wider transform -rotate-2 border-2 border-white px-2 py-1 bg-brand-black shadow-[2px_2px_0px_#fff]">
                                LAS QUESUDAS DE ALEJA
                            </span>
                        </a>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a href="#menu" className="text-white hover:text-brand-pink px-3 py-2 text-lg uppercase font-bold transition-colors duration-300">MENÚ</a>
                            <a href="#about" className="text-white hover:text-brand-pink px-3 py-2 text-lg uppercase font-bold transition-colors duration-300">NOSOTROS</a>
                            <a href="#contact" className="text-white hover:text-brand-pink px-3 py-2 text-lg uppercase font-bold transition-colors duration-300">CONTACTO</a>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <a
                            href="https://wa.me/573042097399"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-white hover:text-[#25D366] text-white font-display uppercase tracking-wider px-6 py-2 rounded-full border-2 border-transparent hover:border-[#25D366] transition-all duration-300 transform hover:scale-105 shadow-[4px_4px_0px_#000] flex items-center gap-2"
                        >
                            <span>WhatsApp</span>
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-brand-pink focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isOpen ? (
                                <svg className="block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-brand-black border-t border-gray-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
                        <a href="#menu" className="block px-3 py-2 text-white hover:text-brand-pink font-display text-xl uppercase">MENÚ</a>
                        <a href="#about" className="block px-3 py-2 text-white hover:text-brand-pink font-display text-xl uppercase">NOSOTROS</a>
                        <a href="#contact" className="block px-3 py-2 text-white hover:text-brand-pink font-display text-xl uppercase">CONTACTO</a>
                        <a
                            href="https://wa.me/573042097399"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 w-full bg-[#25D366] text-white font-display uppercase py-3 rounded-lg block hover:bg-white hover:text-[#25D366] transition-colors border-2 border-transparent hover:border-[#25D366]"
                        >
                            WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
