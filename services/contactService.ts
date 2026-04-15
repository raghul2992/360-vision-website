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
  // Simulate network delay in development
  await new Promise((resolve) => setTimeout(resolve, 600));

  // When you have a real endpoint, swap the block below:
  // const res = await fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });
  // if (!res.ok) throw new Error('Request failed');
  // return res.json();

  console.log('[ContactService] form submitted:', data);
  return { success: true, message: "Thanks — we'll be in touch." };
}
