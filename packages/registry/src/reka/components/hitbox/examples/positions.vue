<template>
  <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="all" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">all</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="top" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">top</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="bottom" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">bottom</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="start" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">start</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="end" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">end</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="vertical" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">vertical</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child position="horizontal" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">horizontal</p>
    </div>
  </div>
</template>
