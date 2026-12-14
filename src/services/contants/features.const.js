import { BookOpen, Brain, Lightbulb, ChartNoAxesColumnIncreasing } from "lucide-react";


export const features = [
    {
        number: "01",
        icon: BookOpen,
        title: "Твій власний словник",
        text: "Зберігай слова, які зустрічаєш у книжках, фільмах, розмовах чи просто десь між справами.",
        tone: "peach",
    },
    {
        number: "02",
        icon: Brain,
        title: "Повторення вчасно",
        text: "Повертайся до слів саме тоді, коли це допомагає закріпити їх у памʼяті.",
        tone: "sage",
    },
    {
        number: "03",
        icon: Lightbulb,
        title: "Пояснення з контекстом",
        text: "Розбирай значення, приклади та нюанси слова, а не просто завчай переклад.",
        tone: "lavender",
    },
    {
        number: "04",
        icon: ChartNoAxesColumnIncreasing,
        title: "Помічай свій прогрес",
        text: "Дивись, як росте твій словниковий запас, і відзначай маленькі перемоги.",
        tone: "sand",
    },
];

export const toneStyles = {
  peach: "bg-[#E9A17D]/10 text-[#E9A17D]",
  sage: "bg-[#A8B69A]/10 text-[#B5C7A5]",
  lavender: "bg-[#B5A2C9]/10 text-[#C7B3DA]",
  sand: "bg-[#D8C49B]/10 text-[#D8C49B]",
};