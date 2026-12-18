<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { refDebounced, useFetch } from "@vueuse/core";
import { computed, ref } from "vue";

type DemoProps = {
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  placeholder?: string;
  /** Accessible name of the input. */
  ariaLabel?: string;
  loadingText?: string;
  emptyText?: string;
  errorText?: string;
  disabled?: boolean;
  /**
   * Wait after the last key press before the request, in ms.
   * @preview min=0 max=1000 step=50
   */
  delay?: number;
};

const props = withDefaults(defineProps<DemoProps>(), {
  placeholder: "Search users by name...",
  ariaLabel: "User",
  loadingText: "Searching for users...",
  emptyText: "No users found.",
  errorText: "Could not load users.",
  disabled: false,
  delay: 300,
  disableAnimation: false,
});

type User = { id: number; firstName: string; username: string };

const searchTerm = ref("");
const user = ref<User>();
const displayName = (value?: User) => value?.firstName ?? "";
const query = refDebounced(searchTerm, () => props.delay);

// A new URL aborts the request that is still running.
const url = computed(
  () => `https://dummyjson.com/users/search?q=${encodeURIComponent(query.value)}`,
);
const { data, error, isFetching } = useFetch(url, { refetch: true }).json<{ users: User[] }>();
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3">
    <!-- The server filters, so Reka must not. `by` keeps the check mark across requests. -->
    <Autocomplete
      :disable-animation="props.disableAnimation"
      v-model="user"
      v-model:search-term="searchTerm"
      by="id"
      ignore-filter
      :disabled="props.disabled"
    >
      <AutocompleteControl>
        <SearchIcon class="ms-2 size-4 shrink-0 text-muted-foreground" />
        <AutocompleteInput
          :display-value="displayName"
          :placeholder="props.placeholder"
          :aria-label="props.ariaLabel"
        />
      </AutocompleteControl>

      <AutocompleteContent>
        <AutocompleteLoading v-if="isFetching">{{ props.loadingText }}</AutocompleteLoading>

        <template v-else>
          <AutocompleteEmpty>{{ error ? props.errorText : props.emptyText }}</AutocompleteEmpty>
          <AutocompleteList>
            <AutocompleteItem v-for="item in data?.users" :key="item.id" :value="item">
              <div class="flex flex-col">
                <span>{{ item.firstName }}</span>
                <span class="text-xs text-muted-foreground">@{{ item.username }}</span>
              </div>
            </AutocompleteItem>
          </AutocompleteList>
        </template>
      </AutocompleteContent>
    </Autocomplete>

    <p v-if="user" class="text-sm text-muted-foreground">
      Selected: <span class="font-medium text-foreground">{{ user.firstName }}</span>
    </p>
  </div>
</template>
