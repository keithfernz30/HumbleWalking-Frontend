import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import { cn } from "../lib/utils";

interface FAQItemProps {
    question: string;
    answer: string;
    index: number;
}

function FAQItem({ question, answer, index }: FAQItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.3,
                delay: index * 0.15,
                ease: "easeOut",
            }}
            className={cn(
                "group rounded-lg border-[0.5px] border-gray-200 ",
                "transition-all duration-200 ease-in-out",
                isOpen
                    ? "bg-white shadow-sm"
                    : "hover:bg-gray-50",
                "group rounded-lg border-[0.5px] border-gray-200 dark:border-gray-700",
                "transition-all duration-200 ease-in-out",
                isOpen
                    ? "bg-white dark:bg-gray-800 shadow-sm"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800"
            )}
        >
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4"
            >
                <h3
                    className={cn(
                        "text-base font-medium transition-colors duration-200 text-left",

                        "text-gray-700 ",
                        isOpen && "text-gray-900 ",

                        "text-gray-700 dark:text-gray-300",
                        isOpen && "text-gray-900 dark:text-white"

                    )}
                >
                    {question}
                </h3>
                <motion.div
                    animate={{
                        rotate: isOpen ? 180 : 0,
                        scale: isOpen ? 1.1 : 1,
                    }}
                    transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                    }}
                    className={cn(
                        "p-0.5 rounded-full shrink-0",
                        "transition-colors duration-200",
                        isOpen
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-400 dark:text-gray-500"
                    )}
                >
                    <ChevronDown className="h-4 w-4" />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                                height: {
                                    duration: 0.4,
                                    ease: [0.04, 0.62, 0.23, 0.98],
                                },
                                opacity: {
                                    duration: 0.25,
                                    delay: 0.1,
                                },
                            },
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                                height: {
                                    duration: 0.3,
                                    ease: "easeInOut",
                                },
                                opacity: {
                                    duration: 0.25,
                                },
                            },
                        }}
                    >
                        <div className="px-6 pb-4 pt-2">
                            <motion.p
                                initial={{ y: -8, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -8, opacity: 0 }}
                                transition={{
                                    duration: 0.3,
                                    ease: "easeOut",
                                }}

                                className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
                            >
                                {answer}
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function FAQ() {
    const faqs: Omit<FAQItemProps, "index">[] =[
        {
            question: "What services does HumbleWalking offer for study abroad aspirants?",
            answer: "HumbleWalking offers a complete range of services for students planning to study abroad, including university selection, application guidance, SOP & essay writing, scholarship assistance, visa processing, and pre-departure support.",
        },
        {
            question: "Can HumbleWalking help me choose the right country or university?",
            answer: "Absolutely. Our experienced counselors work closely with you to understand your academic goals, career aspirations, and budget to help you select the best-fit country, university, and program tailored to your profile.",
        },
        {
            question: "Does HumbleWalking assist with scholarships and financial aid?",
            answer: "Yes! HumbleWalking provides dedicated guidance on applying for scholarships, grants, and financial aid opportunities. We help you craft strong applications to improve your chances of receiving funding for your studies.",
        },
        {
            question: "Is IELTS, TOEFL, or language test preparation available through HumbleWalking?",
            answer: "Yes, we offer language test preparation resources, including IELTS, TOEFL, and PTE coaching in collaboration with expert trainers. Our goal is to ensure you achieve the required scores for university admissions.",
        },
        {
            question: "How does HumbleWalking support students with visa applications?",
            answer: "Our visa experts guide you through every step of the visa process, from filling out applications to preparing for interviews. We ensure you meet all requirements and submit accurate documentation to maximize approval chances.",
        },
        {
            question: "Can I get assistance with writing my Statement of Purpose (SOP) or application essays?",
            answer: "Yes, HumbleWalking provides personalized guidance for crafting compelling Statements of Purpose (SOPs), Letters of Recommendation (LORs), and university application essays, ensuring your application stands out.",
        },
        {
            question: "What countries does HumbleWalking cover for study abroad programs?",
            answer: "We help students apply to top universities in countries like the USA, UK, Canada, Australia, Germany, New Zealand, Ireland, and more. We are continually expanding our network of global universities.",
        },
        {
            question: "Is HumbleWalking's counseling available online?",
            answer: "Yes! We offer both in-person and fully online counseling sessions. You can connect with our experts through video calls, phone, or chat from anywhere, making it convenient for students across different locations.",
        },
        {
            question: "Does HumbleWalking provide support after I get my admission?",
            answer: "Absolutely. Our support continues even after you receive your admission letter. We assist with visa guidance, travel arrangements, accommodation, foreign exchange, and pre-departure briefings to ensure a smooth transition.",
        },
    ];

    return (

        <div className="container px-4 mx-auto mb-16 max-w-4xl bg-white dark:bg-gray-900 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto text-center mb-16"
            >

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                    Frequently Asked Questions
                </h2>
                <p className="text-lg text-gray-600 "></p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Frequently Asked Questions
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Everything you need to know about learning with HumbleWalking
                </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-3">
                {faqs.map((faq, index) => (
                    <FAQItem key={index} {...faq} index={index} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="max-w-md mx-auto mt-16 p-8 rounded-xl text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-gray-100 dark:bg-gray-700 mb-6">
                    <Mail className="h-6 w-6 text-gray-600 dark:text-gray-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Still have questions?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    Our support team is here to help you succeed in your learning journey
                </p>
                <button
                    type="button"
                    className={cn(
                        "px-6 py-3 text-sm rounded-lg w-full",
                        "bg-black dark:bg-white text-white dark:text-black",
                        "hover:bg-gray-800 dark:hover:bg-gray-100",
                        "transition-colors duration-200",
                        "font-medium"
                    )}
                >
                    Contact Support
                </button>
            </motion.div>
        </div>
    );
};

export default FAQ; 