import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { CreditCard, cardNumberSchema, detectCardNetwork } from ".";
import { groupCardNumber } from "./number";

describe("CreditCard", () => {
  it("reads the network from the first digits", () => {
    expect(detectCardNetwork("4242 4242")).toBe("visa");
    expect(detectCardNetwork("5555")).toBe("mastercard");
    expect(detectCardNetwork("2221")).toBe("mastercard");
    expect(detectCardNetwork("3782")).toBe("amex");
    expect(detectCardNetwork("6011")).toBe("discover");
    expect(detectCardNetwork("6445")).toBe("discover");
    expect(detectCardNetwork("5")).toBeUndefined();
  });

  it("groups the number, pads it and masks it", () => {
    expect(groupCardNumber("4242-42")).toEqual(["4242", "42••", "••••", "••••"]);
    expect(groupCardNumber("378282246310005", "amex")).toEqual(["3782", "822463", "10005"]);
    expect(groupCardNumber("4242424242421234", "visa", true)).toEqual([
      "••••",
      "••••",
      "••••",
      "1234",
    ]);
  });

  it("accepts only numbers that pass the card check", () => {
    expect(cardNumberSchema.safeParse("4242 4242 4242 4242").success).toBe(true);
    expect(cardNumberSchema.safeParse("3782-822463-10005").success).toBe(true);
    expect(cardNumberSchema.safeParse("4242 4242 4242 4241").success).toBe(false);
    expect(cardNumberSchema.safeParse("4242").success).toBe(false);
  });

  it("renders as the element you ask for", () => {
    expect(mount(CreditCard, { props: { as: "li" } }).element.tagName).toBe("LI");
  });

  it("takes the colors of its network, or of the theme", async () => {
    const wrapper = mount(CreditCard, { props: { number: "4242" } });
    const front = wrapper.get("[data-slot=credit-card-front]");
    expect(front.classes()).toContain("bg-[#1434cb]");
    await wrapper.setProps({ number: "3782" });
    expect(front.classes()).toContain("bg-[#006fcf]");
    expect(wrapper.get("[role=img]").attributes("aria-label")).toBe("American Express");
    await wrapper.setProps({ variant: "theme" });
    expect(front.classes()).toContain("bg-primary");
    expect(front.classes()).not.toContain("bg-[#006fcf]");
  });

  it("turns over with its button, and hides the face that is away", async () => {
    const wrapper = mount(CreditCard, { props: { flippable: true } });
    const back = wrapper.get("[data-slot=credit-card-back]");
    expect(back.attributes("aria-hidden")).toBe("true");
    await wrapper.get("button").trigger("click");
    expect(wrapper.attributes("data-state")).toBe("back");
    expect(back.attributes("aria-hidden")).toBeUndefined();
    expect(wrapper.emitted("update:flipped")).toEqual([[true]]);
  });

  it("has no button without flippable", () => {
    expect(mount(CreditCard).find("button").exists()).toBe(false);
  });

  it("does not turn with a transition with disableAnimation", () => {
    const wrapper = mount(CreditCard, { props: { disableAnimation: true } });
    expect(wrapper.html()).not.toContain("transition-transform");
    expect(wrapper.html()).not.toContain("transition-[background-color");
  });

  it("only turns in 3D when motion is welcome", () => {
    const classes = mount(CreditCard)
      .findAll("div")
      .flatMap((element) => element.classes())
      .filter((name) => name.includes("rotate-y-180"));
    expect(classes.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });
});
