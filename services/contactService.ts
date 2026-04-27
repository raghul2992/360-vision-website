export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  industry: string;
  message?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

/**
 * Submits the contact / demo-request form.
 * Replace the URL with your real API endpoint.
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<ContactResponse> {
  // Call the API endpoint to send email via SMTP
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!res.ok) throw new Error('Request failed');
  return res.json();
}
