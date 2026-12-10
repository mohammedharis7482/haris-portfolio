import { Hero } from "@/components/home/Hero";
import { AboutIntro } from "@/components/home/AboutIntro";
import { IdeaToLaunch } from "@/components/home/IdeaToLaunch";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Experience } from "@/components/home/Experience";
import { Faq } from "@/components/home/Faq";
import { ContactCta } from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <IdeaToLaunch />
      <SelectedWork />
      <Services />
      <Process />
      <Experience />
      <Faq />
      <ContactCta />
    </>
  );
}
