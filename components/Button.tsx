import React from 'react';
import { ButtonProps } from '../types';

const Button: React.FC<ButtonProps> = ({ children, variant, className = '', icon: Icon, onClick }) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded px-6 py-2.5 transition-colors duration-200 focus:outline-none";
  
  const variants = {
    primary: "bg-mekari-blue text-white hover:bg-mekari-blueHover border border-transparent",
    outline: "bg-white text-mekari-blue border border-mekari-blue hover:bg-blue-50",
    ghost: "text-gray-600 hover:text-mekari-blue bg-transparent",
    whatsapp: "bg-mekari-blue text-white hover:bg-mekari-blueHover font-semibold rounded-lg" // Specifically matching the image's "WhatsApp Sales" button which is blue there
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} onClick={onClick}>
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
};

export default Button;