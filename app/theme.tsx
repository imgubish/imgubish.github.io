import {
  ThemeProvider as NextThemeProvider,
  type ThemeProviderProps,
} from "next-themes";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import type { ReactNode } from "react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";

let emotionCache: ReturnType<typeof createCache> | null = null;

function getEmotionCache() {
  if (typeof window === "undefined") {
    // Server-side: create new cache for each request
    return createCache({ key: "chakra-ssr" });
  }

  // Client-side: reuse cache
  if (!emotionCache) {
    emotionCache = createCache({ key: "chakra-ssr" });
  }
  return emotionCache;
}

function EmotionCacheProvider({ children }: { children: ReactNode }) {
  const cache = getEmotionCache();
  return <CacheProvider value={cache}>{children}</CacheProvider>;
}

export interface ColorModeProviderProps extends ThemeProviderProps {}

function ColorModeProvider(props: ColorModeProviderProps) {
  return (
    <NextThemeProvider attribute="class" disableTransitionOnChange {...props} />
  );
}

export const ThemeProvider = (props: ColorModeProviderProps) => {
  return (
    <EmotionCacheProvider>
      <ChakraProvider value={defaultSystem}>
        <ColorModeProvider {...props} />
      </ChakraProvider>
    </EmotionCacheProvider>
  );
};
