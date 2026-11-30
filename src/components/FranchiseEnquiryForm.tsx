"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, LoaderCircle, ShieldCheck } from "lucide-react";
import { apiUrl } from "@/lib/site-paths";

type FormFields = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  message: string;
};

const initialForm: FormFields = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  message: "",
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#075C35] focus:ring-4 focus:ring-emerald-900/5";

export default function FranchiseEnquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const submissionLock = useRef(false);

  const updateField = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionLock.current) return;

    submissionLock.current = true;
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(apiUrl("/api/franchise"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result: { success?: boolean; message?: string } = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(result.message || "We couldn't submit your enquiry. Please try again.");
        return;
      }

      setIsSubmitted(true);
    } catch {
      setErrorMessage("A network error occurred. Please check your connection and try again.");
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="franchise-enquiry"
      className="mx-auto max-w-4xl scroll-mt-28 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_80px_-32px_rgba(15,23,42,0.24)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="px-6 py-16 text-center sm:px-12 sm:py-20"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-[#075C35]"
            >
              <motion.svg viewBox="0 0 24 24" className="h-11 w-11" fill="none">
                <motion.path
                  d="m5 12 4.5 4.5L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </motion.svg>
            </motion.div>
            <h2 className="mt-7 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
              Thank You for Your Interest!
            </h2>
            <p className="mt-3 text-lg font-bold text-[#075C35]">
              We will contact you soon.
            </p>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Your franchise enquiry has been successfully submitted. Our SCOOTERR
              team will review your details and get in touch to discuss the
              partnership opportunity.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-500">
              We look forward to connecting with you!
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#075C35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#053820]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="border-b border-slate-100 px-6 py-6 sm:px-10">
              <h2 className="text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                Franchise enquiry
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Tell us a little about yourself and your plans.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 px-6 py-7 sm:px-10 sm:py-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="text-sm font-bold text-slate-700">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.fullName}
                    onChange={updateField}
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-bold text-slate-700">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={16}
                    value={form.phone}
                    onChange={updateField}
                    placeholder="+91 98765 43210"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-bold text-slate-700">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="city" className="text-sm font-bold text-slate-700">
                    City / Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    maxLength={100}
                    value={form.city}
                    onChange={updateField}
                    placeholder="e.g. Mumbai"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700">
                    Business Experience / Message{" "}
                    <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    value={form.message}
                    onChange={updateField}
                    placeholder="Share a little about your business experience or questions."
                    className={`${fieldClass} resize-y`}
                  />
                </div>
              </div>

              {errorMessage && (
                <p
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  role="alert"
                >
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex max-w-md items-start gap-2 text-xs leading-5 text-slate-500">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#075C35]" />
                  Your details will only be used to contact you about this partnership enquiry.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#075C35] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#053820] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Sending enquiry...
                    </>
                  ) : (
                    <>
                      Submit Franchise Enquiry
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
