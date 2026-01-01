import React from 'react';

const CommitteeMember = ({ title, name, role }) => (
    <div style={{
        padding: '1rem',
        borderBottom: '1px solid var(--glass-border)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.3rem'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
            {title && <span style={{ color: 'var(--color-gold-500)', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>{title}</span>}
            <span style={{ fontWeight: '600', fontSize: '1.1rem', color: '#fff' }}>{name}</span>
        </div>
        {role && <span style={{ fontSize: '0.9rem', color: '#ccc', fontStyle: 'italic' }}>{role}</span>}
    </div>
);

const Committee = () => {
    const admins = [
        { title: "தலைவர்", name: "திரு. J. மணிகண்டன்", role: "Educational Motivation Speaker" },
        { title: "துணைத் தலைவர்கள்", name: "திரு. S. ரமணி, திரு. B. சக்தி", role: "" },
        { title: "செயலாளர்", name: "திரு. A. ராமதாஸ்", role: "Academic Director, Hayagrivar Vidhyashram" },
        { title: "பொருளாளர்", name: "திரு. M. பிரவீண்குமார்", role: "" },
        { title: "துணைப் பொருளாளர்", name: "திரு. B. சேஷாத்ரி", role: "" },
    ];

    const welcomeCommittee = [
        { name: "திருமதி. B. விஜயரேகா", role: "Sr. Clerk, S. Rly" },
        { name: "திரு. M. பாலச்சந்தர்", role: "வழக்கறிஞர்" },
        { name: "திரு. H. பாலுமகேந்திரன்", role: "புதிய மேனகா சில்க்ஸ்" },
        { name: "திரு. P. அரவிந்தசாமி", role: "ஸ்ரீ பாலாஜி சீட் பண்ட்ஸ்" },
        { name: "திரு. G. மோகனவேல்", role: "ஸ்ரீ கிருஷ்ணா ஸ்வீட்ஸ்" },
        { name: "திரு. K. சரவணன்", role: "சரவணா ஸ்வீட்ஸ்" },
        { name: "திரு. V. பாலாஜி", role: "Insurance Advisor" },
        { name: "திரு. D. மகேஷ்", role: "விமலா விஷன்" },
    ];

    return (
        <section id="committee" style={{ padding: '6rem 0' }}>
            <div className="grid-auto">

                {/* Admin Committee */}
                <div className="glass-card animate-fade-in">
                    <h3 style={{ marginBottom: '2rem', color: 'var(--color-gold-400)', borderBottom: '2px solid var(--glass-border)', paddingBottom: '1rem', textAlign: 'center' }}>
                        நிர்வாகக் குழு
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {admins.map((member, index) => (
                            <CommitteeMember key={index} {...member} />
                        ))}
                    </div>
                </div>

                {/* Welcome Committee */}
                <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h3 style={{ marginBottom: '2rem', color: 'var(--color-gold-400)', borderBottom: '2px solid var(--glass-border)', paddingBottom: '1rem', textAlign: 'center' }}>
                        வரவேற்புக் குழு
                    </h3>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {welcomeCommittee.map((member, index) => (
                            <div key={index} style={{ padding: '0.8rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{member.name}</span>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{member.role}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Committee;
