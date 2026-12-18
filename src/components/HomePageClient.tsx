import Hero from "@/components/home/Hero";
import Compare from "@/components/home/Compare";
import Services from "@/components/home/Services";
import SelectedWork from "@/components/home/SelectedWork";
import {
  ContactCta,
  Faq,
  Insights,
  Process,
  Technologies,
  WhyNovalix,
} from "@/components/home/Sections";

/**
 * The approved v7 software-house homepage.
 *
 * This stays a server component so the blog bodies in posts.ts never reach
 * the browser; only the sections that need state are client components. All
 * of the design's CSS is scoped under `.nvx` in styles.css, which is what
 * keeps it from leaking into the inner pages or the chat widget.
 */
export default function HomePageClient() {
  return (
    <div className="nvx">
      <Hero />
      <Compare />
      <Services />
      <SelectedWork />
      <WhyNovalix />
      <Process />
      <Technologies />
      <Insights />
      <Faq />
      <ContactCta />
    </div>
  );
}
