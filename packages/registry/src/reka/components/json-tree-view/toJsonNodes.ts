import type { JsonNode, JsonNodeType, JsonPreviewOptions, JsonPreviewPart } from "./types";

type Options = Required<JsonPreviewOptions>;

const MAX_DEPTH = 20;

/** The type of any value, more exact than `typeof`. */
export function jsonTypeOf(value: unknown): JsonNodeType {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (value instanceof Error) return "error";
  if (value instanceof Date) return "date";
  if (value instanceof RegExp) return "regex";
  if (value instanceof Map) return "map";
  if (value instanceof Set) return "set";
  if (value instanceof WeakMap) return "weakmap";
  if (value instanceof WeakSet) return "weakset";
  if (ArrayBuffer.isView(value) && !(value instanceof DataView)) return "typedarray";
  return typeof value as JsonNodeType;
}

/** A getter can throw. The error is then the value. */
function read(source: object, key: string): unknown {
  try {
    return Reflect.get(source, key);
  } catch (error) {
    return error;
  }
}

const isIndex = (key: string) => Number.isInteger(Number(key));

/** `/` splits an id, so a key cannot keep it. */
const childId = (id: string, key: string) =>
  `${id}/${key.replaceAll("%", "%25").replaceAll("/", "%2F")}`;

const className = (value: object) => {
  // Not `value.constructor`: data can have its own `constructor` key.
  const constructor = Object.getPrototypeOf(value)?.constructor;
  return constructor && constructor !== Object ? constructor.name : "";
};

/** The data as a tree of rows, one for each value. */
export function toJsonNodes(data: unknown, options: Options): JsonNode {
  // Only the parents of a value: one object in two places is not circular.
  const parents = new Set<object>();

  function node(value: unknown, key: string, id: string, depth: number): JsonNode {
    if (depth > MAX_DEPTH)
      return { id, key, textValue: key, value: "[Max depth reached]", type: "circular" };
    if (typeof value === "object" && value !== null && parents.has(value)) {
      return { id, key, textValue: key, value: "[Circular]", type: "circular" };
    }

    const type = jsonTypeOf(value);
    const child = (name: string, next: unknown, hidden?: boolean): JsonNode => ({
      ...node(next, name, childId(id, name), depth + 1),
      ...(hidden && { hidden }),
    });
    const own = (source: object, names: string[], hidden?: boolean) =>
      names.map((name) => child(name, read(source, name), hidden));

    function children(): JsonNode[] {
      if (type === "object") {
        const source = value as object;
        const shown = Object.keys(source);
        const rest = options.showNonenumerable
          ? Object.getOwnPropertyNames(source).filter((name) => !shown.includes(name))
          : [];
        return [...own(source, shown), ...own(source, rest, true)];
      }
      if (type === "array") return arrayChildren(value as unknown[]);
      if (type === "map" || type === "set") {
        const collection = value as Map<unknown, unknown> | Set<unknown>;
        const entriesId = childId(id, "[[Entries]]");
        const entries = [...collection].map((entry, index): JsonNode => {
          const name = String(index);
          const entryId = childId(entriesId, name);
          if (type === "set") return node(entry, name, entryId, depth + 2);
          const [mapKey, mapValue] = entry as [unknown, unknown];
          return {
            id: entryId,
            key: name,
            textValue: name,
            value: { key: mapKey, value: mapValue },
            type: "object",
            children: [
              node(mapKey, "key", childId(entryId, "key"), depth + 3),
              node(mapValue, "value", childId(entryId, "value"), depth + 3),
            ],
          };
        });
        const list: JsonNode = {
          id: entriesId,
          key: "[[Entries]]",
          textValue: "[[Entries]]",
          value: [...collection],
          type: "array",
          hidden: true,
          children: entries.length ? entries : undefined,
        };
        return [list, child("size", collection.size)];
      }
      if (type === "error") {
        const error = value as Error;
        const main = ["name", "message", "stack"];
        const rest = Object.getOwnPropertyNames(error).filter((name) => !main.includes(name));
        return own(error, [...main, ...rest]);
      }
      if (type === "regex") {
        return own(value as RegExp, ["source", "flags", "lastIndex"]);
      }
      if (type === "function") {
        const fn = value as (...args: unknown[]) => unknown;
        const builtIn = ["name", "length", "prototype", "caller", "arguments"];
        const extra = Object.getOwnPropertyNames(fn).filter((name) => !builtIn.includes(name));
        return [
          ...own(fn, ["name", "length", ...extra]),
          ...(options.showNonenumerable
            ? [child("[[Function]]", Function.prototype.toString.call(fn), true)]
            : []),
        ];
      }
      return [];
    }

    function arrayChildren(array: unknown[]): JsonNode[] {
      const indexes = Object.keys(array).filter(isIndex);
      const size = options.groupArraysAfterLength;
      let items: JsonNode[];
      if (size > 0 && indexes.length > size) {
        items = Array.from({ length: Math.ceil(indexes.length / size) }, (_, group) => {
          const chunk = indexes.slice(group * size, (group + 1) * size);
          const name = `[${chunk[0]}…${chunk.at(-1)}]`;
          const groupId = childId(id, name);
          return {
            id: groupId,
            key: name,
            textValue: name,
            value: chunk.map((index) => array[Number(index)]),
            type: "array" as const,
            children: chunk.map((index) =>
              node(array[Number(index)], index, childId(groupId, index), depth + 2),
            ),
          };
        });
      } else {
        items = own(array, indexes);
      }
      const named = options.showNonenumerable
        ? Object.getOwnPropertyNames(array).filter((name) => name !== "length" && !isIndex(name))
        : [];
      return [...items, child("length", array.length), ...own(array, named, true)];
    }

    const object = typeof value === "object" && value !== null ? value : undefined;
    if (object) parents.add(object);
    const list = children();
    if (object) parents.delete(object);
    return { id, key, textValue: key, value, type, children: list.length ? list : undefined };
  }

  return node(data, "", "$", 0);
}

