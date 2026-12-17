<template>
  <div class="flex items-center gap-8">
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child :debug="false">
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">debug=false</p>
    </div>
    <div class="flex flex-col items-center gap-4">
      <Hitbox as-child debug>
        <Checkbox />
      </Hitbox>
      <p class="text-sm text-muted-foreground">debug=true</p>
    </div>
  </div>
</template>
