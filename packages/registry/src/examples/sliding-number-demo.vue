<script setup lang="ts">
import { SlidingNumber } from "../components/sliding-number";
</script>

<template>
  <SlidingNumber
    :number="3200"
    :from-number="0"
    pad-start
    thousand-separator=","
    class="font-medium tabular-nums"
  />
</template>
