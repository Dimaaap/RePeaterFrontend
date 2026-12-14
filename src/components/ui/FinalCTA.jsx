import { ArrowRight } from "lucide-react";

export default function FinalCTA () {
    return (
    <section className="px-5 pb-24 sm:px-8 lg:px-14 lg:pb-28">
      <div className="relative mx-auto max-w-322.5 overflow-hidden rounded-[28px] bg-[#DDA080] px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full border border-[#5B3428]/10" />
        <div className="absolute -bottom-40 -right-16 h-96 w-96 rounded-full border border-[#5B3428]/10" />
        <div className="relative z-10 mx-auto max-w-162.5">
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#634438]">YOUR NEXT WORD IS WAITING</p>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-2px] text-[#2B211E] sm:text-5xl lg:text-[58px]">
            Зроби місце для нових слів.
          </h2>
          <p className="mx-auto mt-5 max-w-117.5 text-sm leading-7 text-[#5D4238]">
            Почни збирати власний словник і перетвори маленькі щоденні відкриття на великі результати.
          </p>
          <a href="/register" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#292120] px-7 py-4 text-sm 
          font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#403331]">
            Почати безкоштовно <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}