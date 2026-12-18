import ContactForm from "@/Components/ContactForm";
import Link from "next/link";

export const metadata = {
  title: "Contact Us",
  description: "Contact SportsJira about editorial corrections, feedback, and privacy questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">Contact</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Get in touch</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Send us feedback, factual corrections, or questions about SportsJira.
        </p>
      </header>
      <ContactForm />
      <div className="mt-10 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-900">Privacy and site questions</h2>
        <p className="mt-2 leading-7 text-slate-700">
          Read our <Link href="/privacy-policy" className="font-semibold text-emerald-800 underline underline-offset-4">Privacy Policy</Link> to learn how information submitted through this form is handled.
        </p>
      </div>
    </div>
  );
}
