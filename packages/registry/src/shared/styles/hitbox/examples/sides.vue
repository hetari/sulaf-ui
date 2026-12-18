<template>
  <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-debug" aria-label="All sides" />
      <p class="text-sm text-muted-foreground">hitbox</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-x hitbox-debug" aria-label="Start and end" />
      <p class="text-sm text-muted-foreground">hitbox-x</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-y hitbox-debug" aria-label="Top and bottom" />
      <p class="text-sm text-muted-foreground">hitbox-y</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-t hitbox-debug" aria-label="Top" />
      <p class="text-sm text-muted-foreground">hitbox-t</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-b hitbox-debug" aria-label="Bottom" />
      <p class="text-sm text-muted-foreground">hitbox-b</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-s hitbox-debug" aria-label="Start" />
      <p class="text-sm text-muted-foreground">hitbox-s</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Checkbox class="hitbox hitbox-e hitbox-debug" aria-label="End" />
      <p class="text-sm text-muted-foreground">hitbox-e</p>
    </div>
  </div>
</template>
