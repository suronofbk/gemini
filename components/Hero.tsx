import React from 'react';
import { CheckCircle2, MessageCircle, Play } from 'lucide-react';
import Button from './Button';
import { FeaturePoint } from '../types';

const features: FeaturePoint[] = [
  { id: 1, text: "Memudahkan seluruh operasional dan administrasi HR sehari-hari dengan sistem terotomasi." },
  { id: 2, text: "Mengelola payroll, absensi, kehadiran, performance, hingga benefit karyawan secara fleksibel, akurat, dan aman." },
  { id: 3, text: "Menciptakan budaya terstruktur dan mengembangkan potensi karyawan dengan dashboard analisis komprehensif." }
];

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="mb-12 lg:mb-0">
            <h2 className="text-lg font-medium text-gray-700 mb-3">
              Fitur dan layanan Mekari Talenta
            </h2>
            
            <h1 className="text-4xl lg:text-[2.75rem] leading-[1.2] font-bold text-gray-900 mb-8">
              Nikmati pengalaman terbaik mengelola HR dan bisnis
            </h1>
            
            <div className="space-y-5 mb-10">
              {features.map((feature) => (
                <div key={feature.id} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5 mr-4" fill="currentColor" color="white" />
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="whatsapp" className="py-3 px-6 rounded-lg shadow-sm" icon={MessageCircle}>
                WhatsApp Sales
              </Button>
              <Button variant="outline" className="py-3 px-6 rounded-lg text-mekari-blue border-mekari-blue font-semibold hover:bg-blue-50">
                Coba gratis
              </Button>
            </div>
          </div>

          {/* Right Column: Image/Visuals */}
          <div className="relative">
            <div className="relative rounded-2xl bg-gray-100 p-8 sm:p-12 lg:p-16 flex justify-center items-center overflow-hidden">
               {/* Background Pattern effect */}
               <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-200 opacity-50"></div>
               
               {/* Devices Container */}
               <div className="relative z-10 w-full max-w-md lg:max-w-full">
                  {/* Mockup Image using a placeholder that represents dashboard software */}
                  {/* In a real app, this would be the transparent PNG of the laptop/phone */}
                  <img 
                    src="https://picsum.photos/id/48/800/600" 
                    alt="Mekari Talenta Dashboard on Laptop and Mobile" 
                    className="rounded-lg shadow-2xl w-full h-auto object-cover transform rotate-1 hover:rotate-0 transition-transform duration-700"
                  />

                  {/* Play Video Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="group relative flex flex-col items-center justify-center">
                       <div className="bg-mekari-blue rounded-full p-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-8 h-8 text-white fill-white ml-1" />
                       </div>
                       <span className="mt-3 text-white font-medium bg-mekari-blue/90 px-3 py-1 rounded-full text-sm">
                         Putar video
                       </span>
                    </button>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;