"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FiDownload, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { submitBookRequest } from "@/lib/actions/ServerAction";

const initialState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`group w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-7 py-3.5 text-sm font-semibold text-brand-white transition-colors duration-200 ${
        pending ? "opacity-70 cursor-not-allowed" : ""
      }`}
    >
      <span>{pending ? "Processing Request..." : "Get the Free Book"}</span>
      {!pending && <FiDownload className="w-4 h-4" />}
    </button>
  );
}

export default function FreeBookForm() {
  const [state, formAction] = useActionState(submitBookRequest, initialState);

  if (state?.success) {
    return (
      <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-14 shadow-xs text-center">
        <div className="w-16 h-16 mx-auto bg-brand-sage/60 border border-brand-forest/30 rounded-xl flex items-center justify-center mb-6">
          <FiCheckCircle className="w-8 h-8 text-brand-forest" />
        </div>
        <h3 className="text-2xl font-semibold text-brand-charcoal mb-3">Check Your Inbox!</h3>
        <p className="text-brand-charcoal/75 leading-relaxed max-w-md mx-auto">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-brand-white border border-brand-sage rounded-2xl p-8 sm:p-10 shadow-xs">
      {state?.message && !state.success && (
        <div className="mb-8 p-4 rounded-lg flex items-start gap-3 bg-red-50 border border-red-200 text-red-800">
          <FiAlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
          <p className="text-sm font-medium">{state.message}</p>
        </div>
      )}

      <form action={formAction} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="full_name" className="text-sm font-semibold text-brand-charcoal">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="full_name"
            name="full_name"
            required
            minLength={2}
            maxLength={255}
            className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal"
            placeholder="e.g. Sadia Islam"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-brand-charcoal">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal"
            placeholder="e.g. sadia@example.com"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-semibold text-brand-charcoal">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal"
            placeholder="e.g. 01712345678"
          />
        </div>

        <div className="pt-2">
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}
