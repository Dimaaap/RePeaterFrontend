import { features, toneStyles } from "@/services/contants/features.const";
import { SectionHeading } from ".";

export default function Features() {
    return (
        <section id="features" className="border-y border-white/[0.07] bg-[#1D1A1B] px-5 py-24
        sm:px-8 lg:px-14 lg:py-32">
            <div className="mx-auto max-w-322.5">
                <SectionHeading 
                    eyebrow="A SMALL TOOL, A BIG DIFFERENCE"
                    title={<>Менше зубріння. <br /><span className="italic text-[#E9A17D]">Більше справжнього</span> знання.</>}
                    description="Усе необхідне, щоб нові слова залишались з тобою надовго - просто, спокійно та без зайвого шуму."
                />

                <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
                    { features.map(({ number, icon: Icon, title, text, tone }) => (
                        <article key={ number } className="group rounded-[22px] border border-white/[0.07]
                        bg-[#252122] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 
                        hover:bg-[#2A2526] sm:p-7" >
                            <div className="flex items-center justify-between">
                                <span className="text-[11px] text-[#807672]">{ number }</span>
                                <span className={`rounded-xl p-3 ${ toneStyles[tone] }`}><Icon size={ 20 } strokeWidth={ 1.7 } /></span>
                            </div>
                            <h3 className="mt-9 text-lg font-semibold tracking-[-0.4px] text-[#F1E8E2]">{ title }</h3>
                            <p className="mt-3 leading-6 text-[13px] text-[#AFA4A0]">{ text }</p>
                        </article>
                    )) }
                </div>
            </div>
        </section>
    )
}