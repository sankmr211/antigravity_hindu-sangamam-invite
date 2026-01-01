import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '3rem 0', textAlign: 'center', backgroundColor: 'var(--color-dark-900)', marginTop: '2rem' }}>
            <div className="container">
                <h3 style={{ color: 'var(--color-gold-500)', marginBottom: '1rem' }}>அன்பு வேண்டுகோள்</h3>
                <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '1.1rem' }}>
                    இந்துக்கள் அனைவரும் ஒரு குடும்பமாக, நல்லிணக்கத்தை ஏற்படுத்த இந்த சங்கமத்தில் தங்களது குடும்பத்தினருடன் பங்கேற்க அன்புடன் அழைக்கப்படுகிறார்கள்.
                </p>
                <p style={{ fontSize: '0.8rem', color: '#666' }}>
                    &copy; 2026 Hindu Family Sangamam. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
