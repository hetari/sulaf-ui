export type StoreArea = "stats" | "orders" | "products" | "upload" | "date";
export type View = "overview" | "orders" | "products" | "customers";

export type Order = { id: string; customer: string; items: string; total: number };
export type Column = "new" | "packing" | "shipped";
export type Orders = Record<string, Order[]>;

export const TITLES: Record<string, string> = {
  new: "New",
  packing: "Packing",
  shipped: "Shipped",
};

export const money = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
export const format = new Intl.NumberFormat("en-US", money);

/** The outline of a panel, which shows while the tour works in it. */
export const ringOf = (active: StoreArea | undefined, area: StoreArea) =>
  active === area ? "outline-foreground/35" : "outline-transparent";
