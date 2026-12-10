import { StackSeparator } from "@chakra-ui/react";
import { AboutSection } from "./components/AboutSection";
import { HeroSection } from "./components/HeroSection";
import { LayoutRoot, Main } from "./components/layout";
import { SkillsSection } from "./components/SkillsSection";
import { CareerSection } from "./components/CareerSection";

export default function Page() {
  return (
    <LayoutRoot>
      <Main separator={<StackSeparator />}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CareerSection />
      </Main>
    </LayoutRoot>
  );
}
