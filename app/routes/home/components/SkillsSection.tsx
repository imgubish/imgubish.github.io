import { Flex, Tag } from "@chakra-ui/react";
import type { PropsWithChildren } from "react";
import { Section, SectionHeading } from "./layout";

const SKILLS = [
  "React",
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Next.js",
  "ReactRouter",
  "TanStack",
  "UI Component Libraries",
  "State Management",
  "Vue",
  "Angular",
  "Vite",
  "Webpack",
  "Storybook",
  "REST API",
  "GraphQL",
  "Agile/Scrum",
  "Git",
  "Docker",
  "English (B2)",
];

const SkillTag = ({ children }: PropsWithChildren) => (
  <Tag.Root size="xl">
    <Tag.Label>{children}</Tag.Label>
  </Tag.Root>
);

export function SkillsSection() {
  return (
    <Section>
      <SectionHeading>Навыки</SectionHeading>
      <Flex gap="2" flexWrap="wrap">
        {SKILLS.map((skill, indx) => (
          <SkillTag key={indx}>{skill}</SkillTag>
        ))}
      </Flex>
    </Section>
  );
}
