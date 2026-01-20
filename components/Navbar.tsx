import React, { useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { NavItem } from '../types';
import Button from './Button';

const navItems: NavItem[] = [
  { label: 'Fitur', hasDropdown: true },
  { label: 'Solusi', hasDropdown: true },
  { label: 'Harga', hasDropdown: false },
  { label: 'Resources', hasDropdown: true },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            {/* Recreating the Mekari Logo using SVG */}
            <svg className="h-8" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
               {/* Simplified representation of the Mekari red triangle logo */}
               <path d="M19.5 5L7 25H32L19.5 5Z" fill="#ED1C24" transform="rotate(-90 19.5 15)"/>
               <path d="M12 20C12 20 16 12 25 12C34 12 34 20 34 20" stroke="#ED1C24" strokeWidth="4" strokeLinecap="round"/>
               {/* Text part */}
               <text x="45" y="15" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#6B7280">mekari</text>
               <text x="45" y="32" fontFamily="sans-serif" fontSize="20" fontWeight="bold" fill="#000000">talenta</text>
            </svg>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.label} className="relative group cursor-pointer flex items-center text-gray-700 hover:text-mekari-blue font-normal">
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="w-4 h-4 ml-1" />}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-gray-600 cursor-pointer hover:text-gray-900">
              <Globe className="w-4 h-4 mr-1" />
              <span>ID</span>
              <ChevronDown className="w-3 h-3 ml-1" />
            </div>
            
            <a href="#" className="text-mekari-blue hover:text-mekari-blueHover font-medium px-2">
              Sign In
            </a>
            
            <Button variant="primary" className="rounded-md">
              Hubungi sales
            </Button>
            
            <Button variant="outline" className="rounded-md">
              Coba gratis
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 top-20">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <div key={item.label} className="py-2 border-b border-gray-50 text-gray-700 font-medium">
                {item.label}
              </div>
            ))}
            <div className="pt-4 flex flex-col space-y-3">
              <Button variant="primary" className="w-full justify-center">Hubungi sales</Button>
              <Button variant="outline" className="w-full justify-center">Coba gratis</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;