import React from 'react';

const ContactSection = () => {
    return (
        <section id="contact" className="bg-brand-yellow py-20 px-4 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="bg-brand-black p-8 md:p-12 border-4 border-white shadow-[12px_12px_0px_#fa539b] transform rotate-1">

                    <div className="text-center mb-10">
                        <h2 className="text-4xl md:text-5xl font-display text-white mb-4 uppercase">
                            ¡Ponte en <span className="text-brand-yellow">Contacto!</span>
                        </h2>
                        <p className="text-gray-400 text-lg">
                            ¿Tienes hambre de una quesuda? Escríbenos o visítanos.
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-white font-display tracking-wider text-sm">Nombre</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#222] border-2 border-[#333] text-white px-4 py-3 focus:outline-none focus:border-brand-pink focus:bg-black transition-colors font-medium"
                                    placeholder="Tu Nombre"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-white font-display tracking-wider text-sm">Teléfono</label>
                                <input
                                    type="tel"
                                    className="w-full bg-[#222] border-2 border-[#333] text-white px-4 py-3 focus:outline-none focus:border-brand-pink focus:bg-black transition-colors font-medium"
                                    placeholder="300 123 4567"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-white font-display tracking-wider text-sm">Mensaje</label>
                            <textarea
                                rows="4"
                                className="w-full bg-[#222] border-2 border-[#333] text-white px-4 py-3 focus:outline-none focus:border-brand-pink focus:bg-black transition-colors font-medium resize-none"
                                placeholder="¡Quiero una Quesuda ya!"
                            ></textarea>
                        </div>

                        <button className="w-full bg-brand-pink text-white font-display text-xl uppercase py-4 border-2 border-transparent hover:bg-white hover:text-brand-pink hover:border-brand-pink transition-all duration-300 shadow-[6px_6px_0px_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                            ENVIAR MENSAJE
                        </button>
                    </form>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;
