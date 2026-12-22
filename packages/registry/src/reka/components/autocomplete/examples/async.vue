<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { refDebounced, useFetch, useTimeoutFn } from "@vueuse/core";
import { computed, ref, watch } from "vue";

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
  placeholder: "Search users by name…",
  ariaLabel: "User",
  loadingText: "Searching for users…",
  emptyText: "No users found.",
  errorText: "Couldn’t load users. Check your connection and try again.",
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

// Shows after 300 ms, so a fast answer flashes nothing, and then stays for at least 500 ms.
const showLoading = ref(false);
let shownAt = 0;
watch(
  isFetching,
  (fetching, _, onCleanup) => {
    if (fetching === showLoading.value) return;
    const { stop } = useTimeoutFn(
      () => {
        showLoading.value = fetching;
        shownAt = Date.now();
      },
      fetching ? 300 : Math.max(0, 500 - (Date.now() - shownAt)),
    );
    onCleanup(stop);
  },
  { immediate: true },
);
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

      <AutocompleteContent :aria-busy="isFetching">
        <AutocompleteEmpty v-if="!isFetching && !showLoading">
          {{ error ? props.errorText : props.emptyText }}
        </AutocompleteEmpty>
        <!-- The old results stay while the new ones load. -->
        <AutocompleteList>
          <AutocompleteItem v-for="item in data?.users" :key="item.id" :value="item">
            <div class="flex flex-col">
              <span>{{ item.firstName }}</span>
              <span class="text-xs text-muted-foreground">@{{ item.username }}</span>
            </div>
          </AutocompleteItem>
        </AutocompleteList>
        <!-- Below the list, so that no result moves. -->
        <AutocompleteLoading v-if="showLoading">{{ props.loadingText }}</AutocompleteLoading>
      </AutocompleteContent>
    </Autocomplete>

    <p v-if="user" class="text-sm text-muted-foreground">
      Selected: <span class="font-medium text-foreground">{{ user.firstName }}</span>
    </p>
  </div>
</template>
