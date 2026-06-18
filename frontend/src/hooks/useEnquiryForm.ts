import { useState, useCallback } from 'react';
import type { EnquiryFormData, FormErrors, SubmitStatus } from '../types';
import { submitEnquiry } from '../api/enquiry';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialFormData: EnquiryFormData = {
  name: '',
  email: '',
  phone: '',
};

function validateField(field: keyof EnquiryFormData, value: string): string | undefined {
  switch (field) {
    case 'name':
      if (!value.trim()) return 'Name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return undefined;
    case 'email':
      if (!value.trim()) return 'Email is required.';
      if (!EMAIL_REGEX.test(value.trim())) return 'Enter a valid email address.';
      return undefined;
    case 'phone': {
      if (!value.trim()) return 'Phone number is required.';
      const digitCount = value.replace(/\D/g, '').length;
      if (digitCount < 7 || digitCount > 15) return 'Enter a valid phone number.';
      return undefined;
    }
    default:
      return undefined;
  }
}

export function useEnquiryForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const handleChange = useCallback(
    (field: keyof EnquiryFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear that field's error as soon as the user starts correcting it
      setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
      if (status === 'success' || status === 'error') {
        setStatus('idle');
        setServerMessage('');
      }
    },
    [status]
  );

  const handleBlur = useCallback((field: keyof EnquiryFormData) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  }, [formData]);

  const validateAll = useCallback((): boolean => {
    const nextErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
    };
    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email && !nextErrors.phone;
  }, [formData]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      if (!validateAll()) {
        return;
      }

      setStatus('submitting');
      setServerMessage('');

      const result = await submitEnquiry(formData);

      if (result.success) {
        setStatus('success');
        setServerMessage(result.message);
        setFormData(initialFormData);
        setErrors({});
      } else {
        setStatus('error');
        setServerMessage(result.message);
        if (result.errors) {
          setErrors(result.errors);
        }
      }
    },
    [formData, validateAll]
  );

  return {
    formData,
    errors,
    status,
    serverMessage,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
