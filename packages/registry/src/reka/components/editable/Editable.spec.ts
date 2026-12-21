import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent } from "vue";

import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger,
} from ".";

enableAutoUnmount(afterEach);

function render(props: { disableAnimation?: boolean; startWithEditMode?: boolean } = {}) {
  const wrapper = mount(
    defineComponent({
      components: {
        Editable,
        EditableArea,
        EditableCancelTrigger,
        EditableEditTrigger,
        EditableInput,
        EditablePreview,
        EditableSubmitTrigger,
      },
      setup: () => ({ props }),
      template: `<Editable v-bind="props" default-value="Title" activation-mode="none" submit-mode="none">
        <EditableArea><EditablePreview /><EditableInput /></EditableArea>
        <EditableEditTrigger class="custom" />
        <EditableSubmitTrigger />
        <EditableCancelTrigger />
      </Editable>`,
    }),
    { attachTo: document.body },
  );
  const trigger = (name: string) => wrapper.get(`[data-slot="editable-${name}-trigger"]`);
  return { wrapper, trigger };
}

const ENTER = "motion-safe:animate-in";

describe("Editable animation", () => {
  it("plays nothing before the first switch", () => {
    const { trigger } = render();
    expect(trigger("edit").classes()).not.toContain(ENTER);

    const editing = render({ startWithEditMode: true });
    expect(editing.trigger("submit").classes()).not.toContain(ENTER);
  });

  it("animates the buttons that come in, in both directions", async () => {
    const { trigger } = render();

    await trigger("edit").trigger("click");
    expect(trigger("submit").attributes("hidden")).toBeUndefined();
    expect(trigger("submit").classes()).toContain(ENTER);
    expect(trigger("cancel").classes()).toContain(ENTER);

    await trigger("cancel").trigger("click");
    expect(trigger("edit").attributes("hidden")).toBeUndefined();
    expect(trigger("edit").classes()).toEqual(expect.arrayContaining([ENTER, "custom"]));
  });

  it("gates every motion class behind motion-safe", async () => {
    const { trigger } = render();
    await trigger("edit").trigger("click");

    const motion = trigger("submit")
      .classes()
      .filter((name) =>
        ["animat", "fade-", "zoom-", "blur-", "ease-"].some((part) => name.includes(part)),
      );
    expect(motion.length).toBeGreaterThan(0);
    expect(motion.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });

  it("adds no motion with disableAnimation", async () => {
    const { trigger } = render({ disableAnimation: true });
    await trigger("edit").trigger("click");
    expect(trigger("submit").classes()).not.toContain(ENTER);
  });
});
