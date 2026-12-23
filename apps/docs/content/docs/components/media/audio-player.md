---
title: Audio Player
description: An audio player built on Audio.js, with chapters, waveforms, a loop and a clip list you add as you need them.
new: true
component: true
links:
  Audio.js:
    API: https://audio.js.org/lib/
  Reka UI:
    Slider: https://reka-ui.com/docs/components/slider
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Select: https://www.shadcn-vue.com/docs/components/select
    Skeleton: https://www.shadcn-vue.com/docs/components/skeleton
item: reka/audio-player
---

::component-preview
---

name: audio-player/basic
align: center
customize: true
---

::

`AudioPlayer` plays music, podcasts, voice notes and samples. [Audio.js](https://audio.js.org/lib/) decodes the file in the browser and plays it. That gives you the waveform, a loop with no gap and speeds that keep the pitch. For video, HLS or YouTube, use the [Video Player](/docs/components/media/video-player).

## Installation

::steps

:::step
Install the player:
:::

:::install-tabs{item="reka/audio-player"}
:::

:::step
Install the optional parts that you need:
:::

`AudioChapters`: a list of chapters, with a tick on the seek bar for each.

:::install-tabs{compact item="reka/audio-chapters"}
:::

`AudioWaveform` and `AudioWaveformLoop`: a waveform you click to seek, and a part that repeats.

:::install-tabs{compact item="reka/audio-waveform"}
:::

`AudioWaveformScroller`: a zoomed waveform that scrolls, with an overview.

:::install-tabs{compact item="reka/audio-waveform-scroller"}
:::

`AudioClipList`: many short clips, each with its own waveform.

:::install-tabs{compact item="reka/audio-clip-list"}
:::

::

## Layout

Without a slot, `AudioPlayer` shows a default layout. To change it, put the parts you want inside.

```vue
<AudioPlayer src="/episode.mp3">
  <AudioPlayerCover />
  <AudioPlayerPlay />
  <AudioPlayerSeek />
  <AudioPlayerTime />
  <AudioPlayerVolume />
  <AudioPlayerSpeed />
</AudioPlayer>
```

## API Reference

::api-reference{item="reka/audio-player"}
::

::api-reference{item="reka/audio-chapters"}
::

::api-reference{item="reka/audio-waveform"}
::

::api-reference{item="reka/audio-waveform-scroller"}
::

::api-reference{item="reka/audio-clip-list"}
::

## Examples

### Without a cover

Leave out `cover`, or compose the parts in one row.

::component-preview
---

name: audio-player/no-cover
align: center
---

::

### Chapters

Give `AudioChapters` a `start` in seconds and a `title` for each chapter. Pick one to play from there.

::component-preview
---

name: audio-chapters/basic
align: center
customize: true
---

::

### Waveform

Click or drag the waveform to seek.

::component-preview
---

name: audio-waveform/basic
align: center
customize: true
---

::

### Loop a part

Put `AudioWaveformLoop` inside `AudioWaveform`. Drag its two handles, or set `null` to stop looping.

::component-preview
---

name: audio-waveform/loop
align: center
customize: true
---

::

### Scrolling waveform

The playhead stays in the middle and the audio moves under it. Drag the zoomed view, or use the overview to jump. The buttons change how many seconds you see.

::component-preview
---

name: audio-waveform-scroller/basic
align: center
customize: true
---

::

### Clip list

Give each clip its `bpm` and `key`. With `analyze`, the list guesses the values you leave out.

::component-preview
---

name: audio-clip-list/basic
align: center
customize: true
---

::

## Accessibility

### Keyboard Interactions

The seek controls and the loop handles follow the [WAI-ARIA Slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/). These keys work while focus is inside the player.

| Key                        | Description                                                    |
| :------------------------- | :------------------------------------------------------------- |
| `Space` / `K`              | Play or pause.                                                 |
| `ArrowLeft` / `ArrowRight` | Seek 5 seconds back or forward. On a slider, move it one step. |
| `J` / `L`                  | Seek 10 seconds back or forward.                               |
| `ArrowUp` / `ArrowDown`    | Turn the volume up or down. On a slider, move it one step.     |
| `M`                        | Mute or unmute.                                                |
| `<` / `>`                  | Play slower or faster.                                         |
| `0` – `9`                  | Jump to 0% to 90%.                                             |
| `Home` / `End`             | Jump to the start or the end.                                  |

## Notes

### AudioPlayer

- It reads the whole file before it plays or draws it. It suits clips, songs and episodes, not live streams.
- A file on another origin needs [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) headers.
- Sound needs `AudioWorklet`: Chrome 66, Firefox 76, Safari 14.1 or later, on `https` or `localhost`.
- Audio loads when the player comes near the screen. Playback can stop when a phone locks its screen, and the lock screen has no controls for it.
- Audio.js installs decoders for many formats. The ones for AAC, AC-3 and DTS are GPL, and the ones for WMA, APE and E-AC-3 are LGPL. A build ships them as separate files, so check their licenses before you release.
- The volume is the same for every player, and stays after a reload. A phone hides the slider, since it has volume buttons.
- Time runs from left to right in right-to-left languages too.
- `useAudio` gives the same playback to your own markup, and `injectAudioPlayerContext` gives it to a part inside `AudioPlayer`.
- The play and mute buttons are a shadcn-vue [Button](https://www.shadcn-vue.com/docs/components/button), and the speed list is a [Select](https://www.shadcn-vue.com/docs/components/select).

| Data Attribute   | Value                                 |
| :--------------- | :------------------------------------ |
| `[data-status]`  | `idle`, `loading`, `ready` or `error` |
| `[data-playing]` | Present while it plays.               |

### AudioChapters

- Each chapter is a shadcn-vue [Button](https://www.shadcn-vue.com/docs/components/button).

### AudioWaveform and AudioWaveformScroller

- A shadcn-vue [Skeleton](https://www.shadcn-vue.com/docs/components/skeleton) holds their place while the file loads.
- The zoom controls of the scroller are shadcn-vue [Buttons](https://www.shadcn-vue.com/docs/components/button).
