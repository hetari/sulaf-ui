<template>
  <div class="@container w-full max-w-md text-center">
    <p
      class="text-[clamp(1.75rem,11cqi,3rem)] leading-[1.15] font-semibold tracking-tight text-balance"
    >
      Fit the meetings
      <InlineMedia v-slot="{ item }" :items="['📅', '💬', '📞']" variant="tile" transition="slide">
        {{ item }} </InlineMedia
      >, the coffees
      <InlineMedia v-slot="{ item }" :items="['☕', '🍵', '🥐']" variant="tile" transition="flip">
        {{ item }}
      </InlineMedia>
      and the deep work
      <InlineMedia variant="tile">🎧</InlineMedia>
      into one week.
    </p>
  </div>
</template>
