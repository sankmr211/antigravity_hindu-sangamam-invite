import React from 'react';
import { motion } from 'framer-motion';

const NameList = ({ title, names }) => (
    <div className="bg-offwhite rounded-xl p-6 border border-gray-100">
        <h4 className="font-bold text-saffron-600 mb-4 text-sm uppercase tracking-wide">{title}</h4>
        <ul className="space-y-2">
            {names.map((name, idx) => (
                <li key={idx} className="text-gray-700 font-medium text-sm sm:text-base">{name}</li>
            ))}
        </ul>
    </div>
);

const Organizers = () => {
    return (
        <section className="mb-12">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-gray-100">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold font-serif text-gray-900 mb-3">நிர்வாகக் குழு</h2>
                    <p className="text-gray-500">விழா ஏற்பாட்டாளர்கள்</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Leaders */}
                    <div className="space-y-6">
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">தலைவர்</span>
                            <p className="text-lg font-bold text-gray-900">திரு. J. மணிகண்டன்</p>
                            <p className="text-sm text-gray-500">Educational Motivation Speaker</p>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">செயலாளர்</span>
                            <p className="text-lg font-bold text-gray-900">திரு. A. ராமதாஸ்</p>
                            <p className="text-sm text-gray-500">Academic Director, Hayagrivar Vidhyashram</p>
                        </div>
                    </div>

                    {/* Co-Leaders */}
                    <div className="space-y-6">
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">துணைத் தலைவர்கள்</span>
                            <p className="text-lg font-medium text-gray-800">திரு. S. ரமணி</p>
                            <p className="text-lg font-medium text-gray-800">திரு. B. சக்தி</p>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">பொருளாளர்</span>
                            <p className="text-lg font-bold text-gray-900">திரு. M. பிரவீண்குமார்</p>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase">துணைப் பொருளாளர்</span>
                            <p className="text-lg font-medium text-gray-800">திரு. B. சேஷாத்ரி</p>
                        </div>
                    </div>

                    {/* Welcome Committee */}
                    <div>
                        <span className="text-xs font-bold text-gray-400 uppercase mb-4 block">வரவேற்புக் குழு உறுப்பினர்கள்</span>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li>திருமதி. B. விஜயரேகா (Sr. Clerk, S. Rly)</li>
                            <li>திரு. M. பாலச்சந்தர் (வழக்கறிஞர்)</li>
                            <li>திரு. H. பாலுமகேந்திரன் (புதிய மேனகா சில்க்ஸ்)</li>
                            <li>திரு. P. அரவிந்தசாமி (ஸ்ரீ பாலாஜி சீட் பண்ட்ஸ்)</li>
                            <li>திரு. G. மோகனவேல் (ஸ்ரீ கிருஷ்ணா ஸ்வீட்ஸ்)</li>
                            <li>திரு. K. சரவணன் (சரவணா ஸ்வீட்ஸ்)</li>
                            <li>திரு. V. பாலாஜி (Insurance Advisor)</li>
                            <li>திரு. D. மகேஷ் (விமலா விஷன்)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Organizers;
