import ContactForm from "@/Components/ContactForm";
import Link from "next/link";

export const metadata = {
  title: "Contact Us",
  description: "Contact SportsJira about editorial corrections, feedback, and privacy questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-gutter-md py-gutter-xl sm:px-gutter-lg lg:px-page-margin">
      <header className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-lg">
        <p className="eyebrow uppercase text-secondary">Contact</p>
        <h1 className="font-headline text-headline-lg-mobile text-on-surface md:text-display-lg">Get in touch</h1>
        <p className="max-w-prose text-body-lg text-on-surface-variant">
          Send us feedback, factual corrections, or questions about SportsJira.
        </p>
      </header>
      <ContactForm />
      <div className="mt-gutter-xl border-t border-outline-variant pt-gutter-lg">
        <h2 className="font-headline text-headline-sm text-on-surface">Privacy and site questions</h2>
        <p className="mt-gutter-sm text-body-md text-on-surface">
          Read our <Link href="/privacy-policy" className="font-semibold text-primary underline underline-offset-4">Privacy Policy</Link> to learn how information submitted through this form is handled.
        </p>
      </div>
    </div>
  );
}
