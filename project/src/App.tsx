import React, { useState } from 'react';
import RegistrationModal from './components/RegistrationModal';
import Toast from './components/Toast';

function App() {
  const [showModal, setShowModal] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleShowToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      {!showModal && (
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-8">Welcome to AMU</h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Open Registration Modal
          </button>
        </div>
      )}
      
      {showModal && (
        <RegistrationModal 
          onClose={handleCloseModal}
          onSuccess={(message) => handleShowToast(message, 'success')}
          onError={(message) => handleShowToast(message, 'error')}
        />
      )}
      
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;