<template>
  <div class="flex items-center gap-8">
    <div class="flex flex-col items-center gap-6">
      <Checkbox class="hitbox hitbox-sm hitbox-debug" aria-label="Small" />
      <p class="text-sm text-muted-foreground">hitbox-sm</p>
    </div>
    <div class="flex flex-col items-center gap-6">
      <Checkbox class="hitbox hitbox-debug" aria-label="Default" />
      <p class="text-sm text-muted-foreground">hitbox</p>
    </div>
    <div class="flex flex-col items-center gap-6">
      <Checkbox class="hitbox hitbox-lg hitbox-debug" aria-label="Large" />
      <p class="text-sm text-muted-foreground">hitbox-lg</p>
    </div>
    <div class="flex flex-col items-center gap-6">
      <Checkbox class="hitbox hitbox-size-[24px] hitbox-debug" aria-label="24 pixels" />
      <p class="text-sm text-muted-foreground">hitbox-size-[24px]</p>
    </div>
  </div>
</template>
