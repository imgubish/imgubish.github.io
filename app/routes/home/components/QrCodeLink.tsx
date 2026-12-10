import { QrCode, Text, VStack, type StackProps } from "@chakra-ui/react";

type Props = {
  label?: string;
  helperText?: string;
  url: string;
} & StackProps;

export function QrCodeLink({ label, url, helperText = url, ...rest }: Props) {
  return (
    <VStack maxWidth="fit-content" marginLeft="auto" {...rest}>
      {label && <Text>{label}</Text>}

      <QrCode.Root value={url}>
        <QrCode.Frame>
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCode.Root>

      <Text fontSize="xs">{url}</Text>
    </VStack>
  );
}
