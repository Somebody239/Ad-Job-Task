import { Hero } from "@/components/sections/Hero";
import { Description } from "@/components/sections/Description";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Duties } from "@/components/sections/Duties";
import { Interactions } from "@/components/sections/Interactions";
import { SalaryJobAd } from "@/components/sections/SalaryJobAd";
import { Summary } from "@/components/sections/Summary";
import { StickyScrollSection } from "@/components/ui/sticky-scroll-section";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-emerald-500/30">
      <StickyScrollSection index={0}>
        <Hero />
      </StickyScrollSection>

      <StickyScrollSection index={1}>
        <Description />
      </StickyScrollSection>

      <StickyScrollSection index={2}>
        <Education />
      </StickyScrollSection>

      <StickyScrollSection index={3}>
        <Skills />
      </StickyScrollSection>

      <StickyScrollSection index={4}>
        <Duties />
      </StickyScrollSection>

      <StickyScrollSection index={5}>
        <Interactions />
      </StickyScrollSection>

      <StickyScrollSection index={6}>
        <SalaryJobAd />
      </StickyScrollSection>

      <StickyScrollSection index={7}>
        <Summary />
      </StickyScrollSection>
    </main>
  );
}

