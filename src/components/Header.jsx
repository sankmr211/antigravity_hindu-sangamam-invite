import React from 'react';

const Header = () => {
    return (
        <header style={{
            padding: '1.5rem 0',
            borderBottom: '1px solid var(--glass-border)',
            background: 'rgba(0,0,0,0.2)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <h2 style={{
                    color: 'var(--color-gold-500)',
                    margin: 0,
                    fontSize: '1.2rem',
                    letterSpacing: '3px'
                }}>
                    இந்து குடும்ப சங்கமம்
                </h2>
            </div>
        </header>
    );
};

export default Header;
