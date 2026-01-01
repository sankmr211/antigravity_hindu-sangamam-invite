import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const RegisterButton = () => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-2 font-bold text-lg border-2 border-gold-400/50 backdrop-blur-sm"
            onClick={() => window.open('https://docs.google.com/forms/u/0/', '_blank')}
        >
            <Sparkles className="w-5 h-5" />
            <span>பதிவு செய்க</span>
        </motion.button>
    );
};

export default RegisterButton;
