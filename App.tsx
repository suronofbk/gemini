import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
      </main>
      <FloatingWhatsApp />
    </div>
  );
};

export default App;