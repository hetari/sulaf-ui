import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import { FileUpload, FileUploadItem, FileUploadItemDelete } from ".";
import type { FileUploadProps } from ".";
import { isAccepted } from "./files";

const image = new File(["a"], "a.png", { type: "image/png" });
const text = new File(["bb"], "b.txt", { type: "text/plain" });

const render = (props: Partial<FileUploadProps> = {}) =>
  mount(
    defineComponent(
      () => () =>
        h(FileUpload, props, {
          default: ({ files }: { files: File[] }) =>
            files.map((file) =>
              h(FileUploadItem, { file, key: file.name }, () => h(FileUploadItemDelete)),
            ),
        }),
    ),
  );

const root = (wrapper: ReturnType<typeof render>) =>
  wrapper.findComponent(FileUpload) as unknown as { vm: { add: (files: File[]) => void } };

describe("FileUpload", () => {
  it("reads an accept list", () => {
    expect(isAccepted(image, "image/*")).toBe(true);
    expect(isAccepted(text, ".TXT")).toBe(true);
    expect(isAccepted(text, "image/*,.pdf")).toBe(false);
  });

  it("rejects files and keeps the good ones", async () => {
    const onReject = vi.fn();
    const wrapper = render({ multiple: true, accept: "image/*", onReject } as never);
    root(wrapper).vm.add([image, text]);
    await flushPromises();
    expect(wrapper.findAll("[data-slot=file-upload-item]")).toHaveLength(1);
    expect(onReject).toHaveBeenCalledWith([{ file: text, reason: "type" }]);
  });

  it("uploads each file and removes it with its button", async () => {
    const upload = vi.fn(async () => {});
    const wrapper = render({ upload });
    root(wrapper).vm.add([image]);
    await flushPromises();
    expect(upload).toHaveBeenCalledOnce();
    expect(wrapper.get("[data-slot=file-upload-item]").attributes("data-status")).toBe("success");

    await wrapper.get("[aria-label='Remove a.png']").trigger("click");
    expect(wrapper.find("[data-slot=file-upload-item]").exists()).toBe(false);
  });
});
