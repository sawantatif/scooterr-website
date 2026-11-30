import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FranchiseEnquiryForm from "@/components/FranchiseEnquiryForm";

export const metadata: Metadata = {
  title: "Become a SCOOTERR Franchise Partner",
  description:
    "Explore franchise and business partnership opportunities with SCOOTERR. Share your details and our team will be in touch.",
};

export default function FranchisePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-40">
        <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-emerald-200/40 blur-[120px]" />
        <div className="pointer-events-none absolute -left-36 top-[30rem] h-[24rem] w-[24rem] rounded-full bg-orange-100/60 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#075C35]">
              Partnership opportunities
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
              Become a SCOOTERR{" "}
              <span className="text-[#075C35]">Franchise Partner</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Be part of the growing electric mobility ecosystem. Share your details
              with us and explore business opportunities with SCOOTERR.
            </p>
            <a
              href="#franchise-enquiry"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#075C35] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-[#053820]"
            >
              Explore Partnership Opportunities
            </a>
          </div>

          <FranchiseEnquiryForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
