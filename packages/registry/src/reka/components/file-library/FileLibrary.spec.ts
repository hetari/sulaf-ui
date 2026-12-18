import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import { FileUpload, injectFileUploadContext } from "../file-upload";
import type { FileUploadContext } from "../file-upload";

describe("FileLibrary", () => {
  it("does not upload a saved file again", async () => {
    const upload = vi.fn(async () => {});
    const onSuccess = vi.fn();
    let context!: FileUploadContext;
    const Probe = defineComponent(() => {
      context = injectFileUploadContext();
      return () => null;
    });
    mount(FileUpload, { props: { upload, onSuccess }, slots: { default: () => h(Probe) } });

    const file = new File(["a"], "a.txt");
    context.addSaved({ file, uploaded: true, result: "id-1" });
    await flushPromises();

    expect(upload).not.toHaveBeenCalled();
    expect(onSuccess).toHaveBeenCalledWith(file, "id-1");
    expect(context.states.get(file)?.saved).toBe(true);
  });
});
