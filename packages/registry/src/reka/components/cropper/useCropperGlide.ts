import { refAutoReset } from "@vueuse/core";
import { computed, nextTick, ref, shallowRef, watch } from "vue";
import type { Ref } from "vue";

import { shortestTurn } from "./geometry";
import type { Flip, Point, Rect, Size } from "./types";

type View = {
  natural: Ref<Size>;
  rotation: Ref<number>;
  flip: Ref<Flip>;
  crop: Ref<Rect>;
  offset: Ref<Point>;
  imageSize: Ref<Size>;
  dragging: Ref<boolean>;
};

/** A turn of at least this many degrees is a jump, such as a button that adds 90. */
const JUMP_DEGREES = 45;

/**
 * Tells a jump (a flip, a quarter turn, a reset) from a change that follows the user.
 * Only a jump glides: a drag, the wheel or a key would lag behind.
 */
export function useCropperGlide(view: View) {
  // A little longer than the CSS transition, so that it does not cut the end.
  const gliding = refAutoReset(false, 350);
  // Rotation that keeps counting, so that 270 to 0 turns by 90 and not back by 270.
  const angle = ref(view.rotation.value);
  const startSize = shallowRef(view.imageSize.value);

  const read = () => ({
    natural: view.natural.value,
    rotation: view.rotation.value,
    flip: view.flip.value,
    imageSize: view.imageSize.value,
  });
  let last = read();
  let forced = false;

  watch(
    () =>
      JSON.stringify([
        view.rotation.value,
        view.flip.value,
        view.crop.value,
        view.offset.value,
        view.imageSize.value,
      ]),
    () => {
      const next = read();
      const turn = shortestTurn(last.rotation, next.rotation);
      const flipped =
        next.flip.horizontal !== last.flip.horizontal || next.flip.vertical !== last.flip.vertical;
      const jumped = forced || flipped || Math.abs(turn) >= JUMP_DEGREES;
      if (jumped && !view.dragging.value && next.natural === last.natural) {
        if (!gliding.value) startSize.value = last.imageSize;
        gliding.value = true;
      } else if (gliding.value) {
        gliding.value = false;
      }
      angle.value += turn;
      last = next;
    },
  );

  return {
    gliding,
    angle,
    /** Stays the same during a glide. A scale makes up the rest, so nothing is laid out again. */
    layoutSize: computed(() => (gliding.value ? startSize.value : view.imageSize.value)),
    /** Makes the changes of this tick glide. Call it after them, so that `nextTick` waits. */
    afterChange() {
      forced = true;
      void nextTick(() => (forced = false));
    },
  };
}
