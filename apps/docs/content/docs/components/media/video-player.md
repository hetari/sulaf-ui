---
title: Video Player
description: A video player built on Video.js, with a full default layout, composable controls, and chapters, quality and shortcuts you add as you need them.
new: true
component: true
links:
  Video.js:
    Video.js 10: https://videojs.org/docs/framework/html/reference/components/video
  Reka UI:
    Slider: https://reka-ui.com/docs/components/slider
    DropdownMenu: https://reka-ui.com/docs/components/dropdown-menu
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Dropdown Menu: https://www.shadcn-vue.com/docs/components/dropdown-menu
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
    Tooltip: https://www.shadcn-vue.com/docs/components/tooltip
item: reka/video-player
---

::component-preview
---

name: video-player/basic
align: center
customize: true
replay: true
---

::

`VideoPlayer` plays video from a file, an HLS stream, YouTube or Vimeo, for a video page, a course lesson or a product demo. With only `src` you get a full player built on [Video.js](https://videojs.org), and the controls are also Vue parts that you place and style yourself. For audio, use the [Audio Player](/docs/components/media/audio-player).

## Installation

::steps

:::step
Install the player:
:::

:::install-tabs{item="reka/video-player"}
:::

:::step
Install the optional parts that you need:
:::

`VideoChapters`: the current chapter title, which opens the chapter list.

:::install-tabs{compact item="reka/video-chapters"}
:::

`VideoQuality`: a menu of the quality levels of a stream.

:::install-tabs{compact item="reka/video-quality"}
:::

`VideoHotkey`: your own keyboard shortcuts.

:::install-tabs{compact item="reka/video-hotkey"}
:::

::

Each engine loads only when a source needs it. A page with an MP4 loads no YouTube or HLS code.

## Layout

Without a slot, `VideoPlayer` shows the video, a big play button, the spinner, the error, the key feedback and a bar with the seek bar, play, volume, time, captions, settings, picture in picture and fullscreen. A narrow player hides the time and picture in picture, so the bar stays on one row. The video props (`src`, `poster`, `muted` and the rest) go on `VideoPlayer`, and the `tracks` slot takes `<track>` elements.

```vue
<VideoPlayer src="/video.mp4" poster="/poster.jpg">
  <template #tracks>
    <track kind="captions" src="/captions-en.vtt" srclang="en" label="English" />
  </template>
</VideoPlayer>
```

To change the layout, put the parts you want inside it, and set the video props on `VideoPlayerVideo`. Put the controls inside `VideoPlayerControls`, in the order you want them.

```vue
<script setup lang="ts">
import {
  VideoPlayer,
  VideoPlayerControls,
  VideoPlayerError,
  VideoPlayerFullscreen,
  VideoPlayerLoading,
  VideoPlayerPlay,
  VideoPlayerSeek,
  VideoPlayerSettings,
  VideoPlayerTime,
  VideoPlayerVideo,
  VideoPlayerVolume,
} from "@/components/video-player";
</script>

<template>
  <VideoPlayer>
    <VideoPlayerVideo src="https://example.com/video.mp4" />
    <VideoPlayerLoading />
    <VideoPlayerError />
    <VideoPlayerControls>
      <VideoPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerVolume />
        <VideoPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <VideoPlayerSettings />
          <VideoPlayerFullscreen />
        </div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>
```

## API Reference

::api-reference{item="reka/video-player"}
::

::api-reference{item="reka/video-chapters"}
::

::api-reference{item="reka/video-quality"}
::

::api-reference{item="reka/video-hotkey"}
::

## Examples

### Your own layout

The same parts as the default layout, with seek buttons and a loop button added.

::component-preview
---

name: video-player/composed
align: center
customize: true
replay: true
---

::

### Chapters and previews

Add `<track kind="chapters" default>` to the video. The seek bar splits into one segment for each chapter, and the preview above it names the chapter. Add `VideoChapters` to show the current title and open the list. Without chapters, it renders nothing.

For preview frames, add `<track kind="metadata" label="thumbnails" default>` with a storyboard: a WebVTT file whose cues point to tiles such as `sheet.jpg#xywh=0,0,284,160`. Mux and other hosts make one for you. A file from another origin needs `crossorigin="anonymous"`.

::component-preview
---

name: video-chapters/basic
align: center
customize: true
replay: true
---

::

### HLS and quality

Set an `.m3u8` address. The stream lists its quality levels, so the Quality item of `VideoPlayerSettings` appears. Pick `Auto` to let Video.js choose by bandwidth, or lock one level such as `720p`. A plain file has one level, so neither shows.

::component-preview
---

name: video-player/hls
align: center
customize: true
replay: true
---

::

### YouTube

Set a YouTube address, such as a watch, share or Shorts link. YouTube keeps its own picture-in-picture off.

::component-preview
---

name: video-player/youtube
align: center
customize: true
replay: true
---

::

### Vimeo

Set a Vimeo address.

::component-preview
---

name: video-player/vimeo
align: center
customize: true
replay: true
---

::

### Variants

Video.js ships several skins. `variant` gives the player the same three looks. Set it on `VideoPlayer`. The controls you put inside stay the same.

| Variant   | Look                                                                        |
| :-------- | :-------------------------------------------------------------------------- |
| `default` | A floating frosted bar, like the Video.js default skin.                     |
| `neutral` | A flat bar along the bottom edge, on a soft fade.                           |
| `minimal` | A bare progress bar with a few controls. Pair it with `VideoPlayerBigPlay`. |

::component-preview
---

name: video-player/variants
align: center
customize: true
replay: true
---

::

### Quality

`VideoQuality` lists the levels of an HLS stream. For your own control, read `player.qualities`, `player.quality` and `player.activeRendition`, and call `player.setQuality(id)`. Use `'auto'` to let Video.js choose again. Set `maxAutoResolution` in `source` to cap the automatic level. See the [quality guide](https://videojs.org/docs/framework/html/guides/quality).

::component-preview
---

name: video-quality/basic
align: center
replay: true
---

::

### Captions and subtitles

Put `<track>` elements in `VideoPlayerVideo`. `VideoPlayerCaptions` toggles them and the Settings menu picks a language. A file from another origin needs CORS and `crossorigin="anonymous"`. See the [captions guide](https://videojs.org/docs/framework/html/guides/captions).

::component-preview
---

name: video-player/captions
align: center
replay: true
---

::

### Poster and loading placeholder

`poster` is the image before playback. `placeholder` is a small image that shows behind it while the poster loads, such as a tiny blurred copy. Use `preload="none"` to load nothing until play. See the [poster guide](https://videojs.org/docs/framework/html/guides/poster).

::component-preview
---

name: video-player/poster
align: center
customize: true
replay: true
---

::

### Keyboard shortcuts

The built-in keys are listed under [Accessibility](#accessibility). Set `:hotkeys="false"` on `VideoPlayer` to remove them, then add `VideoHotkey` for each key you want. A key with a modifier looks like `Shift+ArrowRight`. Your keys win over the built-in ones. See the [shortcuts guide](https://videojs.org/docs/framework/html/guides/keyboard-shortcuts).

::component-preview
---

name: video-hotkey/basic
align: center
replay: true
---

::

Named actions: `togglePaused`, `toggleMuted`, `toggleFullscreen`, `toggleSubtitles`, `togglePictureInPicture`, `seekStep`, `volumeStep`, `seekToPercent`, `speedUp` and `speedDown`.

### No animation

With `disableAnimation`, the controls, overlays, icons, menus and tooltips change at once, and the loading spinner stays still.

::component-preview
---

name: video-player/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The seek bar and the volume bar follow the [WAI-ARIA Slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/). These keys work while focus is inside the player, and not on a slider or a menu. `aria-keyshortcuts` names the key of a button.

| Key                        | Description                              |
| :------------------------- | :--------------------------------------- |
| `Space` / `K`              | Play or pause.                           |
| `ArrowLeft` / `ArrowRight` | Seek 5 seconds back or forward.          |
| `J` / `L`                  | Seek 10 seconds back or forward.         |
| `ArrowUp` / `ArrowDown`    | Raise or lower the volume.               |
| `M`                        | Mute or unmute.                          |
| `F`                        | Turn fullscreen on or off.               |
| `C`                        | Turn captions on or off.                 |
| `I`                        | Turn picture-in-picture on or off.       |
| `<` / `>`                  | Play slower or faster.                   |
| `,` / `.`                  | Go one frame back or ahead while paused. |
| `0` to `9`                 | Jump to that tenth of the media.         |
| `Home` / `End`             | Jump to the start or the end.            |

## Notes

### VideoPlayer

Built on top of [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip).

The root. It has a 16:9 ratio and the full width. Set another size with `class`. It renders the Video.js `media-container` element, so fullscreen shows the controls too.

A click on the picture plays or pauses. A double click turns fullscreen on or off. On a touch screen, a tap shows the controls, and a double tap on the left or right third skips 10 seconds.

The bar stays while a control has keyboard focus. A live stream has no seek bar and no time.

The player saves the volume and the muted state in local storage. Set `remember` to another key, or to `false` to save nothing.

| Data Attribute           | Value                          |
| :----------------------- | :----------------------------- |
| `[data-paused]`          | Present when paused            |
| `[data-fullscreen]`      | Present in fullscreen          |
| `[data-controls-hidden]` | Present when the controls hide |

### VideoPlayerVideo

The video. It picks the engine from `src`. With `autoplay`, it starts muted, unless you set `:muted="false"`.

Any other attribute, property or event of the [Video.js media element](https://videojs.org/docs/framework/html/reference/components/video) goes to the element too, such as `controlslist`, `disablepictureinpicture`, `stream-type` or `@loadedmetadata`.

```vue
<VideoPlayerVideo src="/video.mp4" disablepictureinpicture @loadedmetadata="onReady" />
```

Put `<track>` elements in the default slot to add captions to a file. In Chrome and Safari, the captions of a video file move above the controls while they show.

```vue
<VideoPlayerVideo src="/video.mp4">
  <track kind="captions" src="/captions-en.vtt" srclang="en" label="English" default />
</VideoPlayerVideo>
```

#### Engine options

`source` holds the options of the engine that plays the media: hls.js settings and DRM for HLS, [player parameters](https://developers.google.com/youtube/player_parameters) for YouTube, [embed parameters](https://developer.vimeo.com/player/sdk/embed) for Vimeo. It is typed from Video.js, so your editor completes every option. A plain file has no engine, so it ignores `source`.

```vue
<VideoPlayerVideo
  :source="{
    src: 'https://example.com/stream.m3u8',
    maxAutoResolution: '720p',
  }"
/>

<VideoPlayerVideo
  :source="{
    src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    engine: { youtube: { hl: 'de', cc_load_policy: 1 } },
  }"
/>
```

### VideoPlayerControls

The bar that holds the controls.

| Data Attribute   | Value                      |
| :--------------- | :------------------------- |
| `[data-visible]` | Present when the bar shows |

### Controls

The buttons are built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip). The settings menu uses [Dropdown Menu](https://www.shadcn-vue.com/docs/components/dropdown-menu), the chapter list scrolls in a [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area), and the volume control is built on the [Reka UI Slider](https://reka-ui.com/docs/components/slider). The retry button of `VideoPlayerError` is a [Button](https://www.shadcn-vue.com/docs/components/button) too.

| Part                    | Description                                                                      |
| :---------------------- | :------------------------------------------------------------------------------- |
| `VideoPlayerBigPlay`    | A large play button in the middle. It hides once the media plays.                |
| `VideoPlayerSeek`       | The time slider, with chapter segments, the buffered range and a preview.        |
| `VideoPlayerPlay`       | Plays and pauses.                                                                |
| `VideoPlayerSeekButton` | Jumps by `seconds`. Use a negative number to jump back. The default is `10`.     |
| `VideoPlayerVolume`     | Mute button and volume slider.                                                   |
| `VideoPlayerTime`       | Current time and duration. Set `mode="remaining"` to count down.                 |
| `VideoPlayerLoop`       | Turns looping on and off.                                                        |
| `VideoPlayerFeedback`   | Shows what a key or a tap did.                                                   |
| `VideoPlayerCaptions`   | Turns captions on and off. It shows only when the media has captions.            |
| `VideoPlayerSettings`   | Menu for speed, quality and captions. Set `speeds` to change the list of speeds. |
| `VideoPlayerPip`        | Picture in picture. It shows only where the browser and the source support it.   |
| `VideoPlayerFullscreen` | Turns fullscreen on and off.                                                     |
| `VideoPlayerConsumer`   | Gives the player to its slot, for your own UI. See Use Video.js directly.        |

| Data Attribute       | Value                                                                                                                                                                                                                                    |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[data-state]`       | `"closed" \| "delayed-open" \| "instant-open"` (tooltip) on `Play`, `SeekButton`, `Loop`, `Captions`, `Pip`, `Fullscreen` and the mute button of `Volume`; `"open" \| "closed"` (menu) on `VideoQuality`, `VideoChapters` and `Settings` |
| `[data-disabled]`    | Present on `Seek` when disabled or with no duration                                                                                                                                                                                      |
| `[data-orientation]` | `"horizontal"` on `Seek`                                                                                                                                                                                                                 |

### VideoPlayerLoading and VideoPlayerError

`VideoPlayerLoading` shows a spinner while the media waits for data. `VideoPlayerError` shows the message and a retry button when the media fails. Both take `as`, `asChild` and a default slot to replace the content. The slot of the error gives `error` and `retry`.

### Build your own control

`injectVideoPlayerContext` gives the state and the actions inside any part of the player. The state comes from the [Video.js player store](https://videojs.org/docs/framework/html/reference/api/player-store).

```vue
<script setup lang="ts">
import { injectVideoPlayerContext } from "@/components/video-player";

const player = injectVideoPlayerContext();
</script>

<template>
  <button @click="player.run((store) => store.setPlaybackRate(2))">
    {{ player.playbackRate.value }}x
  </button>
</template>
```

### Use Video.js directly

`VideoPlayerConsumer` gives the player to its slot, and `injectVideoPlayerContext` does the same in a script. The player has live refs (`paused`, `currentTime`, `volume`, `playbackRate`, `textTracks`, `renditions` and more), the whole `state`, and the Video.js `store`. `player.run` calls any [store action](https://videojs.org/docs/framework/html/reference/api/player-store) and ignores a rejected `play()`.

```vue
<VideoPlayerConsumer v-slot="{ player }">
  <button @click="player.run((s) => s.setPlaybackRate(2))">
    {{ player.playbackRate.value }}x
  </button>
  <p>{{ player.state.value?.currentTime }}</p>
</VideoPlayerConsumer>
```

Put it anywhere inside `VideoPlayer`. For the media element itself (events, `controlslist`, DRM and so on), set attributes, events and `source` on `VideoPlayerVideo`. For the references, use the [Video.js docs](https://videojs.org/docs/framework/html/reference/components/video).
