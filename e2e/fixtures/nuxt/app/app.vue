<script setup lang="ts">
import { BorderBeam } from "@/components/border-beam";
import { GitHubStars, GitHubStarsNumber } from "@/components/github-stars";
</script>

<template>
  <div class="p-8">
    <BorderBeam class="inline-block rounded-lg p-4">
      <GitHubStars :value="1234">
        <GitHubStarsNumber />
      </GitHubStars>
    </BorderBeam>
  </div>
</template>
