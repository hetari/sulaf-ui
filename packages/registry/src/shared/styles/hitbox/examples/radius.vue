<template>
  <div class="flex items-center gap-8">
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-debug" aria-label="Inherited radius" />
      <p class="text-sm text-muted-foreground">Inherited</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-debug after:rounded-none" aria-label="No radius" />
      <p class="text-sm text-muted-foreground">after:rounded-none</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-debug after:rounded-full" aria-label="Full radius" />
      <p class="text-sm text-muted-foreground">after:rounded-full</p>
    </div>
  </div>
</template>
