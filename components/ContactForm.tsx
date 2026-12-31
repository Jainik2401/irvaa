"use client";
import { useState, type FormEvent } from "react";
import { ApiError } from "@/lib/api/client";
import { INQUIRY_LIMITS as MAX, submitInquiry, type InquiryChannel, type InquiryPayload } from "@/lib/api/inquiries";
import { contactPage } from "@/lib/content/contact";
import { siteConfig } from "@/lib/site-config";
import { rules, validate, type FieldErrors } from "@/lib/validation";

type Field = keyof InquiryPayload;

const schema = {
  fullName: [rules.required("Full name"), rules.maxLength("Full name", MAX.fullName)],
  email: [rules.required("Work email"), rules.email(), rules.maxLength("Email", MAX.email)],
  phone: [rules.required("Phone number"), rules.phone()],
  title: [rules.maxLength("Title", MAX.title)],
  subject: [rules.maxLength("Subject", MAX.subject)],
  message: [rules.maxLength("Message", MAX.message)],
};

/** Sent when an optional field is left blank (the backend requires all of them). */
const DEFAULTS = { title: "Quick inquiry", subject: "General inquiry", message: "Test message" };

const EMPTY: InquiryPayload = { fullName: "", email: "", phone: "", title: "", subject: "", message: "" };

const inputs: { name: Field; label: string; type?: string; autoComplete?: string; placeholder: string; max: number }[] = [
  { name: "fullName", label: "Full Name *", autoComplete: "name", placeholder: "e.g. Rajesh Sharma", max: MAX.fullName },
  { name: "email", label: "Work Email *", type: "email", autoComplete: "email", placeholder: "you@company.com", max: MAX.email },
  { name: "phone", label: "Phone Number *", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210", max: MAX.phone.max },
  { name: "title", label: "Title", placeholder: "e.g. Bulk order pricing for 500 units", max: MAX.title },
];

/** `inquiry` posts to /api/user/inquiries, `contact` to /api/user/contact-us. */
export default function ContactForm({ channel = "inquiry" }: { channel?: InquiryChannel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<Field>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(values, schema);
    setErrors(found);
    setFailure("");
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await submitInquiry(channel, {
        ...values,
        title: values.title.trim() || DEFAULTS.title,
        subject: values.subject || DEFAULTS.subject,
        message: values.message.trim() || DEFAULTS.message,
      });
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      const fields = error instanceof ApiError ? Object.fromEntries(Object.entries(error.fieldErrors).filter(([k]) => k in EMPTY)) : {};
      setErrors(fields);
      if (!Object.keys(fields).length) setFailure(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <h3>Message sent successfully!</h3>
        <p className="note">Our team has received your message and will get back to you within 24 hours.</p>
        <button type="button" className="btn" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  const error = (field: Field) => errors[field] && <span className="error" role="alert">{errors[field]}</span>;

  return (
    <form noValidate onSubmit={submit} aria-busy={status === "sending"}>
      {inputs.map((i) => (
        <label key={i.name}>
          {i.label}
          <input
            name={i.name} type={i.type} autoComplete={i.autoComplete} placeholder={i.placeholder} maxLength={i.max}
            value={values[i.name]} aria-invalid={!!errors[i.name]} onChange={(e) => set(i.name, e.target.value)}
          />
          {error(i.name)}
        </label>
      ))}
      <label>
        Subject of Inquiry
        <select value={values.subject} onChange={(e) => set("subject", e.target.value)}>
          <option value="">Select a subject</option>
          {contactPage.form.subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
        {error("subject")}
      </label>
      <label>
        Your Message
        <textarea
          rows={4} maxLength={MAX.message} value={values.message} onChange={(e) => set("message", e.target.value)}
          placeholder="Tell us about your brand, order volume, current channels and what you'd like to achieve…"
        />
        {error("message")}
      </label>
      {failure && (
        <p className="error" role="alert">
          {failure} You can also email us at <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
        </p>
      )}
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Inquiry Message →"}
      </button>
      <p className="note">We reply within 24 hours. Prefer email? Write to {siteConfig.contact.email}.</p>
    </form>
  );
}
