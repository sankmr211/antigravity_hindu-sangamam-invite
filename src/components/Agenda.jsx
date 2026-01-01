import React from 'react';

const AgendaItem = ({ text, subtext, highlight }) => (
    <div className="glass-card animate-fade-in" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'flex-start', gap: '1.5rem', borderLeft: '4px solid var(--color-gold-500)' }}>
        <div style={{ fontSize: '2rem', color: 'var(--color-gold-500)', lineHeight: '1' }}>✦</div>
        <div>
            <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem', lineHeight: '1.5' }}>
                {text} {highlight && <span className="text-highlight">{highlight}</span>}
            </p>
            {subtext && <p style={{ fontSize: '0.95rem', color: 'var(--color-saffron-100)', fontStyle: 'italic' }}>{subtext}</p>}
        </div>
    </div>
);

const Agenda = () => {
    return (
        <section id="agenda" style={{ padding: '6rem 0' }}>
            <h2 className="section-title">நிகழ்ச்சி நிரல் / குறிப்புகள்</h2>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <AgendaItem
                    text="வினை தீர்க்கும் வேலவனின் வேலுக்கு நாம் நம் கையால்"
                    highlight="விபூதி அபிஷேகம் செய்தல்."
                    subtext="(அனைவரும் வரும்போது ஒரு விபூதி பாக்கெட் கொண்டு வரவும்)."
                />
                <AgendaItem
                    text="சிலம்பம் மற்றும் கூட்டு பாடல் நிகழ்ச்சி நடைபெறும்."
                />
                <AgendaItem
                    text="குடும்ப சங்கமத்தில் பங்கு பெறுபவர்களுக்கு குலுக்கல் முறையில்"
                    highlight='10 நபர்களுக்கு பரிசாக "வேல்" வழங்கப்படும்.'
                />
            </div>
        </section>
    );
};

export default Agenda;
