"use client";

import { ArrowRight, Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
import { useState } from "react";

const initialValues = {
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    confirm_password: ""
}


export default function RegisterForm() {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setValues((prev) => ({
            ...prev,
            [name]: value
        }))

        setErrors((prev) => ({
            ...prev,
            [name]: "",
            submit: ""
        }))
    }

    const validate = () => {
        const newErrors = {};

        if (!values.first_name.trim()) {
            newErrors.first_name = "Введи своє ім'я";
        }

        if (!values.last_name.trim()) {
            newErrors.last_name = "Введи своє прізвище";
        }

        if (!values.username.trim()) {
            newErrors.username = "Введи username";
        } else if (!/^[a-zA-Z0-9_]{3,30}$/.test(values.username)) {
            newErrors.username =
                "Від 3 до 30 символів: латинські літери, цифри та _";
        }

        if (!values.email.trim()) {
            newErrors.email = "Введи email";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
        ) {
            newErrors.email = "Некоректний email";
        }

        if (!values.password) {
            newErrors.password = "Введи пароль";
        } else if (values.password.length < 8) {
            newErrors.password = "Пароль має містити щонайменше 8 символів";
        }

        if (!values.confirm_password) {
            newErrors.confirm_password = "Підтверди пароль";
        } else if (values.password !== values.confirm_password) {
            newErrors.confirm_password = "Паролі не збігаються";
        }

        return newErrors;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        try {

            const payload = {
                first_name: values.first_name.trim(),
                last_name: values.last_name.trim(),
                username: values.username.trim(),
                email: values.email.trim(),
                password: values.password,
            };

            console.log("Registration payload:", {
                ...payload,
                password: "[hidden]",
            });

            setErrors({
                submit: "Форма валідна. Потрібно підключити API реєстрації.",
            });
        } catch (error) {
            setErrors({
                submit: "Не вдалося виконати реєстрацію. Спробуй ще раз.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass = (name) => `
        w-full rounded-xl border bg-[#211D1E] py-3.5 pl-11 pr-4
        text-sm text-[#F5F0EB] outline-none transition
        placeholder:text-[#746A66]
        focus:border-[#E9A17D]/60 focus:ring-2 focus:ring-[#E9A17D]/10
        ${errors[name] ? "border-red-400/50" : "border-white/[0.09]"}
    `;

    const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-[#827772]";

    const renderInput = ({
        name,
        label,
        placeholder,
        icon: Icon,
        type = "text",
        passwordToggle,
        show,
        onToggle,
        autoComplete,
    }) => (
        <div>
            <label
                htmlFor={name}
                className="mb-2 block text-xs font-medium text-[#D6CCC6]"
            >
                {label}
            </label>

            <div className="relative">
                <Icon size={17} className={iconClass} />

                <input
                    id={name}
                    name={name}
                    type={passwordToggle ? (show ? "text" : "password") : type}
                    value={values[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    className={inputClass(name)}
                />

                {passwordToggle && (
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-label={show ? "Приховати пароль" : "Показати пароль"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#827772] transition hover:text-white"
                    >
                        {show ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                )}
            </div>

            {errors[name] && (
                <p className="mt-1.5 text-xs text-red-400">
                    {errors[name]}
                </p>
            )}
        </div>
    );

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {renderInput({
                    name: "first_name",
                    label: "Ім'я",
                    placeholder: "Твоє ім'я",
                    icon: UserRound,
                    autoComplete: "given-name",
                })}

                {renderInput({
                    name: "last_name",
                    label: "Прізвище",
                    placeholder: "Твоє прізвище",
                    icon: UserRound,
                    autoComplete: "family-name",
                })}
            </div>

            <div className="mt-4">
                {renderInput({
                    name: "username",
                    label: "Username",
                    placeholder: "your_username",
                    icon: UserRound,
                    autoComplete: "username",
                })}
            </div>

            <div className="mt-4">
                {renderInput({
                    name: "email",
                    label: "Email",
                    placeholder: "name@example.com",
                    icon: Mail,
                    type: "email",
                    autoComplete: "email",
                })}
            </div>

            <div className="mt-4">
                {renderInput({
                    name: "password",
                    label: "Пароль",
                    placeholder: "Мінімум 8 символів",
                    icon: Lock,
                    passwordToggle: true,
                    show: showPassword,
                    onToggle: () => setShowPassword((prev) => !prev),
                    autoComplete: "new-password",
                })}
            </div>

            <div className="mt-4">
                {renderInput({
                    name: "confirm_password",
                    label: "Підтвердження пароля",
                    placeholder: "Повтори пароль",
                    icon: Lock,
                    passwordToggle: true,
                    show: showConfirmPassword,
                    onToggle: () => setShowConfirmPassword((prev) => !prev),
                    autoComplete: "new-password",
                })}
            </div>

            {errors.submit && (
                <p className="mt-4 rounded-xl border border-[#E9A17D]/20 bg-[#E9A17D]/10 p-3 text-xs leading-5 text-[#E9A17D]">
                    {errors.submit}
                </p>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#E9A17D] py-4 text-sm 
                font-semibold text-[#261C19] transition hover:bg-[#F2B18F] disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? "Обробка..." : "Створити акаунт"}
                {!isSubmitting && <ArrowRight size={17} />}
            </button>

            <p className="mt-5 text-center text-[11px] leading-5 text-[#827772]">
                Створюючи акаунт, ти погоджуєшся з умовами використання
                та політикою конфіденційності.
            </p>
        </form>
    );

}