export function SectionHeading({ eyebrow, title, description, align = "center" }) {
    const centered = align === "center";

    return (
        <div className={`max-w-162.5 ${ centered ? "mx-auto text-center" : "text-left" }`}>
            { eyebrow && (
                <p className="mb-4 font-semibold text-[11px] uppercase tracking-[2px] text-[#D99A7C]">
                    { eyebrow }
                </p>
            ) }

            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-1.6px] text-[#F2EAE5] sm:text-4xl
            lg:text-[46px]">
                { title }
            </h2>

            { description && (
                <p className="mt-5 text-sm leading-7 sm:text-base text-[#AFA4A0]">
                    { description }
                </p>
            ) }
        </div>
    )
}