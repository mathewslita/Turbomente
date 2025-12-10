import React from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Check, Flame, MessageCircle, AlertTriangle } from 'lucide-react';

export const Pricing = () => {
    // Enlace de WhatsApp placeholder - El usuario deberá proveer el número real
    const whatsappLink = "https://wa.me/593984854258?text=Hola,%20quiero%20reservar%20mi%20cupo%20de%20Turbomente%20Gold%20con%20la%20oferta%20de%20$29.99";

    return (
        <Section id="pricing">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-500/10 border border-red-500/50 text-red-400 font-bold text-sm mb-4 animate-pulse">
                    <Flame className="w-4 h-4 fill-red-400" /> ¡LIQUIDACIÓN DE CUPOS FAMILIARES!
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Acceso Total. <span className="text-yellow-400">Precio Increible.</span></h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Lo mejor de la IA por menos de lo que pagarias en cualquier otro lugar. Acceso oficial a Google One AI Premium por 12 meses.
                </p>
            </div>

            <div className="max-w-md mx-auto relative">
                {/* Glow effect distinctivo para Gold */}
                <div className="absolute inset-0 bg-yellow-500/20 blur-[100px] rounded-full -z-10"></div>

                <Card className="flex flex-col relative border-yellow-500/50 bg-slate-900/80 shadow-[0_0_40px_rgba(234,179,8,0.2)] overflow-hidden">

                    {/* Badge superior estilo etiqueta */}
                    <div className="absolute top-0 right-0">
                        <div className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">
                            OFERTA FLASH
                        </div>
                    </div>

                    <div className="p-2 text-center border-b border-white/5">
                        <h3 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                            Turbomente <span className="text-yellow-400">Gold</span>
                        </h3>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                        <div className="text-center mb-6">
                            <span className="text-slate-500 line-through text-sm">Precio Normal: $240 USD</span>
                            <div className="flex items-center justify-center gap-1 mt-1">
                                <span className="text-5xl font-bold text-white">$29.99</span>
                                <span className="text-xl font-bold text-yellow-400"> / AÑO</span>
                            </div>
                            <p className="text-green-400 text-sm font-medium mt-2">Pago Único - Sin Mensualidades</p>
                        </div>

                        {/* Barra de Progreso de Escasez */}
                        <div className="bg-slate-950 rounded-lg p-4 border border-white/10 mb-6">
                            <div className="flex justify-between text-xs font-bold mb-2">
                                <span className="text-slate-300">Estado de Cupos:</span>
                                <span className="text-red-400 animate-pulse">¡Quedan solo 3!</span>
                            </div>
                            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-red-500 to-yellow-500 w-[95%]"></div>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-2 text-center">* Una vez se llene, cerramos la oferta para siempre.</p>
                        </div>

                        <div className="h-px bg-white/10 mb-6"></div>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-start gap-3 text-slate-200">
                                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                                <span><strong>Gemini Advanced</strong> (Modelo 3.0)</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-200">
                                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                                <span><strong>2 TB</strong> de Almacenamiento Cloud</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-200">
                                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                                <span>IA integrada en Docs, Gmail, Slides</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-200">
                                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                                <span>Garantía de 12 meses + Soporte</span>
                            </li>
                        </ul>

                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-auto">
                            <Button variant="gold" className="w-full text-lg py-4 shadow-lg hover:scale-[1.02] transition-transform">
                                <MessageCircle className="w-5 h-5 mr-2" /> Quiero mi Acceso Ya
                            </Button>
                        </a>
                        <p className="text-xs text-center text-slate-500 mt-3 flex items-center justify-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Activación Inmediata vía Transferencia Local
                        </p>
                    </div>
                </Card>
            </div>
        </Section>
    );
};
