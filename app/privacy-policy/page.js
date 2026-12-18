import InfoPage from "@/Components/InfoPage";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn how SportsJira and service providers may collect and use information when you visit this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      eyebrow="Site information"
      title="Privacy Policy"
      intro="This policy describes information that may be processed when you visit SportsJira, how it is used, and the choices available to you."
      sections={[
        {
          title: "Information and site operation",
          paragraphs: [
            "You can read public articles without creating an account. Like most websites, our hosting and security services may process technical information such as browser and device details, IP address, requested pages, and server logs to deliver the site, protect it, and diagnose errors.",
            "SportsJira uses Vercel Analytics and Speed Insights to understand website traffic and performance. These services may process usage and technical data under Vercel's privacy practices.",
          ],
          links: [
            { href: "https://vercel.com/legal/privacy-policy", label: "Vercel Privacy Policy" },
          ],
        },
        {
          title: "Cookies, advertising, and third parties",
          paragraphs: [
            "This website may display advertising, including Google advertising. Google and other advertising partners may use cookies or similar technologies to serve, measure, and personalize ads based on visits to this and other websites. The technologies used and the data processed depend on the advertising services enabled and your settings.",
            "You can learn how Google uses information from sites and apps that use its services in Google's advertising privacy information and manage Google ad personalization through My Ad Center. Your browser also provides controls for cookies. Blocking cookies may affect some website features or ad preferences.",
          ],
          links: [
            { href: "https://policies.google.com/technologies/ads", label: "Google advertising privacy information" },
            { href: "https://myadcenter.google.com/", label: "Manage Google ad personalization" },
          ],
        },
        {
          title: "How information is used",
          items: [
            "To operate, maintain, and secure the website.",
            "To understand site performance and improve the reading experience.",
            "To measure advertising and, where enabled and permitted, personalize advertising.",
            "To respond to requests and comply with applicable legal requirements.",
          ],
        },
        {
          title: "Data sharing and retention",
          paragraphs: [
            "We do not sell personal information submitted directly to SportsJira. Information may be processed by our hosting, analytics, security, and advertising providers as needed to provide their services, or disclosed when required by law. Those providers' own privacy policies also apply to their processing.",
            "Technical logs and service data are retained for as long as reasonably necessary for security, operations, analytics, or legal obligations. Retention periods may differ between service providers.",
          ],
        },
        {
          title: "Children's privacy",
          paragraphs: [
            "SportsJira is intended for a general audience and is not designed to collect personal information from children. If you believe a child has provided personal information to us, please see our Contact page for the current contact information.",
          ],
        },
        {
          title: "Your choices and policy updates",
          paragraphs: [
            "You can manage cookies in your browser and advertising personalization through the relevant provider settings. Privacy rights vary by location; where applicable, you may request access to, correction of, or deletion of personal information by contacting us.",
            "We may update this policy when our site or services change. The latest version will be published on this page.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "For questions about this policy or privacy requests, use the contact form on our Contact page. A direct public contact email is not currently configured.",
          ],
          link: { href: "/contact", label: "Visit Contact" },
        },
      ]}
    />
  );
}
