import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import ModalOverlay from './ModalOverlay';

interface TermsModalProps {
  onClose: () => void;
}

const termsData = {
  title: "Terms & Conditions",
  content: [
    "By creating an account, you agree to our terms of service and privacy policy. We use your data to improve our services, personalize your experience, and send you occasional updates. You can unsubscribe at any time.",
    "This is a sample document and does not represent a legally binding agreement. All interactions are simulated for demonstration purposes only.",
    "Please note that all content, data, and interactions within this application are for demonstration purposes and are not connected to any real-world service or backend. The application is a front-end only prototype.",
    "We are committed to protecting your privacy and handling your data in an open and transparent manner. The data you provide will be used solely for the purpose of demonstrating this application's functionality.",
    "By using this service, you acknowledge that this is a prototype application created for demonstration purposes. No real user data is collected, stored, or processed through this interface."
  ]
};

const TermsModal: React.FC<TermsModalProps> = ({ onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <ModalOverlay onClose={onClose}>
      <div className="bg-[#2A2731] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#3C3943]">
          <h2 className="text-2xl font-bold text-white">{termsData.title}</h2>
          <button
            onClick={onClose}
            className="text-[#6E6D7A] hover:text-white transition-colors p-1"
            aria-label="Close terms modal"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-4 text-[#B0A8C0] leading-relaxed">
            {termsData.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-[#3C3943] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#9F76E2] hover:bg-[#8D67CB] text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
};

export default TermsModal;