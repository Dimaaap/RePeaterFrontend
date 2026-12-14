import { footerLinks } from "@/services/contants/footer.constant";

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer () {
    return (
        <footer className="border-t border-white/8 px-5 py-8 sm:px-8 lg:px-14">
            <div className="mx-auto flex max-w-322.5 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <a href="#" className="text-xl font-semibold tracking-[-1px]">RePeater<span className="text-[#E9A17D]">.</span></a>
                    <p className="mt-2 text-xs text-[#827772]">Зберігай слова. Відкривай більше.</p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {footerLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-xs text-[#AFA4A0] transition hover:text-white">
                        {link.label}
                        </a>
                    ))}
                </div>
                <p className="text-[11px] text-[#746A66]">© {CURRENT_YEAR} RePeater</p>
            </div>
        </footer>
  );
}