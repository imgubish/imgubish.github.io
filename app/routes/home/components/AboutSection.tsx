import { Text } from "@chakra-ui/react";
import { Section, SectionHeading } from "./layout";

export function AboutSection() {
  return (
    <Section>
      <SectionHeading>Обо мне</SectionHeading>
      <Text>
        Frontend разработчик с 6+ годами коммерческого опыта. Прошел
        путь от создания лендингов на фрилансе до продуктовой разработки сложных
        SPA и SSR веб-приложений.
      </Text>
      <Text>
        Ключевой стек: React + совместимые State-менеджеры и библиотеки
        экосистемы React. Имею практический опыт реализации как простых сайтов
        на JavaScript/Typescript, HTML и CSS, так и на фреймфорках Next.js,
        ReactRouter, TanStack, MaterialUI (и аналогичными UI библиотеками).
      </Text>
      <Text>
        Обладаю навыками поддержки и рефакторинга как legacy-кода, так и
        современных кодовых баз, в том числе на этапе стартапа. Также обладаю
        базовым знакомством с Vue и Angular. Дополнительно есть опыт работы с
        такими инструментами как: Storybook, OpenAI, Docker, Git, Auth0. Есть
        опыт интеграции с server API (DrizzleORM, PostgreSQL, REST API и
        GraphQL). Есть опыт работы с Vite и Webpack.
      </Text>

      <Text>
        Помимо этого, уверенно работаю в кросс-функциональных и
        интернациональных командах, имею опыт ведения коммуникации на английском
        языке. Ответственно подхожу к выполнению поставленных задач. Участвую в
        обсуждениях и принятии технических решений, код ревью. Комфортно работаю
        по системам Agile/Scrum.
      </Text>
    </Section>
  );
}
