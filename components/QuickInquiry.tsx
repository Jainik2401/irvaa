"use client";
import { MessageSquareText } from "lucide-react";
import { useEffect, useRef } from "react";
import { contactPage } from "@/lib/content/contact";
import ContactForm from "./ContactForm";

/** How long after page load the popup opens by itself. */
const AUTO_OPEN_DELAY_MS = 15_000;

export default function QuickInquiry() {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    timer.current = setTimeout(() => {
      // Never interrupt someone who is already filling in a form.
      if (!document.activeElement?.closest("form")) dialog.current?.showModal();
    }, AUTO_OPEN_DELAY_MS);
    return () => clearTimeout(timer.current);
  }, []);

  const open = () => {
    clearTimeout(timer.current);
    dialog.current?.showModal();
  };

  return (
    <>
      <button type="button" className="fab" onClick={open} aria-label="Open inquiry form">
        <MessageSquareText aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="panel" aria-labelledby="inquiry-title">
        <div className="dialog-head">
          <div>
            <p className="eyebrow">Quick Inquiry</p>
            <h3 id="inquiry-title">{contactPage.form.title}</h3>
            <p className="note">{contactPage.form.description}</p>
          </div>
          <button type="button" className="btn small" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <ContactForm />
      </dialog>
    </>
  );
}
