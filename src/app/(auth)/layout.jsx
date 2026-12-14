import Link from "next/link";
import { BookOpen } from "lucide-react";

const CURRENT_DATE = new Date().getFullYear()

export default function AuthLayout({ children }) {
    return (
        <main className="min-h-screen bg-[#171516] text-[#F5F0EB]">
            <div className="grid min-h-screen lg:grid-cols-2">

                <section className="hidden flex-col justify-between border-r border-white/[0.07] bg-[#201B1C] p-12 lg:flex">
                    <Link href="/" className="text-2xl font-semibold">
                        RePeater<span className="text-[#E9A17D]">.</span>
                    </Link>

                    <div className="max-w-112.5">
                        <BookOpen size={32} className="mb-8 text-[#E9A17D]" />

                        <h1 className="text-5xl font-semibold leading-tight">
                            Кожне нове слово —
                            <span className="block italic text-[#E9A17D]">
                                маленьке відкриття.
                            </span>
                        </h1>

                        <p className="mt-6 text-[#BDB2AD]">
                            Створюй власний словник та відкривай нові можливості мови.
                        </p>
                    </div>

                    <p className="text-xs text-[#746A66]">
                        © { CURRENT_DATE } RePeater
                    </p>
                </section>

                <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
                    <div className="w-full max-w-110">
                        {children}
                    </div>
                </section>

            </div>
        </main>
    );
}