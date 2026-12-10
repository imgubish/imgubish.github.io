import { Box, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { Section, SectionHeading } from "./layout";
import { QrCodeLink } from "./QrCodeLink";

const TEL = "+7 (964) 916-41-78";
const EMAIL = "w.a.s.gub@gmail.com";
const TELEGRAM = "imgubish";
const URL_WEB_RESUME = "https://imgubish.github.io"

const cleanPhone = (rawPhone: string) => rawPhone.replace(/[^\d+]/g, "");

export function HeroSection() {
  return (
    <Section direction="row">
      <Stack gap="inherit">
        <Box mb={4}>
          <Heading as="h1" size="3xl">
            Губин Андрей Сергеевич
          </Heading>
          <Text as="h2" fontSize="xl">
            <Text as="span" fontWeight="bold">
              Frontend
            </Text>{" "}
            разработчик
          </Text>
          <Text color="fg.muted">Стаж 6+ лет</Text>
        </Box>

        <Box>
          <SectionHeading>Регион:</SectionHeading>
          <Text>Россия, г. Краснодар</Text>
        </Box>

        <Box>
          <SectionHeading>Контакты:</SectionHeading>
          <Text>
            Телефон: <Link href={`tel:${cleanPhone(TEL)}`}>{TEL}</Link>
          </Text>
          <Text>
            E-mail: <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
          </Text>
          <Text>
            Телеграм:{" "}
            <Link
              href={`https://t.me/${TELEGRAM}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{TELEGRAM}
            </Link>
          </Text>
        </Box>
      </Stack>

      <QrCodeLink
        label="Web-версия резюме"
        url={URL_WEB_RESUME}
        display="none"
        _print={{ display: "initial" }}
      />
    </Section>
  );
}
