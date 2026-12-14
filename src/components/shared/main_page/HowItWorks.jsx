import { steps } from "@/services/contants/how-it-works-steps.constant";
import { SectionHeading } from ".";

export default function HowItWorks () {
    return (
        <section id="how-it-works" className="px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
            <div className="mx-auto max-w-322.5">
                <SectionHeading 
                    eyebrow="NO COMPLACTED ROUTINE"
                    title="Три прості кроки."
                    description="Не потрібно змінювати весь свій день. Достатньо приділяти словам трохи уваги регулярно"
                />

                <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20">
                    <div className="absolute left-[16%] right-[16%] top-8 hidden border-t border-dashed border-[#78645B]/50
                    md:block" />

                    { steps.map(({ icon: Icon, number, title, text }) => (
                        <article key={ number } className="relative text-center">
                            <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-[22px]
                            border border-[#E9A17D]/20 bg-[#292222] text-[#E9A17D] shadow-[0_0_0_9px_#171516]">
                                <Icon size={ 23 } strokeWidth={ 1.6 } />
                            </div>
                            <p className="mt-7 text-[10px] font-semibold tracking-[2px] text-[#D99A7C]">STEP {number}</p>
                            <h3 className="mt-2 text-xl font-semibold text-[#F1E8E2]">{title}</h3>
                            <p className="mx-auto mt-3 max-w-75 text-sm leading-7 text-[#AFA4A0]">{text}</p>
                        </article>
                    )) }
                </div>
            </div>
        </section>
    )
}