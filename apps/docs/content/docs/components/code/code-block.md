---
title: Code Block
description: Optional parts for the shadcn-vue Code Block that animate between versions of code and mark lines.
new: true
component: true
links:
  Reka UI:
    Stepper: https://reka-ui.com/docs/components/stepper
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Stepper: https://www.shadcn-vue.com/docs/components/stepper
item: reka/code-block-diff
---

::component-preview
---

name: code-block-diff/basic
align: center
customize: true
replay: true
---

::

These are two optional parts for the shadcn-vue Code Block. `CodeBlockDiff` shows what changed between versions of code, and a stepper walks through them like slides. `CodeBlockHighlight` marks the lines that you want the reader to see.

## Installation

::steps

:::step
Install the animated diff. It also installs the Code Block, Button and Stepper:
:::

:::install-tabs{item="reka/code-block-diff"}
::::callout{type="tip" title="Global CSS"}
The CLI **adds one text color to your global stylesheet**: `success-foreground`, for added lines.
::::

:::

:::step
Install the line highlight if you need it:
:::

:::install-tabs{compact item="reka/code-block-highlight"}
::::callout{type="tip" title="Global CSS"}
The CLI **adds one text color to your global stylesheet**: `info-foreground`, for the tint and the bar.
::::

:::

::

## Layout

Put the parts of the diff inside `CodeBlockDiff`, next to the Code Block header if you want one.

```vue
<script setup lang="ts">
import {
  CodeBlockDiff,
  CodeBlockDiffContent,
  CodeBlockDiffStepper,
} from "@/components/code-block-diff";
</script>

<template>
  <CodeBlockDiff :steps="steps" language="ts">
    <CodeBlockDiffStepper />
    <CodeBlockDiffContent line-numbers />
  </CodeBlockDiff>
</template>
```

`CodeBlockHighlight` goes inside `CodeBlockContent`, in place of the text.

```vue
<script setup lang="ts">
import { CodeBlockHighlight } from "@/components/code-block-highlight";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
</script>

<template>
  <CodeBlock>
    <CodeBlockContent line-numbers>
      <CodeBlockHighlight :code="code" language="json" lines="3-5" />
    </CodeBlockContent>
  </CodeBlock>
</template>
```

## API Reference

::api-reference{item="reka/code-block-diff"}
::

::api-reference{item="reka/code-block-highlight"}
::

## Examples

### Presentation

Give each step a title and a description. Press Next to show one change at a time. A line that stays in the code moves to its new place, so the reader can follow it.

::component-preview
---

name: code-block-diff/presentation
align: center
customize: true
replay: true
---

::

### Highlight lines

`lines` takes a number, a list, or a string with ranges such as `"2,5-7"`. Lines count from 1.

::component-preview
---

name: code-block-highlight/basic
align: center
customize: true
replay: true
---

::

### No animation

`disableAnimation` shows each step at once.

::component-preview
---

name: code-block-diff/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The controls of the stepper are [buttons](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Added and removed lines also have a `+` or `−` sign, so color is not the only clue. A marked line has no sign, so name the important lines in your text too.

| Key                        | Description                                                  |
| :------------------------- | :----------------------------------------------------------- |
| `Tab`                      | Moves to the previous button, the steps and the next button. |
| `ArrowRight` / `ArrowLeft` | Moves focus to another step.                                 |
| `Enter` / `Space`          | Shows the focused step, or presses the button.               |

## Notes

### CodeBlockDiff

- A line that only moves to another place shows as one removed line and one added line.
- `defaultStep` is read once. To start at another step later, use `v-model:step`.
- The height of the block follows the code, so put the stepper above the code. Then its buttons stay in place.

### CodeBlockDiffStepper

It also takes the props of the Reka `StepperRoot`. `linear` is `false` here, so the reader can jump to any step.
