import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { applyMask, getUnmaskedValue } from "./mask";
import MaskInput from "./MaskInput.vue";
import { MASK_PATTERNS } from "./patterns";
import type { MaskPatternKey } from "./types";

function format(key: MaskPatternKey, input: string) {
  const { pattern, transform } = MASK_PATTERNS[key];
  const unmasked = getUnmaskedValue({ value: input, transform });
  return { masked: applyMask({ value: unmasked, pattern, mask: key }), unmasked };
}

describe("presets", () => {
  it.each([
    ["phone", "5551234567", "(555) 123-4567"],
    ["ssn", "123456789", "123-45-6789"],
    ["date", "12252023", "12/25/2023"],
    ["time", "1430", "14:30"],
    ["creditCard", "4111111111111111", "4111 1111 1111 1111"],
    ["creditCardExpiry", "1225", "12/25"],
    ["zipCodeExtended", "123456789", "12345-6789"],
    ["licensePlate", "abc123", "ABC-123"],
    ["macAddress", "001b44113ab7", "00:1B:44:11:3A:B7"],
    ["isbn", "9780123456789", "978-0-123-45678-9"],
    ["ein", "123456789", "12-3456789"],
    ["canadianPostalCode", "k1a0b1", "K1A 0B1"],
  ] as const)("%s formats %s", (key, input, expected) => {
    expect(format(key, input).masked).toBe(expected);
  });

  it("formats a currency and a percentage", () => {
    // The mask runs while typing, so it keeps the digits typed and adds no trailing zero.
    expect(format("currency", "1234.5").masked).toBe("$1,234.5");
    expect(format("currency", "1234.50").masked).toBe("$1,234.50");
    expect(format("percentage", "12.345").masked).toBe("12.34%");
  });

  it("drops characters the mask does not allow", () => {
    expect(format("phone", "5a5b5").unmasked).toBe("555");
  });

  it("checks a card number with the Luhn rule", () => {
    expect(MASK_PATTERNS.creditCard.validate?.("4111111111111111")).toBe(true);
    expect(MASK_PATTERNS.creditCard.validate?.("4111111111111112")).toBe(false);
  });

  it("checks a date", () => {
    const year = new Date().getFullYear();
    expect(MASK_PATTERNS.date.validate?.(`0615${year}`)).toBe(true);
    expect(MASK_PATTERNS.date.validate?.(`0230${year}`)).toBe(false);
  });

  it("checks an IPv4 address", () => {
    expect(MASK_PATTERNS.ipv4.validate?.("192.168.1.1")).toBe(true);
    expect(MASK_PATTERNS.ipv4.validate?.("192.168.1.256")).toBe(false);
  });

  it("checks the range of a percentage", () => {
    expect(MASK_PATTERNS.percentage.validate?.("50")).toBe(true);
    expect(MASK_PATTERNS.percentage.validate?.("150")).toBe(false);
    expect(MASK_PATTERNS.percentage.validate?.("150", { max: 200 })).toBe(true);
  });
});

describe("MaskInput", () => {
  it("masks what the user types and emits both values", async () => {
    const wrapper = mount(MaskInput, { props: { mask: "phone" }, attachTo: document.body });
    const input = wrapper.find("input");
    await input.setValue("5551234567");
    expect(wrapper.emitted("valueChange")?.at(-1)).toEqual(["(555) 123-4567", "5551234567"]);
    expect((input.element as HTMLInputElement).value).toBe("(555) 123-4567");
    wrapper.unmount();
  });

  it("shows the mask hint only while it has focus", async () => {
    const wrapper = mount(MaskInput, {
      props: { mask: "phone", placeholder: "Phone", maskPlaceholder: "(___) ___-____" },
    });
    const input = wrapper.find("input");
    expect(input.attributes("placeholder")).toBe("Phone");
    await input.trigger("focus");
    expect(input.attributes("placeholder")).toBe("(___) ___-____");
  });

  it("emits validate", async () => {
    const wrapper = mount(MaskInput, { props: { mask: "phone" } });
    await wrapper.find("input").setValue("5551234567");
    expect(wrapper.emitted("validate")?.at(-1)).toEqual([true, "5551234567"]);
  });
});
