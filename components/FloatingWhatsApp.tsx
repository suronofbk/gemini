import React from 'react';
import { Phone } from 'lucide-react'; // Using Phone as closest generic match, heavily styled

const FloatingWhatsApp: React.FC = () => {
  return (
    <a 
      href="#" 
      className="fixed bottom-6 right-6 z-50 transition-transform hover:scale-110 focus:outline-none"
      aria-label="Chat on WhatsApp"
    >
      <div className="bg-[#25D366] text-white p-3 rounded-full shadow-lg flex items-center justify-center w-14 h-14">
        {/* Simulating WhatsApp Icon with SVG for accuracy to the green brand logo */}
        <svg 
            viewBox="0 0 24 24" 
            width="32" 
            height="32" 
            stroke="currentColor" 
            strokeWidth="2" 
            fill="white" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="text-white fill-current"
        >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </div>
    </a>
  );
};

export default FloatingWhatsApp;