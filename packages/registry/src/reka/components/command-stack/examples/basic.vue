<script setup lang="ts">
import type { CommandStackProps } from "@sulaf/registry/reka/components/command-stack";

const props = defineProps<CommandStackProps>();
</script>

<template>
  <CommandStack v-bind="props" class="w-80 rounded-lg border shadow-md">
    <CommandStackBreadcrumb />
    <CommandStackInput placeholder="Search..." />
    <CommandStackList>
      <CommandStackEmpty />
      <CommandStackPage value="root">
        <CommandStackGroup heading="Go to">
          <CommandStackItem page="projects">Projects</CommandStackItem>
          <CommandStackItem page="team">Team</CommandStackItem>
        </CommandStackGroup>
        <CommandStackSeparator />
        <CommandStackGroup heading="Actions">
          <CommandStackItem value="new-project">
            New project
            <CommandStackShortcut>⌘N</CommandStackShortcut>
          </CommandStackItem>
          <CommandStackItem value="invite">
            Invite member
            <CommandStackShortcut>⌘I</CommandStackShortcut>
          </CommandStackItem>
        </CommandStackGroup>
      </CommandStackPage>
      <CommandStackPage value="projects" label="Projects" placeholder="Search projects...">
        <CommandStackItem value="Website">Website</CommandStackItem>
        <CommandStackItem value="Mobile app">Mobile app</CommandStackItem>
        <CommandStackItem value="Docs">Docs</CommandStackItem>
      </CommandStackPage>
      <CommandStackPage value="team" label="Team" placeholder="Search members...">
        <CommandStackItem value="Ada">Ada Lovelace</CommandStackItem>
        <CommandStackItem value="Grace">Grace Hopper</CommandStackItem>
      </CommandStackPage>
    </CommandStackList>
  </CommandStack>
</template>
