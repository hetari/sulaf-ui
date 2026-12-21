import { isClient, tryOnMounted, tryOnScopeDispose } from "@vueuse/core";
import { computed, nextTick, ref, shallowReactive, watch } from "vue";
import type { Slot } from "vue";

import type { FloatingPanelProps, FloatingPanelState } from "./types";

type Field = keyof FloatingPanelState;
type Notify = <K extends Field>(name: K, value: NonNullable<FloatingPanelState[K]>) => void;

const FIELDS: Field[] = ["open", "position", "size", "stage"];

/** A panel with `persist`. It is kept here, so it can outlive the page that wrote it. */
export interface PersistedFloatingPanel {
  readonly key: string;
  readonly state: FloatingPanelState;
  /** Root props of the last `FloatingPanel` with this key. */
  props: Readonly<FloatingPanelProps>;
  /** What the last `FloatingPanelContent` got. The outlet renders it. */
  content?: { bindings: Record<string, unknown>; slot?: Slot };
  /** The trigger used last. It takes the focus back on close. */
  trigger?: HTMLElement;
  /** The mounted `FloatingPanel` that writes this panel, if any. */
  owner?: symbol;
  notify: Notify;
  set: Notify;
  /** Forgets the panel when nothing can show or reopen it. */
  release: () => void;
}

// Module memory only: a refresh clears it. Only the client writes here, so requests on the
// server never share a panel.
export const persistedPanels = shallowReactive(new Map<string, PersistedFloatingPanel>());
/** Number of mounted `FloatingPanelOutlet`s. */
export const outletCount = ref(0);

function createPanel(key: string, props: Readonly<FloatingPanelProps>) {
  const panel: PersistedFloatingPanel = shallowReactive({
    key,
    props,
    state: shallowReactive<FloatingPanelState>({
      open: props.open ?? props.defaultOpen ?? false,
      position: props.position,
      size: props.size,
      stage: props.stage,
    }),
    notify: () => {},
    set: (name, value) => {
      panel.state[name] = value;
      // Does nothing after the owner unmounts: Vue drops the events of an unmounted component.
      panel.notify(name, value);
    },
    release: () => {
      if (panel.owner || persistedPanels.get(key) !== panel) return;
      if (!panel.state.open || !outletCount.value) persistedPanels.delete(key);
    },
  });
  return panel;
}

/** Links a `FloatingPanel` to the kept panel of its `persist` key. */
export function usePersistedFloatingPanel(props: Readonly<FloatingPanelProps>, notify: Notify) {
  const key = props.persist;
  if (!key) return;

  const found = persistedPanels.get(key);
  const panel = found ?? createPanel(key, props);
  const owner = Symbol(key);
  panel.owner = owner;
  panel.props = props;
  panel.notify = notify;
  if (isClient) persistedPanels.set(key, panel);

  for (const name of FIELDS) {
    watch(
      () => props[name],
      (value) => {
        if (value !== undefined) Object.assign(panel.state, { [name]: value });
      },
    );
  }

  const mounted = ref(false);
  tryOnMounted(() => {
    mounted.value = true;
    // The kept panel wins over the new page, so its `v-model` values catch up.
    if (found) {
      for (const name of FIELDS) {
        const value = panel.state[name];
        if (value !== undefined) notify(name, value);
      }
    }
    if (import.meta.env.DEV) {
      // The outlet can mount after the page.
      void nextTick(() => {
        if (!outletCount.value) {
          console.warn(
            `[floating-panel] \`persist="${key}"\` needs a <FloatingPanelOutlet /> in your app root. The panel renders in place.`,
          );
        }
      });
    }
  });

  tryOnScopeDispose(() => {
    // Another page can take the key before this one unmounts.
    if (panel.owner !== owner) return;
    panel.owner = undefined;
    panel.release();
  });

  /** `v-model` value that lives in the kept panel. */
  const model = <K extends Field>(name: K) =>
    computed({
      get: () => panel.state[name],
      set: (value) => panel.set(name, value!),
    });

  /** No outlet: the panel renders where it is written, and does not persist. */
  const inPlace = computed(() => mounted.value && !outletCount.value);

  return { panel, owner, model, inPlace };
}
