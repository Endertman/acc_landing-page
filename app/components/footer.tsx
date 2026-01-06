import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-black text-white w-full py-12 px-6 md:px-12 mt-12 border-t-4 border-[#ff3333]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">

                <div className="md:col-span-1 flex flex-col items-start gap-4">
                    <div className="flex items-center justify-center h-16 w-16 bg-white rounded-full">
                        <Image
                            src="/images/logo.svg"
                            alt="ACC Logo"
                            width={40}
                            height={40}
                            className="w-10 h-10 object-contain"
                        />
                    </div>
                    <h2 className="text-3xl font-display text-[#ff3333]">ACC</h2>
                    <p className="font-lexend text-sm text-gray-400 leading-relaxed">
                        Asociación de Computación Científica.<br />
                        Innovando desde el código.
                    </p>
                </div>

                <div className="md:col-span-1 flex flex-col gap-4">
                    <h3 className="font-vt323 text-2xl text-white uppercase tracking-wider">Explorar</h3>
                    <nav className="flex flex-col gap-2 font-ubuntu text-gray-300">
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Inicio</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Eventos</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Proyectos</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Nosotros</Link>
                    </nav>
                </div>

                <div className="md:col-span-1 flex flex-col gap-4">
                    <h3 className="font-vt323 text-2xl text-white uppercase tracking-wider">Recursos</h3>
                    <nav className="flex flex-col gap-2 font-ubuntu text-gray-300">
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Blog</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Guias</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Privacidad</Link>
                        <Link href="#" className="hover:text-[#ff3333] transition-colors hover:translate-x-1 duration-200">Términos</Link>
                    </nav>
                </div>

                <div className="md:col-span-1 flex flex-col gap-4">
                    <h3 className="font-vt323 text-2xl text-white uppercase tracking-wider">Conectar</h3>
                    <p className="font-lexend text-sm text-gray-400 mb-2">
                        Únete a nuestra comunidad de desarrolladores.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg hover:bg-[#ff3333] hover:text-white transition-all duration-300">
                            GH
                        </a>
                        <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg hover:bg-[#ff3333] hover:text-white transition-all duration-300">
                            IG
                        </a>
                        <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg hover:bg-[#ff3333] hover:text-white transition-all duration-300">
                            X
                        </a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="font-mono text-xs text-gray-500">
                    © {new Date().getFullYear()} ACC. BUILD THE FUTURE.
                </p>
                <p className="font-mono text-xs text-gray-600">
                    Unab
                </p>
            </div>
        </footer>
    );
}