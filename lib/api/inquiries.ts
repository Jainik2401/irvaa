import { apiRequest } from "@/lib/api/client";

/** Body shared by `POST /api/user/inquiries` and `POST /api/user/contact-us` (public, no auth). */
export type InquiryPayload = {
  fullName: string;
  email: string;
  phone: string;
  title: string;
  subject: string;
  message: string;
};

/** 201 response from both endpoints, e.g. `{ message: "Inquiry submitted", data: { id: 1 } }`. */
export type SubmitResponse = {
  message: string;
  data: { id: number };
};

/** Where a submission goes: the quick-inquiry dialog or the contact page. */
export type InquiryChannel = "inquiry" | "contact";

const ENDPOINTS: Record<InquiryChannel, string> = {
  inquiry: "/api/user/inquiries",
  contact: "/api/user/contact-us",
};

/** Backend limits, mirrored so the form can reject bad input before sending. */
export const INQUIRY_LIMITS = {
  fullName: 150,
  email: 150,
  phone: { min: 6, max: 20 },
  title: 150,
  subject: 200,
  message: 5000,
} as const;


/** Trims every field and lowercases the email, matching how the backend stores it. */
export function normalizeInquiry(payload: InquiryPayload): InquiryPayload {
  return {
    fullName: payload.fullName.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    title: payload.title.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  };
}

export function submitInquiry(channel: InquiryChannel, payload: InquiryPayload) {
  return apiRequest<SubmitResponse>(ENDPOINTS[channel], { method: "POST", body: normalizeInquiry(payload) });
}

