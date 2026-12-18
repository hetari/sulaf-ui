import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";

import { DataGridSkeleton, DataGridSkeletonGrid } from ".";

describe("DataGridSkeleton", () => {
  it("tells screen readers that rows load, and hides the bars from them", () => {
    const wrapper = mount(DataGridSkeleton, {
      slots: { default: () => h(DataGridSkeletonGrid, { rowCount: 2, columnCount: 3 }) },
    });
    expect(wrapper.attributes("role")).toBe("status");
    expect(wrapper.text()).toBe("Loading rows");
    const grid = wrapper.find('[data-slot="data-grid-skeleton-grid"]');
    expect(grid.attributes("aria-hidden")).toBe("true");
    expect(grid.findAll('[data-slot="skeleton"]')).toHaveLength(9);
  });
});
