import { ArrowRight, Play } from "lucide-react";
import WordPreviewCard from "../../ui/WordPreviewCard";

export default function Hero() {
    return (
        <section className="relative mx-auto grid max-w-360 items-center gap-14 px-5 pb-24 pt-16
        sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-14 lg:pb-36 lg:pt-28">
            <div className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-[#9B6554]/10 blur-[110px]" />
            <div className="relative z-10 max-w-162.5">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E9A17D]/20 bg-[#E9A17D]/[0.07]
                px-4 py-2 text-[11px] trancking-[1.1px] text-[#E9A17D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E9A17D]" />
                    A MORE HUMAN WAY TO LEARN WORDS
                </div>
                <h1 className="font-semibold max-w-170 text-[clamp(2.8rem,7vw,5.7rem)] leading-0.99 tracking-[-0.065rem]">
                    Words worth
                    <br />
                    <span className="font-medium italic text-[#E9A17D]">remembering.</span>
                </h1>
                <p className="mt-7 max-w-125 text-[15px] leading-7 text-[#BDB2AD] sm:text-[17px] sm:leading-8">
                    Збирай цікаві слова, повертайся до них у потрібний момент і поступово
                    створюй власний словник. Без зубріння — у своєму ритмі.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <a href="/register" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E9A17D]
                    px-7 py-4 text-sm font-semibold text-[#261C19] transition hover:-translate-y-0.5 hover:bg-[#F2B18F]">
                        Створити свій словник <ArrowRight size={17} />
                    </a>
                    <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 rounded-full border 
                    border-white/15 px-7 py-4 text-sm font-medium text-[#E9E0DB] transition hover:border-white/30 
                    hover:bg-white/4">
                        <Play size={14} /> Як це працює
                    </a>
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#988DBB]">
                    <span>✳ Твій особистий словник</span>
                    <span>✳ Розумні повторення</span>
                    <span>✳ Навчання без поспіху</span>
                </div>
            </div>

            <div className="relative z-10 px-2 py-4 sm:px-8 lg:px-0">
                <div className="absolute inset-8 rounded-full bg-[#B77961]/10 blur-[85px]" />
                <div className="relative">
                    <div className="mb-4 ml-auto mr-3 w-fit rotate-3 rounded-xl border border-white/10 bg-[#2B2525]
                    px-4 py-2 text-[11px] text-[#D8C9C1] shadow-lg">
                        a new word, a new little discovery
                    </div>
                    <WordPreviewCard />
                     <div className="absolute -right-1 top-1/2 hidden h-20 w-20 -translate-y-1/2 rotate-12 items-center justify-center rounded-full border border-[#E9A17D]/30 bg-[#1C191A] text-center text-[10px] leading-4 text-[#E9A17D] 
                     sm:flex">
                        LEARN<br />A LITTLE<br />EVERY DAY
                    </div>
                </div>
            </div>
        </section>
    )
}