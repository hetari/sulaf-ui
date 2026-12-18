import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h, nextTick } from "vue";

import Cropper from "./Cropper.vue";
import CropperFile from "./CropperFile.vue";
import CropperSelection from "./CropperSelection.vue";
import { constrainRect, resizeRect, shortestTurn } from "./geometry";

const bounds = { x: 0, y: 0, width: 400, height: 200 };
const limits = { minWidth: 40, minHeight: 40, maxWidth: Infinity, maxHeight: Infinity };
const rect = { x: 100, y: 50, width: 100, height: 100 };

describe("Cropper geometry", () => {
  it("keeps the opposite corner still", () => {
    expect(resizeRect(rect, "top-left", { x: 80, y: 30 }, bounds, limits)).toEqual({
      x: 80,
      y: 30,
      width: 120,
      height: 120,
    });
  });

  it("keeps the ratio and stays in the bounds", () => {
    const square = { ...limits, aspectRatio: 1 };
    expect(resizeRect(rect, "bottom-right", { x: 390, y: 150 }, bounds, square)).toEqual({
      x: 100,
      y: 50,
      width: 150,
      height: 150,
    });
  });

  it("moves a rect back inside", () => {
    expect(constrainRect({ ...rect, x: 390 }, bounds, limits).x).toBe(300);
  });

  it("turns the short way around", () => {
    expect(shortestTurn(270, 0)).toBe(90);
    expect(shortestTurn(0, 270)).toBe(-90);
    expect(shortestTurn(350, 10)).toBe(20);
    expect(shortestTurn(0, 720)).toBe(0);
  });
});

describe("Cropper motion", () => {
  async function flipped(disableAnimation: boolean) {
    const wrapper = mount(Cropper, {
      props: { disableAnimation },
      slots: { default: () => h(CropperFile, { src: "/photo.jpg" }) },
    });
    await wrapper.setProps({ flip: { horizontal: true, vertical: false } });
    return wrapper.get('[data-slot="cropper-file"]').classes();
  }

  it("animates a flip only for users who allow motion", async () => {
    const classes = await flipped(false);
    expect(classes).toContain("motion-safe:transition-transform");
    expect(classes).not.toContain("transition-transform");
  });

  it("does not animate with `disableAnimation`", async () => {
    expect(await flipped(true)).not.toContain("motion-safe:transition-transform");
  });

  const glides = (wrapper: ReturnType<typeof mountCropper>) =>
    wrapper
      .get('[data-slot="cropper-file"]')
      .classes()
      .includes("motion-safe:transition-transform");

  function mountCropper() {
    return mount(Cropper, {
      slots: { default: () => [h(CropperFile, { src: "/photo.jpg" }), h(CropperSelection)] },
    });
  }

  it("glides on a quarter turn, but not on a turn that follows the user", async () => {
    const wrapper = mountCropper();
    await wrapper.setProps({ rotation: 15 });
    expect(glides(wrapper)).toBe(false);
    await wrapper.setProps({ rotation: 105 });
    expect(glides(wrapper)).toBe(true);
    await wrapper.setProps({ rotation: 106 });
    expect(glides(wrapper)).toBe(false);
  });

  it("moves the crop area together with the image on a reset", async () => {
    const wrapper = mountCropper();
    wrapper.vm.cropper.rotateBy(10);
    await nextTick();
    expect(glides(wrapper)).toBe(false);
    wrapper.vm.cropper.reset();
    await nextTick();
    expect(glides(wrapper)).toBe(true);
    expect(wrapper.get('[data-slot="cropper-selection"]').classes()).toContain(
      "motion-safe:transition-[left,top,width,height]",
    );
  });
});
