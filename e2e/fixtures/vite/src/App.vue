<script setup lang="ts">
import { ref } from "vue";

import { BorderBeam } from "@/components/border-beam";
import { ColorPicker } from "@/components/color-picker";
import { GitHubStars, GitHubStarsNumber } from "@/components/github-stars";
import { useIsMac } from "@/composables/use-is-mac/useIsMac";

const isMac = useIsMac();
const color = ref("#38bdf8");
</script>

<template>
  <div class="p-8">
    <p>{{ isMac ? "⌘K" : "Ctrl K" }}</p>
    <ColorPicker v-model="color" />
    <BorderBeam class="inline-block rounded-lg p-4">
      <GitHubStars :value="1234">
        <GitHubStarsNumber />
      </GitHubStars>
    </BorderBeam>
  </div>
</template>
