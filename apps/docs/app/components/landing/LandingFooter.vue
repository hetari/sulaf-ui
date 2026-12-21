<script setup lang="ts">
import { useMounted } from "@vueuse/core";
import { RadioGroupItem, RadioGroupRoot } from "reka-ui";

import { NAVIGATION } from "~/lib/navigation";
import { siteConfig } from "~/lib/siteConfig";

const { docs, ...sections } = NAVIGATION.main;

const GROUPS = [
  { title: "Browse", links: Object.values(sections) },
  {
    title: "Learn",
    links: [
      docs,
      { name: "Installation", href: "/docs/getting-started/installation" },
      { name: "AI agents", href: "/docs/getting-started/ai-agents" },
      { name: "Changelog", href: "/docs/getting-started/changelog" },
    ],
  },
  {
    title: "Follow",
    links: [
      { name: "GitHub", href: siteConfig.links.github },
      { name: "X", href: siteConfig.links.x },
    ],
  },
];

const THEMES = [
  { value: "system", name: "System" },
  { value: "light", name: "Light" },
  { value: "dark", name: "Dark" },
];

const colorMode = useColorMode();
// The page is prerendered without the saved theme, so the choice waits for the mount.
const mounted = useMounted();
const theme = computed({
  get: () => (mounted.value ? colorMode.preference : undefined),
  set: (value) => {
    if (value) colorMode.preference = value;
  },
});

/** The letters of "Sulaf" in Archivo Expanded Bold, set so that they touch both edges. */
const LETTERS = [
  "M385 747Q304 747 234 738Q165 728 112 703Q59 678 30 634Q1 589 1 520Q1 518 1 515Q1 512 2 510H171Q170 514 170 519Q170 524 170 530Q170 561 195 580Q220 598 267 606Q314 615 377 615Q404 615 432 613Q459 611 484 606Q510 602 530 594Q550 586 562 574Q574 561 574 544Q574 520 550 506Q527 491 488 482Q448 473 398 466Q349 460 296 452Q243 443 194 428Q144 414 104 390Q65 367 42 330Q18 293 18 239Q18 189 43 151Q68 113 115 87Q162 61 228 48Q295 36 378 36Q462 36 527 50Q592 63 636 88Q681 114 704 152Q726 189 726 237V252H558V241Q558 219 536 202Q515 186 476 176Q438 166 387 166Q320 166 278 174Q236 183 216 198Q196 212 196 229Q196 251 220 264Q243 277 282 285Q322 293 372 300Q421 306 474 315Q527 324 576 338Q626 351 666 375Q705 399 728 434Q752 470 752 523Q752 604 705 654Q658 703 576 725Q493 747 385 747Z",
  "M1055 747Q944 747 886 694Q829 640 829 531V208H986V506Q986 537 994 560Q1003 582 1020 596Q1036 610 1060 616Q1083 622 1112 622Q1154 622 1190 605Q1226 588 1248 557Q1270 526 1270 486V208H1427V735H1301L1290 646H1281Q1253 684 1216 706Q1178 728 1137 738Q1096 747 1055 747Z",
  "M1527 735V11H1683V735Z",
  "M1984 747Q1936 747 1895 740Q1854 732 1823 714Q1792 697 1774 667Q1757 637 1757 591Q1757 528 1792 492Q1827 455 1890 439Q1954 423 2040 418Q2125 414 2226 414V395Q2226 362 2210 343Q2194 324 2162 316Q2129 307 2077 307Q2038 307 2006 312Q1973 318 1954 330Q1935 341 1935 359V369H1778Q1777 365 1776 362Q1776 358 1776 353Q1776 306 1811 270Q1846 235 1916 216Q1985 196 2088 196Q2184 196 2250 213Q2315 230 2349 269Q2383 308 2383 373V594Q2383 612 2390 622Q2398 633 2416 633H2468V729Q2456 734 2428 740Q2400 747 2366 747Q2320 747 2294 736Q2267 726 2255 708Q2243 689 2238 667H2230Q2202 692 2164 710Q2125 728 2080 738Q2035 747 1984 747ZM2025 636Q2053 636 2088 630Q2122 623 2154 610Q2186 598 2206 579Q2226 560 2226 533V505Q2119 505 2050 513Q1981 521 1947 538Q1913 555 1913 586Q1913 607 1930 618Q1946 628 1972 632Q1998 636 2025 636Z",
  "M2552 735V322H2443V208H2552V169Q2552 113 2574 76Q2595 38 2636 19Q2677 0 2736 0Q2756 0 2780 2Q2803 4 2824 8Q2846 11 2864 17V114H2796Q2748 114 2728 126Q2709 139 2709 170V208H2864V322H2709V735Z",
];
</script>

