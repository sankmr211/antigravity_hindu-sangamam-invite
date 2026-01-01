import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Guests from './components/Guests';
import Organizers from './components/Organizers';
import FAQ from './components/FAQ';
import RegisterButton from './components/RegisterButton';

function App() {
  return (
    <Layout>
      <Hero />
      <EventDetails />
      <Guests />
      <Organizers />
      <FAQ />
      <RegisterButton />

      {/* Footer Content Inline for simplicity or import if preferable */}
      <footer className="text-center text-gray-400 py-8 text-sm">
        <p>© 2026 இந்து குடும்ப சங்கமம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</p>
      </footer>
    </Layout>
  );
}

export default App;
