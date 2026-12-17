<template>
  <div class="flex items-center gap-8">
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child size="sm" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">sm</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child size="default" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">default</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child size="lg" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">lg</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child size="24px" debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">24px</p>
    </div>
  </div>
</template>
