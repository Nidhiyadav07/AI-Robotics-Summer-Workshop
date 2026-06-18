import axios from 'axios';
import type { EnquiryApiResponse, EnquiryFormData } from '../types';

// In Vite, env vars exposed to the client must be prefixed with VITE_.
// Falls back to localhost:5000 for local development.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export async function submitEnquiry(payload: EnquiryFormData): Promise<EnquiryApiResponse> {
  try {
    const response = await axios.post<EnquiryApiResponse>(`${API_BASE_URL}/api/enquiry`, payload);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data) {
      // Surface the API's own error shape (e.g. field validation errors)
      return error.response.data as EnquiryApiResponse;
    }
    return {
      success: false,
      message: 'Could not reach the server. Please check your connection and try again.',
    };
  }
}
