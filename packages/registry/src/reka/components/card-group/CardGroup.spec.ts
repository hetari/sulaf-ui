import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent } from "vue";

import { CardGroup, CardGroupCard } from ".";

function render(props: Record<string, unknown> = {}) {
  return mount(
    defineComponent({
      components: { CardGroup },
      setup: () => ({ props, cards: ["b", "c"] }),
      template: `<CardGroup v-bind="props"><div>a</div><div v-for="card in cards" :key="card">{{ card }}</div></CardGroup>`,
    }),
  );
}

const layers = (wrapper: ReturnType<typeof render>) =>
  wrapper.findAll("[data-slot=card-group-item]");

describe("CardGroup", () => {
  it("puts each child on its own layer, centered on the middle one", () => {
    const wrapper = render();
    expect(layers(wrapper).map((layer) => layer.text())).toEqual(["a", "b", "c"]);
    // Read each property, because the order inside the `style` attribute is not fixed.
    const places = layers(wrapper).map((layer) => {
      const { style } = layer.element as HTMLElement;
      return [style.getPropertyValue("--offset"), style.zIndex];
    });
    expect(places).toEqual([
      ["-1", "0"],
      ["0", "1"],
      ["1", "2"],
    ]);
  });

  it("is isometric by default", () => {
    const root = render().get("[data-slot=card-group]");
    expect(root.attributes("data-variant")).toBe("isometric");
  });

  it.each([
    ["isometric", "rotateX("],
    ["fan", "[transform:rotate("],
    ["cascade", "[transform:translate("],
    ["stack", "[transform:translateY("],
    ["wallet", "[transform:translateY("],
  ])("places the layers for the %s variant", (variant, transform) => {
    const wrapper = render({ variant });
    expect(wrapper.get("[data-slot=card-group]").attributes("data-variant")).toBe(variant);
    for (const layer of layers(wrapper)) expect(layer.attributes("class")).toContain(transform);
  });

  it("spreads on hover and focus only with expandOnHover", () => {
    const spreads = "group-hover/card-group:";
    expect(layers(render())[0]!.attributes("class")).toContain(spreads);
    expect(render({ expandOnHover: false }).html()).not.toContain(spreads);
  });

  it("brings the clicked card to the top and keeps the order of the others", async () => {
    const wrapper = render();
    await layers(wrapper)[0]!.trigger("click");
    expect(layers(wrapper).map((layer) => (layer.element as HTMLElement).style.zIndex)).toEqual([
      "2",
      "0",
      "1",
    ]);
    expect(layers(wrapper)[0]!.attributes("aria-current")).toBe("true");
  });

  it("selects with the keyboard", async () => {
    const wrapper = render();
    await layers(wrapper)[1]!.trigger("keydown.enter");
    expect((layers(wrapper)[1]!.element as HTMLElement).style.zIndex).toBe("2");
  });

  it("ignores clicks without selectable", async () => {
    const wrapper = render({ selectable: false });
    await layers(wrapper)[0]!.trigger("click");
    expect((layers(wrapper)[0]!.element as HTMLElement).style.zIndex).toBe("0");
    expect(layers(wrapper)[0]!.attributes("tabindex")).toBeUndefined();
  });

  it("adds a pocket only for the wallet variant", () => {
    const pocket = "[data-slot=card-group-pocket]";
    expect(render({ variant: "wallet" }).find(pocket).exists()).toBe(true);
    expect(render().find(pocket).exists()).toBe(false);
  });

  it("marks the spread state", () => {
    const root = render({ expanded: true }).get("[data-slot=card-group]");
    expect(root.attributes("data-state")).toBe("expanded");
  });

  it("drops every transition with disableAnimation", () => {
    expect(render({ disableAnimation: true }).html()).not.toContain("transition");
  });

  it("gates every transition behind the motion setting", () => {
    const classes = render()
      .findAll("div")
      .flatMap((element) => element.classes())
      .filter((name) => name.includes("transition"));
    expect(classes.length).toBeGreaterThan(0);
    expect(classes.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });
});

describe("CardGroupCard", () => {
  it("is an opaque card by default", () => {
    const card = mount(CardGroupCard, { slots: { default: "Pro plan" } });
    expect(card.attributes("data-slot")).toBe("card-group-card");
    expect(card.classes()).toContain("bg-card");
    expect(card.classes()).not.toContain("bg-linear-to-br");
    expect(card.text()).toBe("Pro plan");
  });

  it("tints the card over its opaque fill", () => {
    const card = mount(CardGroupCard, { props: { tone: "chart-3" } });
    expect(card.classes()).toEqual(
      expect.arrayContaining(["bg-card", "border-chart-3/40", "from-chart-3/30"]),
    );
  });

  it("renders as another element and merges class", () => {
    const card = mount(CardGroupCard, { props: { as: "article", class: "p-6" } });
    expect(card.element.tagName).toBe("ARTICLE");
    expect(card.classes()).toContain("p-6");
    expect(card.classes()).not.toContain("p-4");
  });
});
