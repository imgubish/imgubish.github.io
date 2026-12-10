import type { ReactNode } from "react";
import { Heading, List, Stack, Timeline } from "@chakra-ui/react";
import { Section, SectionHeading } from "./layout";
import { BriefCaseIcon } from "./BriefCaseIcon";

type TimeSpan = string;

type CareerItem = {
  title: string;
  content: ReactNode;
  timeSpan: TimeSpan;
};

const StartupCareerContent = () => (
  <Stack>
    <Heading>Founder / Fullstack-разработчик</Heading>
    <List.Root>
      <List.Item>
        Продукт и аналитика: Спроектировал архитектуру и пользовательские
        сценарии веб-платформы для поиска и взаимодействия подрядчиков с нуля
      </List.Item>
      <List.Item>
        Разработка: Реализовал фронтенд и бэкенд приложения, настроил базу
        данных, авторизацию и личные кабинеты
      </List.Item>
      <List.Item>
        Инфраструктура и запуск: Настроил CI/CD, деплой на сервер, оптимизировал
        скорость загрузки страниц и базовое SEO. Запустил MVP в продакшн
      </List.Item>
    </List.Root>
  </Stack>
);

const NrgCareerContent = () => (
  <Stack>
    <Heading>Frontend-разработчик</Heading>
    <List.Root>
      <List.Item>
        Написание, исправление, оптимизация, рефакторинг и ревью программного
        кода
      </List.Item>
      <List.Item>
        Реализация функциональности и логики программы в соответствии с
        техническим заданием, UX/UI дизайном и архитектурными решениями
      </List.Item>
      <List.Item>
        Работа в интернациональных командах и проектах в разных частях света
      </List.Item>
    </List.Root>
  </Stack>
);

const FreelanceCareerContent = () => (
  <Stack>
    <Heading>Web-разработчик</Heading>
    <List.Root>
      <List.Item>
        Создание лендингов и одностраничных промо-сайтов и интернет магазинов по
        дизайн проектам
      </List.Item>
      <List.Item>
        Адаптация дизайна веб-страниц под разные платформы и устройства
      </List.Item>
    </List.Root>
  </Stack>
);

const CAREER: CareerItem[] = [
  {
    title: "Индивидуальная разработка / Стартап",
    timeSpan: "Сентябрь 2026 - Настоящее время",
    content: <StartupCareerContent />,
  },
  {
    title: "Энерджи Софт (NRG-Soft)",
    timeSpan: "Май 2021 — Август 2026",
    content: <NrgCareerContent />,
  },
  {
    title: "Freelance",
    timeSpan: "Ноябрь 2019 — Апрель 2021",
    content: <FreelanceCareerContent />,
  },
];

export function CareerSection() {
  return (
    <Section>
      <SectionHeading>Опыт работы</SectionHeading>

      <Timeline.Root maxW="xl" size="xl">
        {CAREER.map(({ title, timeSpan, content }, indx) => (
          <Timeline.Item key={indx}>
            <Timeline.Connector>
              <Timeline.Separator />
              <Timeline.Indicator background="bg.muted">
                <BriefCaseIcon size="sm" color="fg.muted" />
              </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content>
              <Timeline.Title>{title}</Timeline.Title>
              <Timeline.Description>{timeSpan}</Timeline.Description>
              {content}
            </Timeline.Content>
          </Timeline.Item>
        ))}
      </Timeline.Root>
    </Section>
  );
}
