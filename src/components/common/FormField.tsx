import React from 'react';

interface FormFieldProps {
  label: string;
  type?: 'text' | 'password' | 'email' | 'url' | 'number' | 'textarea' | 'select' | 'file';
  value?: string | number;
  onChange?: (value: string) => void;
  placeholder?: string;
  options?: { value: string; label: string }[];
  multiple?: boolean;
  accept?: string;
  required?: boolean;
  className?: string;
}

export default function FormField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  options,
  multiple,
  accept,
  required,
  className = ''
}: FormFieldProps) {
  const baseClasses = "w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200";

  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            value={value as string}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            required={required}
            rows={4}
            className={`${baseClasses} ${className}`}
          />
        );
      case 'select':
        return (
          <select
            value={value as string}
            onChange={(e) => onChange?.(e.target.value)}
            required={required}
            className={`${baseClasses} ${className}`}
          >
            <option value="">Select an option</option>
            {options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case 'file':
        return (
          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onChange?.(file.name);
            }}
            accept={accept}
            multiple={multiple}
            required={required}
            className={`${baseClasses} ${className} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100`}
          />
        );
      default:
        return (
          <input
            type={type}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            required={required}
            className={`${baseClasses} ${className}`}
          />
        );
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-300">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {renderInput()}
    </div>
  );
}