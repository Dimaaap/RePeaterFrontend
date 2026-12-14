"use client";

import { links } from "@/services/contants/nabvar.const";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";


export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="relative z-50 mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-14">
            <nav className="flex h-19 items-center justify-between border-b border-white/9">
                <a href="#" className="text-[25px] font-semibold tracking-[-1.4px]">
                    RePeater <span className="text-[#E9A17D]">.</span>
                </a>

                <div className="hidden items-center gap-9 md:flex">
                    { links.map((link) => (
                        <a
                            key={ link.href }
                            href={ link.href }
                            className="text-[13px] text-[#BEB5B0] transition hover:text-white"
                        >
                            { link.label }
                        </a>
                    )) }
                </div>

                <div className="hidden items-center gap-5 md:flex">
                    <a href="/login" className="text-[13px] text-[#E7DFDA] hover:text-white">
                        Увійти
                    </a>
                    <a href="/register"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E9A17D] px-5 py-3 text-[13px] font-semibold
                    text-[#241B18] transition hover:bg-[#F2B18F]"
                    >
                        Спробуйте безкоштовно <ArrowUpRight size={15} />
                    </a>
                </div>

                <button
                    type="button"
                    aria-label={ isOpen ? "Закрити меню" : "Відкрити меню" }
                    aria-expanded={ isOpen }
                    onClick={() => setIsOpen((value) => !value)}
                    className="rounded-full border border-white/10 p-2 text-white md:hidden"
                >
                    { isOpen ? <X size={ 20 } /> : <Menu size={ 20 } /> }
                </button>
            </nav>

            { isOpen && (
                <div className="absolute left-0 right-0 top-19 border-b border-white/10 bg-[#201D1E] px-5 py-6 shadow-2xl 
                md:hidden">
                    <div className="flex flex-col gap-5">
                        { links.map((link) => (
                            <a
                                key={ link.href }
                                href={ link.href }
                                onClick={ () => setIsOpen(false) }
                                className="text-sm text-[#E7DFDA]"
                            >
                                { link.label }
                            </a>
                        )) }

                        <div className="mt-2 flex items-center gap-5 borer-t border-white/10 pt-5">
                            <a href="/login" className="text-sm text-[#E7DFDA]">Увійти</a>
                            <a href="/register" className="rounded-full bg-[#E9A17D] px-4 py-2.5 text-sm
                            font-semibold text-[#241B18]">
                                Почати навчання
                            </a>
                        </div>
                    </div>
                </div>
            ) }
        </header>
    )
}