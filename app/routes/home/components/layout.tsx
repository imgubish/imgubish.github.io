import {
  Container,
  Heading,
  Stack,
  type ContainerProps,
  type HeadingProps,
  type StackProps,
} from "@chakra-ui/react";

export const Section = (props: StackProps) => <Stack as="section" gap={4} {...props} />;

export const SectionHeading = (props: HeadingProps) => (
  <Heading as="h3" size="md" {...props} />
);

export const Main = (props: StackProps) => <Stack as="main" gap={5} {...props} />

export const LayoutRoot = (props: ContainerProps) => (
  <Container padding={8} {...props} />
);
