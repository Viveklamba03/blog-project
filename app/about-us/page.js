import InfoPage from "@/Components/InfoPage";

export const metadata = {
  title: "About Us",
  description: "Learn about SportsJira, our sports coverage, and the editorial principles behind our stories.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <InfoPage
      eyebrow="About SportsJira"
      title="Stories. Analysis. Cricket."
      intro="SportsJira is a sports publication covering the stories, performances, and moments that matter to fans. We make sports news and match context easy to follow, with a special focus on cricket."
      sections={[
        {
          title: "What we cover",
          paragraphs: [
            "Our coverage includes cricket news, match analysis, series previews, player features, and selected stories from sports such as football and badminton. Browse the latest stories from the homepage or use the topic links to find coverage by sport.",
          ],
        },
        {
          title: "Our editorial approach",
          paragraphs: [
            "We aim to publish useful, readable coverage that distinguishes reporting and match facts from analysis or opinion. Articles identify their author and publication date where that information is available.",
            "SportsJira seeks to correct material errors when they are brought to our attention. Readers can use our contact page to find the current way to reach us about corrections or editorial feedback.",
          ],
        },
        {
          title: "About this publication",
          paragraphs: [
            "SportsJira is an online publication. Our pages may contain links to third-party websites; those sites have their own content and privacy practices.",
          ],
        },
        {
          title: "Get in touch",
          paragraphs: ["For contact and correction information, visit our Contact page."],
          link: { href: "/contact", label: "Visit Contact" },
        },
      ]}
    />
  );
}
