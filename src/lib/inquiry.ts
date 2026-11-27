export const SMS_VERSION = "2026-11-informational-v1";
export const SMS_LABEL = "I agree to receive informational SMS messages from Cozy House regarding estimate requests, appointment confirmations, scheduling, installation updates, and customer support.";
export const SMS_DISCLOSURE = "Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.";
export const SMS_OPTIONAL = "SMS consent is optional and is not a condition of purchase.";
export const SMS_WORDING = [SMS_LABEL, SMS_DISCLOSURE, SMS_OPTIONAL].join("\n\n");

export const inquirySources = { home: "/", contact: "/contact/" } as const;
export type InquirySource = keyof typeof inquirySources;
export type Inquiry = { name: string; phone: string; email: string; zip: string; service: string; message: string; sms: boolean };
export type InquiryErrors = Partial<Record<Exclude<keyof Inquiry, "sms">, string>>;

export function validateInquiry(values: Inquiry, services: readonly { id: string }[]): InquiryErrors {
  const errors: InquiryErrors = {};
  if (values.name.length < 2 || values.name.length > 100 || /[\p{Cc}]/u.test(values.name)) errors.name = "Enter your full name.";
  if (values.phone.length > 30 || !/^1?\d{10}$/.test(values.phone.replace(/\D/g, "")) || !/^\+?[\d().\s-]+$/.test(values.phone)) {
    errors.phone = "Enter a valid 10-digit US phone number.";
  }
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || /\p{Cc}/u.test(values.email)) errors.email = "Enter a valid email address.";
  if (!/^\d{5}$/.test(values.zip)) errors.zip = "Enter a five-digit ZIP code.";
  if (values.service !== "other" && !services.some(service => service.id === values.service)) errors.service = "Choose a service.";
  if (values.message.length > 2000) errors.message = "Use 2,000 characters or fewer for project details.";
  return errors;
}

export function normalizePhone(phone: string) {
  return `+1${phone.replace(/\D/g, "").slice(-10)}`;
}
