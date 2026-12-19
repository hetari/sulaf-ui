import type { StrokeOptions } from "perfect-freehand";
import type { ComputedRef, InjectionKey } from "vue";
import { inject, provide } from "vue";

export type SignaturePadContext = {
  paths: ComputedRef<string[]>;
  /** False when the pad is disabled or read only. */
  editable: ComputedRef<boolean>;
  disabled: ComputedRef<boolean>;
  penColor: ComputedRef<string | undefined>;
  stroke: ComputedRef<StrokeOptions>;
  setCanvas: (element: Element | undefined) => void;
  start: () => void;
  add: (path: string) => void;
  undo: () => void;
  clear: () => void;
};

const key: InjectionKey<SignaturePadContext> = Symbol("SignaturePad");

export const provideSignaturePadContext = (context: SignaturePadContext) => provide(key, context);

export function useSignaturePadContext() {
  const context = inject(key);
  if (!context) throw new Error("This part must be inside <SignaturePad>.");
  return context;
}
