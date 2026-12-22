import { caseInsensitive, createRegExp, exactly, global } from "magic-regexp";

/** What would end an inline `<script>` early, also inside a string. */
export const SCRIPT_END = createRegExp(exactly("</script").or("<!--"), [global, caseInsensitive]);

/** What would end an inline `<style>` early, also inside a string. */
export const STYLE_END = createRegExp(exactly("</style"), [global, caseInsensitive]);
