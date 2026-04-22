import { FooterColophon } from "@/components/footer-colophon";
import { Nav } from "@/components/nav";
import { SectionAbout } from "@/components/section-about";
import { SectionContact } from "@/components/section-contact";
import { SectionHero } from "@/components/section-hero";
import { SectionProjects } from "@/components/section-projects";
import { SectionSkills } from "@/components/section-skills";

export default function Home() {
  return (
    <main className="bg-cream text-ink">
      <Nav />
      <SectionHero />
      <SectionAbout />
      <SectionSkills />
      <SectionProjects />
      <SectionContact />
      <FooterColophon />
    </main>
  );
}
