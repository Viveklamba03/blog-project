import InfoPage from "@/Components/InfoPage";

export const metadata = {
  title: "Terms of Use",
  description: "Read the terms that apply when you visit and use SportsJira.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Site information"
      title="Terms of Use"
      intro="These terms explain the basic conditions for using the SportsJira website. By using the site, you agree to use it lawfully and in a way that does not interfere with other visitors."
      sections={[
        {
          title: "Editorial content",
          paragraphs: [
            "SportsJira publishes sports news, commentary, and analysis for general information and reading enjoyment. Sports information can change quickly; we do not guarantee that every article is complete, current, or free of error.",
          ],
        },
        {
          title: "Acceptable use",
          paragraphs: [
            "You may browse and link to our public pages for personal and lawful purposes. Do not misuse the site, attempt to disrupt its operation, or republish substantial portions of our content without permission.",
          ],
        },
        {
          title: "Ownership and third-party links",
          paragraphs: [
            "Unless otherwise noted, the text and design published on SportsJira are protected by applicable intellectual-property laws. Names, marks, and material belonging to third parties remain the property of their respective owners.",
            "Links to third-party websites are provided for convenience. SportsJira does not control and is not responsible for the content, availability, or policies of those websites.",
          ],
        },
        {
          title: "Changes and availability",
          paragraphs: [
            "We may update these terms or change site content and features as the publication develops. We may also temporarily limit access for maintenance or technical reasons.",
          ],
        },
        {
          title: "Questions",
          paragraphs: ["For questions about these terms, visit our Contact page."],
          link: { href: "/contact", label: "Contact SportsJira" },
        },
      ]}
    />
  );
}
