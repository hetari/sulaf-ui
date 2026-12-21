<script setup lang="ts">
import { Toaster } from "@sulaf/ui/components/ui/sonner";
import { ConfigProvider, TooltipProvider } from "reka-ui";

const projectName = "Sulaf";
const title = `${projectName} - shadcn-vue registry`;
const description = `Discover beautiful, accessible, and customizable Vue components built with shadcn-vue. Build modern and stunning applications with ease using Sulaf.`;

const route = useRoute();
const site = useSiteConfig();
const pageUrl = computed(() => new URL(route.path, site.url).href);

useHead({
  title,
  titleTemplate: (titleChunk) => {
    if (!titleChunk || titleChunk === title || titleChunk === projectName) {
      return title;
    }
    return `${projectName} - ${titleChunk}`;
  },
  meta: [
    { name: "description", content: description },
    {
      name: "keywords",
      content: `vue, vuejs, shadcn-vue, ui components, vue components, tailwindcss, accessible components, vue ui library, ${projectName.toLowerCase()}`,
    },
    { name: "author", content: "Ebraheem Alhetrai" },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: pageUrl },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:site_name", content: projectName },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:url", content: pageUrl },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ],
  link: [
    { rel: "canonical", href: pageUrl },
    { rel: "shortcut icon", type: "image/x-icon", href: "/favicon.ico" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ],
  htmlAttrs: {
    lang: "en",
    dir: "ltr",
  },
});

const colorMode = useColorMode();
</script>

<template>
  <NuxtAnnouncer />
  <NuxtRouteAnnouncer />
  <SiteBody>
    <ConfigProvider>
      <TooltipProvider>
        <NuxtLayout>
          <NuxtPage />
        </NuxtLayout>
        <!-- Keeps floating panels with `persist` open across pages. -->
        <FloatingPanelOutlet />
      </TooltipProvider>
    </ConfigProvider>

    <ClientOnly>
      <StarPrompt />
      <Toaster
        class="pointer-events-auto"
        :theme="(colorMode.preference as 'light' | 'dark' | 'system') || 'system'"
        position="top-center"
      />
    </ClientOnly>
  </SiteBody>
</template>
