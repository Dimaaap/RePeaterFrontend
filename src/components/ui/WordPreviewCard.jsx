import { AudioLines, Bookmark, Sparkles } from "lucide-react";

export default function WordPreviewCard() {
    return (
        <div className="relative mx-auto w-full max-w-110">
            <div className="absolute -right-5 -top-7 h-28 w-28 rounded-full bg-[#D58B70]/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#242021] p-5 
            shadow-[0_25px_90px_rgba(0,0,0,0.35)] sm:p-7">
                <div className="mb-8 flex items-center justify-between">
                    <span className="rounded-full px-3 bg-[#39A17D]/10 py-1.5 text-[11px] font-medium tracking-wide
                    text-[#E9A17D]">
                        YOUR PERSONAL DICTIONARY
                    </span>
                    <button
                        aria-label="Зберегти слово" className="text-[#AFA4A0] transition hover:text-white"
                    >
                        <Bookmark size={ 18 } />
                    </button>
                </div>

                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="mb-2 text-xs text-[#AFA4A0]">noun · /ˌsɜːr.ənˈdɪp.ə.ti</p>
                        <h3 className="font-semibold text-[38px] leading-none tracking-[-1.8px] sm:text-[46px]">
                            Serendipity<span className="text-[#E9A17D]">.</span>
                        </h3>
                    </div>
                    <button aria-label="Прослухати вимову" className="mt-2 rounded-full bg-[#373031] p-3 text-[#E9A17D] 
                    transition hover:bg-[#493B39]">
                        <AudioLines size={19} />
                    </button>
                </div>

                <p className="mt-5 text-[15px] text-[#E8DDD7]">Щаслива випадковість</p>
                <div className="mt-5 rounded-2xl p-4 bg-[#1B191A]">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#AFA4A0]">
                        Example
                    </p>
                    <p className="text-[13px] leading-6 text-[#D0C6C1]">
                        “Finding that little bookshop was pure serendipity.”
                    </p>
                </div>
                <div className="mt-4 flex items-center gap-2 text-[11px] text-[#B7AAA4]">
                    <Sparkles size={ 13 } className="text-[#DDA17E]" />
                    A little unexpected joy.
                </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-[#2B2525] px-4 py-3 
            shadow-xl sm:block">
                <p className="text-[10px] text-[#AFA4A0]">THIS WEEK</p>
                <p className="mt-1 text-sm font-medium text-[#F3EAE4]">12 words learned <span className="text-[#DDA17E]">↗</span></p>
            </div>
        </div>
    )
}