<template>
  <footer class="relative isolate overflow-clip">
    <div
      class="mx-auto grid w-full max-w-6xl gap-x-12 gap-y-12 px-6 pt-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div class="flex flex-col items-start gap-6">
        <p class="max-w-[16ch] text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          Copy it once. Change it for as long as you like.
        </p>
        <div class="flex flex-wrap gap-2">
          <LandingCta :to="NAVIGATION.main.components.href" variant="secondary">
            Browse components
          </LandingCta>
          <LandingCta to="/docs/getting-started/installation" variant="secondary">
            Set up a project
          </LandingCta>
        </div>
      </div>

      <nav
        aria-label="Footer"
        class="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-16"
      >
        <div v-for="group in GROUPS" :key="group.title">
          <h2 class="text-sm font-medium">{{ group.title }}</h2>
          <ul class="mt-3 flex flex-col">
            <li v-for="link in group.links" :key="link.href">
              <NuxtLink
                :to="link.href"
                :target="link.href.startsWith('http') ? '_blank' : undefined"
                class="inline-block rounded-sm py-1.5 text-sm text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:py-2.5"
              >
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>

      <div
        class="flex flex-col gap-x-12 gap-y-4 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between lg:col-span-2"
      >
        <p class="text-pretty">
          &copy; {{ new Date().getFullYear() }} Sulaf, MIT License. Built on
          <a
            href="https://shadcn-vue.com"
            target="_blank"
            rel="noopener"
            class="rounded-sm text-brand-text underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >shadcn-vue</a
          >
          and
          <a
            href="https://reka-ui.com"
            target="_blank"
            rel="noopener"
            class="rounded-sm text-brand-text underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >Reka UI</a
          >.
        </p>

        <div class="flex items-center gap-1">
          <span id="footer-theme" class="me-2">Theme</span>
          <RadioGroupRoot
            v-model="theme"
            aria-labelledby="footer-theme"
            orientation="horizontal"
            class="flex gap-1"
          >
            <RadioGroupItem
              v-for="item in THEMES"
              :key="item.value"
              :value="item.value"
              class="rounded-full px-3 py-1.5 transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:bg-muted data-[state=checked]:font-medium data-[state=checked]:text-foreground pointer-coarse:py-3"
            >
              {{ item.name }}
            </RadioGroupItem>
          </RadioGroupRoot>
        </div>
      </div>
    </div>

    <!-- Outlined and faint, behind the end of the footer. The negative margin lets the text run onto it. -->
    <div
      aria-hidden="true"
      class="wordmark pointer-events-none relative -z-10 -mt-[6vw] px-6 pb-4 text-foreground/15"
    >
      <svg viewBox="-2 -2 2868 751" fill="none" stroke="currentColor" class="block w-full">
        <path
          v-for="(letter, index) in LETTERS"
          :key="index"
          :d="letter"
          vector-effect="non-scaling-stroke"
          class="letter"
          :style="{ '--index': index }"
        />
      </svg>
    </div>
  </footer>
</template>

<style scoped>
/* Each letter stands up as the wordmark scrolls in. It is the end of the page, so all are up by `entry 100%`. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .wordmark {
      view-timeline: --wordmark block;
    }

    .letter {
      /* Not the shorthand: the CSS minifier would move the timeline into it, which browsers reject. */
      animation-name: stand;
      animation-timing-function: linear;
      animation-fill-mode: backwards;
      animation-timeline: --wordmark;
      animation-range: entry calc(5% + var(--index) * 8%) entry calc(60% + var(--index) * 10%);
    }
  }
}

@keyframes stand {
  from {
    transform: translateY(100%);
  }
}
</style>
