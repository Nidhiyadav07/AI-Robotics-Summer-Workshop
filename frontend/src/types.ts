export interface WorkshopSpec {
  label: string;
  value: string;
  icon: 'age' | 'duration' | 'mode' | 'fee' | 'date';
}

export interface LearningOutcome {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface EnquiryApiResponse {
  success: boolean;
  message: string;
  errors?: FormErrors;
  data?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    workshop: string;
  };
}
