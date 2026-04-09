"use client";

import { LeadCaptureForm } from "./LeadCaptureForm";
import { BUSINESS } from "@/lib/constants";

export function ContactForm() {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-card">
      <div className="mb-6 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Contact</p>
        <h3 className="text-2xl font-semibold text-primary">Tell us about your project</h3>
        <p className="text-sm text-accent">
          We respond within 1 business day. Or call <strong>{BUSINESS.phone}</strong>.
        </p>
      </div>
      <LeadCaptureForm
        formClassName="space-y-4"
        fieldClassName="text-slate-900 placeholder-gray-500"
        textareaClassName="text-slate-900 placeholder-gray-500"
        buttonText="Request Estimate"
        buttonClassName="shadow-soft"
      />
    </div>
  );
}
