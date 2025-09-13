import React from 'react';
import { Check } from 'lucide-react';

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ checked, onChange, label }) => {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <div className="relative mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
          checked 
            ? 'bg-[#9F76E2] border-[#9F76E2]' 
            : 'border-[#6E6D7A] group-hover:border-[#9F76E2]/50'
        }`}>
          {checked && <Check size={14} className="text-white" />}
        </div>
      </div>
      <div className="flex-1">{label}</div>
    </label>
  );
};

export default CustomCheckbox;