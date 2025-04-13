// /src/components/FormInput.tsx
import React from "react";

interface FormInputProps {
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement> ) => void;
  placeholder?: string;
}

export const FormInput: React.FC<FormInputProps> = ({ label, type, value, onChange, placeholder }) => {
  return (
    <div className="form-input">
      <label>{label}</label>
      {type === 'file' ? (
        <input type="file" onChange={onChange} />
      ) : type === 'textarea' ? (
        <input value={value} onChange={onChange} placeholder={placeholder} />
      ) : (
        <input type={type} value={value} onChange={onChange} placeholder={placeholder} />
      )}
    </div>
  );
};
