import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import {
  CircularProgress,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressValueText,
} from ".";

function render(props: { modelValue?: number | null; max?: number }) {
  return mount({
    components: {
      CircularProgress,
      CircularProgressIndicator,
      CircularProgressRange,
      CircularProgressValueText,
    },
    setup: () => ({ props }),
    template: `<CircularProgress v-bind="props">
      <CircularProgressIndicator><CircularProgressRange /></CircularProgressIndicator>
      <CircularProgressValueText />
    </CircularProgress>`,
  });
}

describe("CircularProgress", () => {
  it("scales the ring and the text to max", () => {
    const wrapper = render({ modelValue: 50, max: 200 });
    expect(wrapper.find("circle").attributes("stroke-dashoffset")).toBe("75");
    expect(wrapper.text()).toBe("25%");
  });

  it("has no value while indeterminate", () => {
    const wrapper = render({ modelValue: null });
    expect(wrapper.attributes("data-state")).toBe("indeterminate");
    expect(wrapper.attributes("aria-valuenow")).toBeUndefined();
    expect(wrapper.text()).toBe("");
  });
});
