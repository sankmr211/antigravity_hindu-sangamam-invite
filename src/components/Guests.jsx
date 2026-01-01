import React from 'react';
import { motion } from 'framer-motion';

const GuestCard = ({ role, name, desc, colorClass }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className={`p-6 rounded-2xl border ${colorClass} bg-white h-full transition-all duration-300 hover:shadow-md`}
    >
        <div className="mb-4">
            <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">{role}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif">{name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
);

const Guests = () => {
    const guests = [
        {
            role: "ஆசியுரை",
            name: "பூஜ்ய ஸ்ரீ நாகநாதபுரி சுவாமிஜி",
            desc: "மகா சக்தி சித்தர் பீடம், மாத்தங்கல்",
            colorClass: "border-saffron-500/30"
        },
        {
            role: "சிறப்புரை",
            name: "திரு. A. பிரவேஷ்குமார்",
            desc: "மாநில அமைப்பாளர், ஆர்.எஸ்.எஸ், வட தமிழகம்",
            colorClass: "border-saffron-500/30"
        },
        {
            role: "சிறப்பு விருந்தினர்",
            name: "திரு. கணேஷ் வெங்கட்ராமன்",
            desc: "திரைப்பட நடிகர்",
            colorClass: "border-gold-400/50"
        },
        {
            role: "தலைமை",
            name: "திரு. T.R. சுப்பிரமணி",
            desc: "Chairman, Rural Welfare Trust, Arakkonam",
            colorClass: "border-gray-200"
        }
    ];

    return (
        <section className="mb-12">
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold font-serif text-gray-900">சிறப்பு விருந்தினர்கள்</h2>
                <div className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {guests.map((guest, idx) => (
                    <GuestCard key={idx} {...guest} />
                ))}
            </div>
        </section>
    );
};

export default Guests;
