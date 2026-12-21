import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, ref } from "vue";

import {
  type CountryCode,
  PhoneInput,
  PhoneInputClear,
  PhoneInputCountrySelect,
  PhoneInputField,
  parsePhone,
} from ".";
import { detectCountryFromPhoneInput, formatPhoneNumber, normalizePhoneWithCountry } from "./utils";

function render() {
  const value = ref("");
  const country = ref<CountryCode>("US");
  const wrapper = mount(
    defineComponent({
      components: { PhoneInput, PhoneInputClear, PhoneInputField },
      setup: () => ({ value, country }),
      template: `<PhoneInput v-model="value" v-model:country="country">
        <PhoneInputField />
        <PhoneInputClear />
      </PhoneInput>`,
    }),
  );
  return { wrapper, value, country };
}

describe("PhoneInput", () => {
  it("formats while typing and drops letters", async () => {
    const { wrapper, value } = render();
    const input = wrapper.get("input");
    await input.setValue("4155552671");
    expect(value.value).toBe("(415) 555-2671");
    await input.setValue("(415) 555-2671a");
    expect(input.element.value).toBe("(415) 555-2671");
  });

  it("changes the country only for a number with a calling code", async () => {
    const { wrapper, country } = render();
    await wrapper.get("input").setValue("4155552671");
    expect(country.value).toBe("US");
    await wrapper.get("input").setValue("+442071838750");
    await flushPromises();
    expect(country.value).toBe("GB");
  });

  it("empties the value with the clear button", async () => {
    const { wrapper, value } = render();
    await wrapper.get("input").setValue("415");
    await wrapper.get('[data-slot="phone-input-clear"]').trigger("click");
    expect(value.value).toBeUndefined();
    expect(wrapper.find('[data-slot="phone-input-clear"]').exists()).toBe(false);
  });
});

describe("PhoneInput animation", () => {
  async function openList(disableAnimation: boolean) {
    const wrapper = mount(
      defineComponent({
        components: { PhoneInput, PhoneInputClear, PhoneInputCountrySelect },
        setup: () => ({ disableAnimation }),
        template: `<PhoneInput model-value="415" :disable-animation="disableAnimation">
          <PhoneInputCountrySelect default-open />
          <PhoneInputClear />
        </PhoneInput>`,
      }),
      { attachTo: document.body },
    );
    await flushPromises();
    const list = document.querySelector('[data-slot="phone-input-country-content"]')!;
    const classes = [...list.classList];
    const chevron = [...wrapper.get('[data-slot="phone-input-country-select"] svg').classes()];
    // The flag and the clear button.
    const transitions = wrapper
      .findAllComponents({ name: "transition" })
      .map((item) => item.props());
    wrapper.unmount();
    return { list: classes, chevron, transitions };
  }

  it("turns all animation off with `disableAnimation`", async () => {
    const { list, chevron, transitions } = await openList(true);
    expect(list).toContain("animate-none!");
    expect(chevron).not.toContain("motion-safe:transition-transform");
    expect(transitions.map((item) => item.css)).toEqual([false, false]);
  });

  it("only fades for reduced motion", async () => {
    const { list, chevron, transitions } = await openList(false);
    expect(chevron).toContain("motion-safe:transition-transform");
    expect(transitions).toHaveLength(2);
    for (const item of transitions) {
      expect(item.css).toBe(true);
      const moves = `${item.enterFromClass} ${item.leaveToClass}`
        .split(" ")
        .filter((name) => name !== "opacity-0");
      expect(moves.every((name) => name.startsWith("motion-safe:"))).toBe(true);
    }
    expect(list).not.toContain("animate-none!");
    expect(list).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(list).toContain("motion-reduce:[--tw-enter-translate-y:0]!");
  });
});

describe("phone utils", () => {
  it("keeps a national number that starts with the calling code", () => {
    expect(normalizePhoneWithCountry("9123456789", "IN")).toBe("9123456789");
  });

  it("keeps the calling code of a foreign number in national format", () => {
    const phone = parsePhone("+442071838750", "US");
    expect(formatPhoneNumber(phone, "US", "national")).toBe("+44 20 7183 8750");
  });

  it("ignores a country that is not in the list", () => {
    expect(detectCountryFromPhoneInput("+442071838750", [{ code: "US" }])).toBeNull();
  });
});
