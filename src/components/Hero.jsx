import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const CountdownUnit = ({ value, label }) => (
    <div className="flex flex-col items-center bg-white/80 backdrop-blur-md rounded-lg p-3 sm:p-4 min-w-[70px] sm:min-w-[90px] border border-gold-400/30">
        <span className="text-2xl sm:text-4xl font-bold text-saffron-600 font-serif">{value}</span>
        <span className="text-xs sm:text-sm text-gray-600 font-medium">{label}</span>
    </div>
);

const Hero = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date("2026-01-04") - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                நாட்கள்: Math.floor(difference / (1000 * 60 * 60 * 24)),
                மணி: Math.floor((difference / (1000 * 60 * 60)) % 24),
                நிமிடம்: Math.floor((difference / 1000 / 60) % 60),
                நொடி: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    return (
        <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden rounded-3xl mb-8 flex items-center justify-center">
            {/* Video Background Placeholder */}
            <div className="absolute inset-0 bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
                {/* Placeholder for video - in real app would use <video> tag */}
                <div className="w-full h-full opacity-40 bg-[url('https://images.unsplash.com/photo-1604213796544-71239aa827b5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
            </div>

            <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-gold-500/20 border border-gold-400/50 text-gold-400 mb-6 text-sm sm:text-base font-medium">
                        இந்து குடும்ப சங்கமம் - 2026
                    </span>
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-white to-gold-400 drop-shadow-sm">
                        அனைவரும் ஒரு குடும்பமாக
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                        நல்லிணக்கத்தை ஏற்படுத்த இந்த சங்கமத்தில் தங்களது குடும்பத்தினருடன் பங்கேற்க அன்புடன் அழைக்கிறோம்
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10 text-gray-300">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-gold-400" />
                            <span>ஜனவரி 04, 2026</span>
                        </div>
                        <div className="hidden sm:block text-gold-500">•</div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-gold-400" />
                            <span>ஸ்ரீ கிருஷ்ணா பள்ளி, அரக்கோணம்</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="flex flex-wrap justify-center gap-3 sm:gap-4"
                >
                    {Object.keys(timeLeft).map((interval) => (
                        <CountdownUnit key={interval} value={timeLeft[interval] || 0} label={interval} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
