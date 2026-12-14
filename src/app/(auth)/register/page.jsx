import RegisterForm from "@/components/ui/RegisterForm";

export default function RegisterPage() {
    return (
        <>
            <div className="mb-9">
                <p className="mb-3 text-xs font-sembiold uppercase tracking-[2px] text-[#E9A17D]">
                    GET STARTED
                </p>

                <h2 className="text-4xl font-semibold tracking-tight">
                    Створи акаунт
                </h2>

                <p className="mt-3 text-sm text-[#AFA4A0]">
                    Почни збирати слова, які хочеш запам'ятати.
                </p>
            </div>

            <RegisterForm />
        </>
    )
}