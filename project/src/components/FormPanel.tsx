import React, { useState } from 'react';
import FormInput from './FormInput';
import SocialButton from './SocialButton';
import CustomCheckbox from './CustomCheckbox';
import TermsModal from './TermsModal';

interface FormPanelProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  onClose: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
}

const FormPanel: React.FC<FormPanelProps> = ({ onSuccess, onError, onClose }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !agreeToTerms) {
      if (!agreeToTerms) {
        onError('Please agree to the Terms & Conditions');
      }
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onSuccess('Account created successfully! Welcome to AMU.');
      onClose();
    }, 1200);
  };

  const handleSocialSignup = (provider: string) => {
    setSocialLoading(provider);
    
    // Simulate social signup
    setTimeout(() => {
      setSocialLoading(null);
      onSuccess(`Successfully signed up with ${provider}!`);
      onClose();
    }, 1200);
  };

  const isFormValid = Object.values(formData).every(value => value.trim() !== '') && 
                     Object.keys(errors).length === 0 && 
                     agreeToTerms;

  return (
    <>
      <div className="w-full lg:w-1/2 bg-[#2A2731] p-6 sm:p-12 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Create an account</h1>
            <p className="text-[#B0A8C0]">
              Already have an account?{' '}
              <button 
                className="text-[#9F76E2] hover:text-[#8D67CB] font-medium transition-colors"
                onClick={() => onSuccess('Login functionality would be here!')}
              >
                Log in
              </button>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                label="First name"
                type="text"
                value={formData.firstName}
                onChange={(value) => handleInputChange('firstName', value)}
                error={errors.firstName}
                placeholder="First name"
              />
              <FormInput
                label="Last name"
                type="text"
                value={formData.lastName}
                onChange={(value) => handleInputChange('lastName', value)}
                error={errors.lastName}
                placeholder="Last name"
              />
            </div>
            
            <FormInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange('email', value)}
              error={errors.email}
              placeholder="Email"
            />
            
            <FormInput
              label="Password"
              type="password"
              value={formData.password}
              onChange={(value) => handleInputChange('password', value)}
              error={errors.password}
              placeholder="Enter your password"
              showPasswordToggle
            />

            {/* Terms Checkbox */}
            <CustomCheckbox
              checked={agreeToTerms}
              onChange={setAgreeToTerms}
              label={
                <span className="text-[#B0A8C0] text-sm">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="text-[#9F76E2] hover:text-[#8D67CB] font-medium transition-colors"
                  >
                    Terms & Conditions
                  </button>
                </span>
              }
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid || isLoading}
              className={`w-full h-14 rounded-xl font-semibold transition-all duration-200 ${
                isFormValid && !isLoading
                  ? 'bg-[#9F76E2] hover:bg-[#8D67CB] hover:scale-[1.01] text-white'
                  : 'bg-[#9F76E2]/50 text-white/70 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </div>
              ) : (
                'Create account'
              )}
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#3C3943]" />
              </div>
              <div className="relative bg-[#2A2731] px-4 text-sm text-[#B0A8C0]">
                Or register with
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SocialButton
                provider="Google"
                onClick={() => handleSocialSignup('Google')}
                isLoading={socialLoading === 'Google'}
              />
              <SocialButton
                provider="Apple"
                onClick={() => handleSocialSignup('Apple')}
                isLoading={socialLoading === 'Apple'}
              />
            </div>
          </form>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <TermsModal onClose={() => setShowTerms(false)} />
      )}
    </>
  );
};

export default FormPanel;