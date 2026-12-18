"use client";

import { useFormStatus } from "react-dom";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { submitUserQuery } from "@/lib/actions/ServerAction";
import { useActionState } from "react";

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
      className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-7 py-3.5 text-sm font-semibold text-brand-white transition-colors duration-200 ${
        pending ? "opacity-70 cursor-not-allowed" : ""
      }`}
    >
      <span>{pending ? "Sending..." : "Send Message"}</span>
      {!pending && (
        <FiSend className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </button>
  );
}

export default function EnrollContactForm() {
  const [state, formAction] = useActionState(submitUserQuery, initialState);

  return (
    <div className="w-[90%] max-w-7xl mx-auto mt-16 bg-brand-white border border-brand-sage rounded-2xl p-8 sm:p-12 shadow-xs">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-3">
          Need Assistance?
        </h2>
        <p className="text-sm sm:text-base text-brand-charcoal/75">
          Drop us a message and our academic advisors will get back to you within 24 hours.
        </p>
      </div>

      {state?.message && (
        <div
          className={`mb-8 p-4 rounded-lg flex items-start gap-3 ${
            state.success
              ? "bg-brand-sage/60 border border-brand-forest/30 text-brand-forest"
              : "bg-red-50 border border-red-200 text-red-800"
          }`}
        >
          {state.success ? (
            <FiCheckCircle className="w-5 h-5 mt-0.5 shrink-0" />
          ) : (
            <FiAlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
          )}
          <p className="text-sm font-medium">{state.message}</p>
        </div>
      )}

      <form action={formAction} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="full_name" className="text-sm font-semibold text-brand-charcoal">
              Full Name
            </label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal"
              placeholder="Enter Your Name"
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
              placeholder="Enter Your Email"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-semibold text-brand-charcoal">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal"
              placeholder="Enter Your Phone Number"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-semibold text-brand-charcoal">
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal appearance-none"
            >
              <option value="Enrollment">Enrollment Assistance</option>
              <option value="General Query">General Query</option>
              <option value="Corporate Training">Corporate Training</option>
              <option value="Partnership">Partnership Inquiry</option>
              <option value="Others">Others</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-semibold text-brand-charcoal">
            Your Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-brand-sage bg-brand-ivory/50 focus:bg-brand-white focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 outline-none transition-colors text-sm text-brand-charcoal resize-none"
            placeholder="Enter your message here..."
          ></textarea>
        </div>

        <div className="pt-2 text-center sm:text-left">
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}