/** The same on the server and the client, unlike `String(date)`, which uses the time zone. */
const dateText = (date: Date) =>
  Number.isNaN(date.getTime()) ? "Invalid Date" : date.toISOString();

/** A short word for a value inside the preview of its parent. */
function summary(value: unknown, options: Options): string {
  switch (jsonTypeOf(value)) {
    case "string": {
      const text = value as string;
      const cut = options.collapseStringsAfterLength;
      return JSON.stringify(text.length > cut ? `${text.slice(0, cut)}…` : text);
    }
    case "date":
      return dateText(value as Date);
    case "array":
      return `Array(${(value as unknown[]).length})`;
    case "map":
      return `Map(${(value as Map<unknown, unknown>).size})`;
    case "set":
      return `Set(${(value as Set<unknown>).size})`;
    case "object":
      return className(value as object) || "{…}";
    case "function":
      return "ƒ()";
    case "error":
      return (value as Error).name;
    case "bigint":
      return `${value}n`;
    default:
      return String(value);
  }
}

/** The text of the value in a row, in pieces. */
export function jsonPreview(node: JsonNode, options: Options): JsonPreviewPart[] {
  const { value, type } = node;
  const max = options.maxPreviewItems;
  const list = (items: string[], total: number) =>
    total > max ? `${items.join(", ")}, …` : items.join(", ");
  const braced = (prefix: string, open: string, inside: string, close: string) => [
    ...(prefix ? [{ text: `${prefix} ` }] : []),
    { text: `${open}${inside}${close}` },
  ];

  switch (type) {
    case "string":
      return [{ text: JSON.stringify(value), type }];
    case "circular":
      return [{ text: value as string, type }];
    case "date":
      return [{ text: dateText(value as Date), type }];
    case "error": {
      const error = value as Error;
      return [{ text: `${error.name}: ${error.message}`, type }];
    }
    case "function": {
      const fn = value as (...args: unknown[]) => unknown;
      const source = Function.prototype.toString.call(fn);
      const open = source.indexOf("(");
      const args = open < 0 ? "()" : source.slice(open, source.indexOf(")", open) + 1);
      const prefix = source.startsWith("async") ? "async ƒ" : "ƒ";
      return [{ text: prefix }, { text: ` ${fn.name || "anonymous"}${args}`, type }];
    }
    case "array": {
      const array = value as unknown[];
      const items = array.slice(0, max).map((item) => summary(item, options));
      return braced(array.length ? `(${array.length})` : "", "[", list(items, array.length), "]");
    }
    case "typedarray": {
      const array = value as Uint8Array;
      const items = Array.from(array.slice(0, max), String);
      const name = `${array.constructor.name}(${array.length})`;
      return braced(name, "[", list(items, array.length), "]");
    }
    case "set": {
      const set = value as Set<unknown>;
      const items = [...set].slice(0, max).map((item) => summary(item, options));
      return braced(`Set(${set.size})`, "{", list(items, set.size), "}");
    }
    case "map": {
      const map = value as Map<unknown, unknown>;
      const items = [...map]
        .slice(0, max)
        .map(([key, item]) => `${summary(key, options)} => ${summary(item, options)}`);
      return braced(`Map(${map.size})`, "{", list(items, map.size), "}");
    }
    case "weakmap":
      return [{ text: "WeakMap { entries cannot be listed }" }];
    case "weakset":
      return [{ text: "WeakSet { entries cannot be listed }" }];
    case "object": {
      const children = node.children ?? [];
      const items = children
        .slice(0, max)
        .map((child) => `${child.key}: ${summary(child.value, options)}`);
      return braced(className(value as object), "{", list(items, children.length), "}");
    }
    case "bigint":
      return [{ text: `${String(value)}n`, type }];
    default:
      return [{ text: String(value), type }];
  }
}

/** The ids of the rows with children, down to `depth` levels. The root is level 1. */
export function branchIds(node: JsonNode, depth: number): string[] {
  if (depth < 1 || !node.children) return [];
  return [node.id, ...node.children.flatMap((child) => branchIds(child, depth - 1))];
}
