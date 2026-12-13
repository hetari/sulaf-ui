<script setup lang="ts">
import { BorderBeam } from "@/components/border-beam";
import { GitHubStars, GitHubStarsNumber } from "@/components/github-stars";
import { useIsMac } from "@/composables/use-is-mac/useIsMac";

const isMac = useIsMac();
</script>

<template>
  <div class="p-8">
    <p>{{ isMac ? "⌘K" : "Ctrl K" }}</p>
    <BorderBeam class="inline-block rounded-lg p-4">
      <GitHubStars :value="1234">
        <GitHubStarsNumber />
      </GitHubStars>
    </BorderBeam>
  </div>
</template>
