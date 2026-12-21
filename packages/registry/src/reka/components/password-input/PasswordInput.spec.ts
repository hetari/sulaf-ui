import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { PasswordInput } from ".";

describe("PasswordInput", () => {
  it("hides the password at start", () => {
    const wrapper = mount(PasswordInput);
    const input = wrapper.get("input");
    expect(input.attributes("type")).toBe("password");
    expect(input.attributes("autocomplete")).toBe("current-password");
  });

  it("shows and hides the password with the button", async () => {
    const wrapper = mount(PasswordInput);
    const button = wrapper.get("button");
    expect(button.attributes("type")).toBe("button");
    await button.trigger("click");
    expect(wrapper.get("input").attributes("type")).toBe("text");
    expect(button.attributes("aria-pressed")).toBe("true");
    expect(button.attributes("aria-label")).toBe("Show password");
    await button.trigger("click");
    expect(wrapper.get("input").attributes("type")).toBe("password");
    expect(wrapper.emitted("update:visible")).toEqual([[true], [false]]);
  });

  it("hides the password when its form is sent", async () => {
    const wrapper = mount(
      { components: { PasswordInput }, template: `<form @submit.prevent><PasswordInput /></form>` },
      { attachTo: document.body },
    );
    await wrapper.get("button").trigger("click");
    await wrapper.get("form").trigger("submit");
    expect(wrapper.get("input").attributes("type")).toBe("password");
    wrapper.unmount();
  });

  it("follows the visible prop", () => {
    const wrapper = mount(PasswordInput, { props: { visible: true } });
    expect(wrapper.get("input").attributes("type")).toBe("text");
  });

  it("keeps the value when the password is shown", async () => {
    const wrapper = mount(PasswordInput);
    await wrapper.get("input").setValue("secret");
    await wrapper.get("button").trigger("click");
    expect(wrapper.get("input").element.value).toBe("secret");
    expect(wrapper.emitted("update:modelValue")).toEqual([["secret"]]);
  });

  it("puts attributes and listeners on the input", async () => {
    let focused = 0;
    const wrapper = mount(PasswordInput, {
      attrs: { name: "password", required: true, onFocus: () => focused++ },
      props: { id: "pw" },
    });
    const input = wrapper.get("input");
    expect(input.attributes("name")).toBe("password");
    expect(input.attributes("required")).toBeDefined();
    expect(input.attributes("id")).toBe("pw");
    expect(wrapper.get("button").attributes("aria-controls")).toBe("pw");
    await input.trigger("focus");
    expect(focused).toBe(1);
  });

  it("blocks the input and the button when disabled", () => {
    const wrapper = mount(PasswordInput, { props: { disabled: true } });
    expect(wrapper.get("input").attributes("disabled")).toBeDefined();
    expect(wrapper.get("button").attributes("disabled")).toBeDefined();
  });
});
