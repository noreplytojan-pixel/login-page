import React from 'react';
import ModalOverlay from './ModalOverlay';
import VisualPanel from './VisualPanel';
import FormPanel from './FormPanel';

interface RegistrationModalProps {
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ onClose, onSuccess, onError }) => {
  return (
    <ModalOverlay onClose={onClose}>
      <div className="bg-[#211E26] rounded-3xl shadow-[0_12px_24px_rgba(0,0,0,0.2),0_24px_48px_rgba(0,0,0,0.25)] overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col lg:flex-row">
        <VisualPanel onClose={onClose} />
        <FormPanel onSuccess={onSuccess} onError={onError} onClose={onClose} />
      </div>
    </ModalOverlay>
  );
};

export default RegistrationModal;