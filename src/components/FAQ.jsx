import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-4 flex items-center justify-between text-left focus:outline-none"
            >
                <span className={`font-medium text-lg ${isOpen ? 'text-saffron-600' : 'text-gray-800'}`}>
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-4 text-gray-600 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        {
            question: "நிகழ்ச்சி எப்போது தொடங்குகிறது?",
            answer: "நிகழ்ச்சி மாலை 5.00 மணிக்கு தொடங்கும். அனைவரும் விபூதி அபிஷேகத்திற்காக சிறிது முன்னதாகவே வருமாறு கேட்டுக்கொள்ளப்படுகிறார்கள்."
        },
        {
            question: "நான் என்ன கொண்டு வர வேண்டும்?",
            answer: "வேல் அபிஷேகத்திற்காக வரும்போது ஒரு விபூதி பாக்கெட் கொண்டு வருமாறு அன்புடன் கேட்டுக்கொள்கிறோம்."
        },
        {
            question: "பரிசுப் போட்டியில் யார் கலந்து கொள்ளலாம்?",
            answer: "குடும்ப சங்கமத்தில் பங்குபெறும் அனைத்து குடும்பங்களும் குலுக்கலில் கலந்து கொள்ளலாம். 10 அதிர்ஷ்டசாலி குடும்பங்களுக்கு 'வேல்' பரிசாக வழங்கப்படும்."
        },
        {
            question: "வாகன நிறுத்துமிடம் வசதி உள்ளதா?",
            answer: "ஆம், ஸ்ரீ கிருஷ்ணா மெட்ரிக் மேல்நிலைப்பள்ளி வளாகத்தில் போதுமான வாகன நிறுத்துமிடம் உள்ளது."
        }
    ];

    return (
        <section className="max-w-3xl mx-auto mb-20">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold font-serif text-gray-900 mb-3">கேள்வி பதில்</h2>
                <p className="text-gray-500">நிகழ்ச்சி பற்றிய பொதுவான சந்தேகங்கள்</p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm">
                {faqs.map((faq, idx) => (
                    <FAQItem key={idx} {...faq} />
                ))}
            </div>
        </section>
    );
};

export default FAQ;
