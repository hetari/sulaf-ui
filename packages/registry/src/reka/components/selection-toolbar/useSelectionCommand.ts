export type SelectionCommand = "bold" | "italic" | "underline" | "strikethrough" | "link" | "copy";

/** The editing command for an editable area, and the tag for plain text. */
const FORMATS = {
  bold: { exec: "bold", tag: "strong" },
  italic: { exec: "italic", tag: "em" },
  underline: { exec: "underline", tag: "u" },
  strikethrough: { exec: "strikeThrough", tag: "s" },
  link: { exec: "createLink", tag: "a" },
} as const;

/** The element that holds a node. */
export function elementOf(node: Node) {
  return node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
}

function editableHost(range: Range) {
  return (
    elementOf(range.commonAncestorContainer)?.closest<HTMLElement>(
      "[contenteditable]:not([contenteditable=false])",
    ) ?? null
  );
}

/** The non-empty text nodes of a range, cut at the range edges. */
function splitTextNodes(range: Range) {
  const root = range.commonAncestorContainer;
  const found: Text[] = [];
  if (root.nodeType === Node.TEXT_NODE) found.push(root as Text);
  else {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (range.intersectsNode(node)) found.push(node as Text);
    }
  }
  const { startContainer, startOffset, endContainer, endOffset } = range;
  return found
    .map((node) => {
      // Cut the end first, so the start offset stays valid.
      if (node === endContainer && endOffset < node.length) node.splitText(endOffset);
      return node === startContainer && startOffset > 0 ? node.splitText(startOffset) : node;
    })
    .filter((node) => node.length > 0);
}

/** Removes a format element from `first` to `last`. The rest of its text keeps the format. */
function unwrapBetween(element: Element, first: Text, last: Text) {
  const before = document.createRange();
  before.setStart(element, 0);
  before.setEndBefore(first);
  const after = document.createRange();
  after.setStartAfter(last);
  after.setEnd(element, element.childNodes.length);

  const head = before.extractContents();
  const tail = after.extractContents();
  for (const [part, place] of [
    [head, "before"],
    [tail, "after"],
  ] as const) {
    if (!part.textContent && !part.querySelector("img, br")) continue;
    const copy = element.cloneNode(false) as Element;
    copy.append(part);
    element[place](copy);
  }
  element.replaceWith(...element.childNodes);
}

/**
 * Formats the selection in text that is not editable, by wrapping it in a tag.
 * Runs again on the same text to remove the format.
 */
function wrapSelection(command: keyof typeof FORMATS, range: Range, url?: string) {
  const { tag } = FORMATS[command];
  const nodes = splitTextNodes(range);
  if (!nodes.length) return;

  const active = nodes.every((node) => node.parentElement?.closest(tag));
  if (active) {
    // Text nodes can share one format element, which is removed once.
    const groups = new Map<Element, Text[]>();
    for (const node of nodes) {
      const element = node.parentElement!.closest(tag)!;
      const group = groups.get(element);
      if (group) group.push(node);
      else groups.set(element, [node]);
    }
    for (const [element, group] of groups) unwrapBetween(element, group[0]!, group.at(-1)!);
  } else {
    for (const node of nodes) {
      const element = document.createElement(tag);
      if (url) {
        element.setAttribute("href", url);
        element.setAttribute("target", "_blank");
        element.setAttribute("rel", "noopener noreferrer");
      }
      node.replaceWith(element);
      element.append(node);
    }
  }

  // Keep the text selected, so the user can format it again.
  const next = document.createRange();
  next.setStart(nodes[0]!, 0);
  next.setEnd(nodes.at(-1)!, nodes.at(-1)!.length);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(next);
}

/** Runs a built-in action on the current selection. Outside an editable area, it wraps the text in a tag. */
export async function runSelectionCommand(command: SelectionCommand, text: string) {
  if (command === "copy") return navigator.clipboard.writeText(text);

  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const range = selection.getRangeAt(0).cloneRange();
  const host = editableHost(range);

  if (command === "link") {
    // The prompt takes focus, so keep the range to restore afterwards.
    const url = window.prompt("Enter the link URL", "")?.trim();
    host?.focus({ preventScroll: true });
    selection.removeAllRanges();
    selection.addRange(range);
    // Cancel or an empty value keeps the selection and the toolbar as they were.
    if (!url) return;
    if (host) document.execCommand(FORMATS.link.exec, false, url);
    else wrapSelection(command, range, url);
    return;
  }

  if (!host) return wrapSelection(command, range);

  // A keyboard user is on the toolbar. The command needs the editor, then focus goes back.
  const focused = document.activeElement as HTMLElement | null;
  const onToolbar = focused && !host.contains(focused);
  if (onToolbar) {
    host.focus({ preventScroll: true });
    selection.removeAllRanges();
    selection.addRange(range);
  }
  document.execCommand(FORMATS[command].exec);
  if (onToolbar) focused.focus({ preventScroll: true });
}
