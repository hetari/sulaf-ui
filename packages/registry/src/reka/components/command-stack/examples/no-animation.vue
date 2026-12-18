<script setup lang="ts">
import {
  BookOpen,
  FolderKanban,
  LifeBuoy,
  MessageSquare,
  Plus,
  UserPlus,
  Users,
} from "@lucide/vue";
import type { CommandStackProps } from "@sulaf/registry/reka/components/command-stack";

const props = withDefaults(defineProps<CommandStackProps>(), {
  disableAnimation: true,
  highlightOnHover: true,
  showBreadcrumb: false,
});

const projects = ["Marketing Website", "Mobile App", "Design System", "Billing Service"];
const teams = ["Design", "Engineering", "Product", "Customer Success"];
</script>

<template>
  <CommandStack v-bind="props" class="w-full max-w-md rounded-2xl border shadow-lg">
    <CommandStackBreadcrumb />
    <CommandStackInput placeholder="What do you need?" />
    <CommandStackList>
      <CommandStackEmpty />
      <CommandStackPage value="root" label="Home">
        <CommandStackGroup heading="Projects">
          <CommandStackItem page="projects">
            <FolderKanban />
            Search projects...
            <CommandStackShortcut>P</CommandStackShortcut>
          </CommandStackItem>
          <CommandStackItem value="new-project">
            <Plus />
            Create new project...
          </CommandStackItem>
        </CommandStackGroup>
        <CommandStackGroup heading="Teams">
          <CommandStackItem page="teams">
            <Users />
            Search teams...
            <CommandStackShortcut>T</CommandStackShortcut>
          </CommandStackItem>
          <CommandStackItem value="invite">
            <UserPlus />
            Invite teammates...
          </CommandStackItem>
        </CommandStackGroup>
        <CommandStackGroup heading="Help">
          <CommandStackItem value="docs">
            <BookOpen />
            Documentation
          </CommandStackItem>
          <CommandStackItem value="feedback">
            <MessageSquare />
            Send feedback...
          </CommandStackItem>
          <CommandStackItem value="support">
            <LifeBuoy />
            Contact support
          </CommandStackItem>
        </CommandStackGroup>
      </CommandStackPage>
      <CommandStackPage value="projects" label="Projects" placeholder="Search projects...">
        <CommandStackItem v-for="project in projects" :key="project" :value="project">
          <FolderKanban />
          {{ project }}
        </CommandStackItem>
      </CommandStackPage>
      <CommandStackPage value="teams" label="Teams" placeholder="Search teams...">
        <CommandStackItem v-for="team in teams" :key="team" :value="team">
          <Users />
          {{ team }}
        </CommandStackItem>
      </CommandStackPage>
    </CommandStackList>
  </CommandStack>
</template>
