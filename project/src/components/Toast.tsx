import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-[60] transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      <div className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg backdrop-blur-sm max-w-md ${
        type === 'success' 
          ? 'bg-green-900/90 border border-green-500/50 text-green-100' 
          : 'bg-red-900/90 border border-red-500/50 text-red-100'
      }`}>
        {type === 'success' ? (
          <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
        ) : (
          <XCircle size={20} className="text-red-400 flex-shrink-0" />
        )}
        
        <p className="font-medium flex-1">{message}</p>
        
        <button
          onClick={handleClose}
          className="text-current/60 hover:text-current transition-colors p-1 flex-shrink-0"
          aria-label="Close notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;