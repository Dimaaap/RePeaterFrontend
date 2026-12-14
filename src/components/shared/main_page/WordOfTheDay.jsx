import { ArrowUpRight, AudioLines, Sparkles } from "lucide-react";

export default function WordOfTheDay () {
    return (
        <section id="word-of-the-day" className="px-5 pb-24 sm:px-8 lg:px-14 lg:pb-32">
            <div className="mx-auto max-322.5">
                <div className="overflow-hidden border rounded-[28px] border-white/10 bg-[#262122]">
                    <div className="grid lg:grid-cols-[1fr_0.9fr]">
                        <div className="relative overflow-hidden min-h-75 lg:min-h-117.5">
                            <div className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85')" }}
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-[#201B1B]/70 via-transparent to-black/10" />
                            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between sm:bottom-8 sm:left-8">
                                <div>
                                    <p className="font-semibold uppercase text-[10px] tracking-[2px] text-white/70">
                                        A MOMENT TO LEARN
                                    </p>
                                    <p className="mt-2 text-2xl font-medium text-white">One word at a time.</p>
                                </div>
                                <span className="rounded-full border border-white/30 bg-black/20 px-3 py-2
                                text-[10px] text-white backdrop-blur-sm">№ 024</span>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                            <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[2px]
                            text-[#D99A7C]">
                                <Sparkles size={ 13 } /> WORD OF THE DAY
                            </p>
                            <div className="flex items-center gap-4">
                                <h2 className="text-4xl font-semibold sm:text-5xl tracking-[-1.8px] text-[#F4ECE7]">Wanderlust</h2>
                                <button aria-label="Прослухати вимову" className="rounded-full bg-[#3A3030] p-3 
                                text-[#E9A17D] hover:bg-[#493B39]">
                                    <AudioLines size={19} />
                                </button>
                            </div>
                            <p className="mt-3 text-sm text-[#BEB1AA]">noun · /ˈwɒn.də.lʌst/</p>
                            <p className="mt-7 text-xl text-[#E9A17D]">Потяг до подорожей</p>
                            <p className="mt-4 text-sm leading-7 max-w-107.5 text-[#B8ACA6]">
                                A strong desire to travel and explore the world. Те саме відчуття,
                                коли хочеться побачити, що знаходиться за наступним поворотом.
                            </p>
                            <div className="mt-7 rounded-2xl bg-[#1D1A1B] p-4">
                                <p className="text-[10px] uppercase tracking-[1.5px] text-[#8F827C]">IN A SENTENCE</p>
                                <p className="mt-2 text-sm leading-6 text-[#E0D5CF]">“Her wanderlust took her to places 
                                she had only read about.”</p>
                            </div>
                            <a href="/register" className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold 
                            text-[#E9A17D] transition hover:gap-3">
                                Збирай власні слова <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}