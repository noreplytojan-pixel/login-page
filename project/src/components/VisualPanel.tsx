import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface VisualPanelProps {
  onClose: () => void;
}

const VisualPanel: React.FC<VisualPanelProps> = ({ onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Capturing Moments, Creating Memories",
      image: "./assets/images/pexels-photo-2387793.jpg"
    },
    {
      title: "Discover Amazing Experiences",
      image: "https://images.pexels.com/photos/2387819/pexels-photo-2387819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    },
    {
      title: "Connect With Like-Minded People",
      image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    }
  ];

  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(${slides[currentSlide].image})`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">AMU</div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
            aria-label="Close modal and return to website"
          >
            Back to website
            <ArrowRight size={14} />
          </button>
        </div>
        
        {/* Main Content */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold leading-tight max-w-md">
            {slides[currentSlide].title}
          </h2>
          
          {/* Pagination Dots */}
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualPanel;