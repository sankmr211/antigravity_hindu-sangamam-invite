import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Info } from 'lucide-react';

const EventDetails = () => {
    const agendaItems = [
        "வினை தீர்க்கும் வேலவனின் வேலுக்கு விபூதி அபிஷேகம்",
        "சிலம்பம் மற்றும் கூட்டு பாடல் நிகழ்ச்சி",
        "10 குடும்பங்களுக்கு குலுக்கல் முறையில் 'வேல்' பரிசு",
        "சிறப்பு விருந்தினர்கள் உரை",
        "குடும்ப சங்கமம் மற்றும் நல்லிணக்க நிகழ்வு"
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Location Card */}
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gold-400/20 flex flex-col justify-between h-full"
            >
                <div>
                    <div className="bg-saffron-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                        <MapPin className="text-saffron-600 w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold font-serif mb-2 text-gray-800">இடம்</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        ஸ்ரீ கிருஷ்ணா மெட்ரிக் மேல்நிலைப்பள்ளி,<br />
                        அரக்கோணம்.
                    </p>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Sri+Krishna+Matriculation+Hr+Sec+School+Arakkonam"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-saffron-600 font-medium hover:text-saffron-500 flex items-center gap-2"
                    >
                        கூகுள் வரைபடத்தில் பார்க்க
                    </a>
                </div>
            </motion.div>

            {/* Agenda Card */}
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-saffron-500 rounded-3xl p-8 shadow-lg text-white flex flex-col justify-between h-full relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-8 -mt-8" />

                <div>
                    <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm">
                        <Clock className="text-white w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold font-serif mb-6 text-white">நிகழ்ச்சி நிரல்</h3>
                    <ul className="space-y-4">
                        {agendaItems.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-white/90">
                                <span className="mt-1.5 w-1.5 h-1.5 bg-gold-400 rounded-full flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-white/20 flex items-center gap-2 text-white/80 text-sm">
                    <Info className="w-4 h-4" />
                    <span>அனைவரும் விபூதி பாக்கெட் கொண்டு வரவும்</span>
                </div>
            </motion.div>
        </div>
    );
};

export default EventDetails;
