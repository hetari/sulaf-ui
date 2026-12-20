<script setup lang="ts">
import { ConfigProvider } from "reka-ui";

import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const errorCode = computed(() => {
  return (props.error as any).code || (props.error as any).cause?.code || null;
});

const isNuxtErrorCode = computed(() => {
  return typeof errorCode.value === "string" && errorCode.value.startsWith("NUXT_");
});

const useIdFunction = () => useId();
</script>

<template>
  <SiteBody>
    <ConfigProvider>
      <NuxtLayout name="default" :use-id="useIdFunction">
        <div class="flex min-h-[80vh] flex-col items-center justify-center gap-6 text-center">
          <PageHeader>
            <div v-if="errorCode" class="mb-2 flex items-center justify-center gap-2">
              <span
                class="inline-flex items-center rounded-[10px] bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {{ errorCode }}
              </span>
              <a
                v-if="isNuxtErrorCode"
                :href="`https://nuxt.com/docs/getting-started/error-codes#${errorCode.toLowerCase()}`"
                target="_blank"
                rel="noreferrer"
                class="text-xs text-brand-text underline underline-offset-4"
              >
                Docs ↗
              </a>
            </div>
            <PageHeaderHeading>{{ error.status || error.statusCode }}</PageHeaderHeading>
            <PageHeaderDescription>{{ error.message || error.statusText }}</PageHeaderDescription>
            <Button as-child class="mt-6 h-[42px] w-fit rounded-[14px] px-[18px]">
              <NuxtLink to="/" prefetch-on="interaction"> Go back home </NuxtLink>
            </Button>
          </PageHeader>
        </div>
      </NuxtLayout>
    </ConfigProvider>
  </SiteBody>
</template>
