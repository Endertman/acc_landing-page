"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    return (
    <header className="flex items-center justify-between py-3 md:px-12 font-sans sticky top-0 bg-white/95 backdrop-blur-xl z-50 border-b border-gray-100">

        <div className="flex-shrink-0">
            <Link href="/">
                <Image
                    src="/images/logo.svg"
                    alt="Logo ACC"
                    width={100}
                    height={100}
                    className="w-auto h-10 md:h-12 object-contain"
                    priority
                />
            </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-gray-900 bg-gray-50/50 p-2 px-6 rounded-full border border-gray-100">
            {['Inicio', 'Nosotros', 'Servicios', 'Proyectos', 'Contacto'].map((item, index) => (
                <Link key={index} href="#" className="hover:text-[#ff3333] transition-colors font-ubuntu">
                    {item}
                </Link>
            ))}
        </nav>

        <div className="flex items-center">
            <div className="hidden md:block">
                <button className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all hover:scale-105 duration-200">
                    Actividades
                </button>
            </div>

            <button
                className="md:hidden p-2 text-black hover:bg-gray-100 rounded-full transition-colors z-[60] relative"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
            >
                {isMenuOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                )}
            </button>
        </div>

        <div className={`
            fixed inset-0 bg-white z-[55] flex flex-col items-center justify-center gap-8 
            transition-all duration-300 ease-in-out md:hidden
            ${isMenuOpen ? 'opacity-100 translate-x-0 visible' : 'opacity-0 translate-x-full invisible'}
        `}>
            <nav className="flex flex-col items-center gap-6 text-xl font-medium text-gray-900">
                {['Inicio', 'Nosotros', 'Servicios', 'Proyectos', 'Contacto'].map((item, index) => (
                    <Link
                        key={index}
                        href="#"
                        className="hover:text-[#ff3333] transition-colors font-ubuntu"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {item}
                    </Link>
                ))}
            </nav>
            <button className="px-8 py-3 bg-black text-white text-lg font-medium rounded-full hover:bg-gray-800 transition-colors">
                Actividades
            </button>
        </div>
    </header>
    );
}