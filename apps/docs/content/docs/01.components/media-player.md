---
title: Media Player
description: A video and audio player built on Video.js, with composable controls for files, HLS, YouTube and Vimeo.
new: true
component: true
links:
  Video.js:
    Video.js 10: https://videojs.org/docs/framework/html/llms.txt
    Player store: https://videojs.org/docs/framework/html/reference/api/player-store.md
  Reka UI:
    Slider: https://reka-ui.com/docs/components/slider
    DropdownMenu: https://reka-ui.com/docs/components/dropdown-menu
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Dropdown Menu: https://www.shadcn-vue.com/docs/components/dropdown-menu
    Slider: https://www.shadcn-vue.com/docs/components/slider
    Tooltip: https://www.shadcn-vue.com/docs/components/tooltip
  VueUse:
    useEventListener: https://vueuse.org/core/useEventListener/
    useMouseInElement: https://vueuse.org/core/useMouseInElement/
    useThrottleFn: https://vueuse.org/shared/useThrottleFn/
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
item: reka/media-player
---

::component-preview
---

name: media-player/basic
align: center
customize: true
---

::

`MediaPlayer` plays video and audio. [Video.js](https://videojs.org) loads the media and keeps the state. The controls are Vue parts that you place and style yourself. A source can be a file, an HLS stream, a YouTube link or a Vimeo link.

## Installation

::install-tabs{item="reka/media-player"}
::

Each engine loads only when a source needs it. A page with an MP4 loads no YouTube or HLS code.

## Skins

Video.js ships several skins. `variant` gives the player the same three looks. Set it on `MediaPlayer`. The controls you put inside stay the same.

| Variant   | Look                                                                        |
| :-------- | :-------------------------------------------------------------------------- |
| `default` | A floating frosted bar, like the Video.js default skin.                     |
| `neutral` | A flat bar along the bottom edge, on a soft fade. Easy to brand.            |
| `minimal` | A bare progress bar with a few controls. Pair it with `MediaPlayerBigPlay`. |

::component-preview
---

name: media-player/variants
align: center
customize: true
---

::

## Layout

Import the parts and compose them together. Put the controls you want inside `MediaPlayerControls`, in the order you want them.

```vue
<script setup lang="ts">
import {
  MediaPlayer,
  MediaPlayerControls,
  MediaPlayerError,
  MediaPlayerFullscreen,
  MediaPlayerLoading,
  MediaPlayerPlay,
  MediaPlayerSeek,
  MediaPlayerSettings,
  MediaPlayerTime,
  MediaPlayerVideo,
  MediaPlayerVolume,
} from "@/components/media-player";
</script>

<template>
  <MediaPlayer>
    <MediaPlayerVideo src="https://example.com/video.mp4" />
    <MediaPlayerLoading />
    <MediaPlayerError />
    <MediaPlayerControls>
      <MediaPlayerSeek />
      <div class="flex items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerVolume />
        <MediaPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <MediaPlayerSettings />
          <MediaPlayerFullscreen />
        </div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>
```

## API Reference

### MediaPlayer

The root. It has a 16:9 ratio and the full width. Set another size with `class`. It renders the Video.js `media-container` element, so fullscreen shows the controls too.

| Prop      | Type                                  | Default             | Description                                                |
| :-------- | :------------------------------------ | :------------------ | :--------------------------------------------------------- |
| `label`   | `string`                              | `"Media player"`    | Name of the player for screen readers.                     |
| `variant` | `'default' \| 'neutral' \| 'minimal'` | `"default"`         | The look of the player. See Skins.                         |
| `dir`     | `'ltr' \| 'rtl'`                      | —                   | Reading direction. Defaults to the `ConfigProvider` value. |
| `as`      | `AsTag \| Component`                  | `"media-container"` | Element or component to render.                            |
| `asChild` | `boolean`                             | `false`             | Merges the root into its child.                            |

| Event              | Payload                             | Description                  |
| :----------------- | :---------------------------------- | :--------------------------- |
| `play`             | —                                   | Playback started.            |
| `pause`            | —                                   | Playback paused.             |
| `ended`            | —                                   | The media reached the end.   |
| `error`            | `{ code: number; message: string }` | The media failed to play.    |
| `fullscreenChange` | `boolean`                           | Fullscreen turned on or off. |

A click on the picture plays or pauses. A double click turns fullscreen on or off.

### MediaPlayerVideo

The video. It picks the engine from `src`.

| Prop          | Type                                      | Default | Description                                         |
| :------------ | :---------------------------------------- | :------ | :-------------------------------------------------- |
| `src`         | `string`                                  | —       | A file, HLS, YouTube or Vimeo address.              |
| `kind`        | `'file' \| 'hls' \| 'youtube' \| 'vimeo'` | —       | The kind of source. Read from `src` when not set.   |
| `poster`      | `string`                                  | —       | Image shown before playback.                        |
| `autoplay`    | `boolean`                                 | `false` | Starts playback on its own. Browsers need `muted`.  |
| `loop`        | `boolean`                                 | `false` | Restarts at the end.                                |
| `muted`       | `boolean`                                 | `false` | Starts without sound.                               |
| `preload`     | `'none' \| 'metadata' \| 'auto'`          | —       | How much to load before playback.                   |
| `crossorigin` | `'anonymous' \| 'use-credentials'`        | —       | CORS mode. Needed for captions from another origin. |
| `playsinline` | `boolean`                                 | `true`  | Plays inline on iOS.                                |

Put `<track>` elements in the default slot to add captions to a file.

```vue
<MediaPlayerVideo src="/video.mp4">
  <track kind="captions" src="/captions-en.vtt" srclang="en" label="English" default />
</MediaPlayerVideo>
```

### MediaPlayerAudio

An audio file or HLS stream with no picture. It takes `src`, `autoplay`, `loop`, `muted`, `preload` and `crossorigin`. Use it with `MediaPlayerControls` and no video.

### MediaPlayerControls

The bar that holds the controls.

| Prop       | Type                 | Default | Description                                                       |
| :--------- | :------------------- | :------ | :---------------------------------------------------------------- |
| `autoHide` | `boolean`            | `true`  | Hides the bar while playing, after a short time without activity. |
| `as`       | `AsTag \| Component` | `"div"` | Element or component to render.                                   |
| `asChild`  | `boolean`            | `false` | Merges the bar into its child.                                    |

### Controls

| Part                    | Description                                                                       |
| :---------------------- | :-------------------------------------------------------------------------------- |
| `MediaPlayerBigPlay`    | A large play button in the middle. It hides once the media plays.                 |
| `MediaPlayerSeek`       | The time slider. It shows the buffered range and the time under the pointer.      |
| `MediaPlayerPlay`       | Plays and pauses.                                                                 |
| `MediaPlayerSeekButton` | Jumps by `seconds`. Use a negative number to jump back. The default is `10`.      |
| `MediaPlayerVolume`     | Mute button and volume slider.                                                    |
| `MediaPlayerTime`       | Current time and duration. Set `mode="remaining"` to count down.                  |
| `MediaPlayerLoop`       | Turns looping on and off.                                                         |
| `MediaPlayerCaptions`   | Turns captions on and off. It shows only when the media has captions.             |
| `MediaPlayerQuality`    | Menu to pick the video quality. It shows only when the source has several levels. |
| `MediaPlayerSettings`   | Menu for speed, quality and captions. Set `speeds` to change the list of speeds.  |
| `MediaPlayerPip`        | Picture in picture. It shows only where the browser and the source support it.    |
| `MediaPlayerFullscreen` | Turns fullscreen on and off.                                                      |

The buttons take `label` for the name and tooltip, and `disabled`. Every control takes `class`.

### MediaPlayerLoading and MediaPlayerError

`MediaPlayerLoading` shows a spinner while the media waits for data. `MediaPlayerError` shows the message and a retry button when the media fails. Both take `as`, `asChild` and a default slot to replace the content. The slot of the error gives `error` and `retry`.

### Keyboard

These keys work while focus is on the player, and not on a slider or a menu.

| Key                | Action                            |
| :----------------- | :-------------------------------- |
| Space / K          | Plays or pauses.                  |
| Arrow Left / Right | Seeks 5 seconds back or forward.  |
| J / L              | Seeks 10 seconds back or forward. |
| Arrow Up / Down    | Raises or lowers the volume.      |
| M                  | Mutes or unmutes.                 |
| F                  | Turns fullscreen on or off.       |
| C                  | Turns captions on or off.         |
| 0 to 9             | Jumps to that tenth of the media. |
| Home / End         | Jumps to the start or the end.    |

### Build your own control

`injectMediaPlayerContext` gives the state and the actions inside any part of the player. The state comes from the [Video.js player store](https://videojs.org/docs/framework/html/reference/api/player-store).

```vue
<script setup lang="ts">
import { injectMediaPlayerContext } from "@/components/media-player";

const player = injectMediaPlayerContext();
</script>

<template>
  <button @click="player.run((store) => store.setPlaybackRate(2))">
    {{ player.playbackRate.value }}x
  </button>
</template>
```

#### Exported types

| Name                       | Shape | Description                              |
| :------------------------- | :---- | :--------------------------------------- |
| `MediaPlayerProps`         | —     | Props of `MediaPlayer`.                  |
| `MediaPlayerEmits`         | —     | Events of `MediaPlayer`.                 |
| `MediaPlayerVideoProps`    | —     | Props of `MediaPlayerVideo`.             |
| `MediaPlayerAudioProps`    | —     | Props of `MediaPlayerAudio`.             |
| `MediaPlayerControlsProps` | —     | Props of `MediaPlayerControls`.          |
| `MediaPlayerSourceKind`    | —     | The kinds of source.                     |
| `MediaPlayerStore`         | —     | The Video.js store of the player.        |
| `MediaPlayerState`         | —     | A frozen copy of the state of the store. |

## Examples

### HLS and quality

Set an `.m3u8` address. The stream lists its quality levels, so `MediaPlayerQuality` and the Quality item of `MediaPlayerSettings` appear. Pick `Auto` to let Video.js choose by bandwidth, or lock one level such as `720p`. A plain file has one level, so neither shows.

::component-preview
---

name: media-player/hls
align: center
customize: true
---

::

### YouTube

Set a YouTube address, such as a watch, share or Shorts link. YouTube keeps its own picture-in-picture off.

::component-preview
---

name: media-player/youtube
align: center
customize: true
---

::

### Vimeo

Set a Vimeo address.

::component-preview
---

name: media-player/vimeo
align: center
customize: true
---

::

### Audio

Use `MediaPlayerAudio` and leave out the video. The bar stays on screen.

::component-preview
---

name: media-player/audio
align: center
customize: true
---

::
