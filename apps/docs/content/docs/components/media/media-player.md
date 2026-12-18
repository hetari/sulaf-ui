---
title: Media Player
description: A video and audio player built on Video.js, with composable controls for files, HLS, YouTube and Vimeo.
new: true
component: true
links:
  Video.js:
    Video.js 10: https://videojs.org/docs/framework/html/llms.txt
  Reka UI:
    Slider: https://reka-ui.com/docs/components/slider
    DropdownMenu: https://reka-ui.com/docs/components/dropdown-menu
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Dropdown Menu: https://www.shadcn-vue.com/docs/components/dropdown-menu
    Slider: https://www.shadcn-vue.com/docs/components/slider
    Tooltip: https://www.shadcn-vue.com/docs/components/tooltip
item: reka/media-player
---

::component-preview
---

name: media-player/basic
align: center
customize: true
replay: true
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
replay: true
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
      <div class="flex flex-wrap items-center gap-1">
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

Built on top of [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip).

The root. It has a 16:9 ratio and the full width. Set another size with `class`. It renders the Video.js `media-container` element, so fullscreen shows the controls too.

| Prop               | Type                                  | Default             | Description                                                                    |
| :----------------- | :------------------------------------ | :------------------ | :----------------------------------------------------------------------------- |
| `label`            | `string`                              | `"Media player"`    | Name of the player for screen readers.                                         |
| `variant`          | `'default' \| 'neutral' \| 'minimal'` | `"default"`         | The look of the player. See Skins.                                             |
| `hotkeys`          | `boolean`                             | `true`              | Turns the built-in keyboard shortcuts on or off.                               |
| `disableAnimation` | `boolean`                             | `false`             | Turns all animation off. Reduced motion is followed even when this is `false`. |
| `dir`              | `'ltr' \| 'rtl'`                      | —                   | Reading direction. Defaults to the `ConfigProvider` value.                     |
| `as`               | `AsTag \| Component`                  | `"media-container"` | Element or component to render.                                                |
| `asChild`          | `boolean`                             | `false`             | Merges the root into its child.                                                |

| Event              | Payload                             | Description                  |
| :----------------- | :---------------------------------- | :--------------------------- |
| `play`             | —                                   | Playback started.            |
| `pause`            | —                                   | Playback paused.             |
| `ended`            | —                                   | The media reached the end.   |
| `error`            | `{ code: number; message: string }` | The media failed to play.    |
| `fullscreenChange` | `boolean`                           | Fullscreen turned on or off. |

A click on the picture plays or pauses. A double click turns fullscreen on or off.

| Data Attribute           | Value                          |
| :----------------------- | :----------------------------- |
| `[data-paused]`          | Present when paused            |
| `[data-fullscreen]`      | Present in fullscreen          |
| `[data-controls-hidden]` | Present when the controls hide |

### MediaPlayerVideo

The video. It picks the engine from `src`.

| Prop          | Type                                      | Default | Description                                         |
| :------------ | :---------------------------------------- | :------ | :-------------------------------------------------- |
| `src`         | `string`                                  | —       | A file, HLS, YouTube or Vimeo address.              |
| `source`      | `MediaPlayerSource`                       | —       | Engine options. See Engine options.                 |
| `kind`        | `'file' \| 'hls' \| 'youtube' \| 'vimeo'` | —       | The kind of source. Read from `src` when not set.   |
| `poster`      | `string`                                  | —       | Image shown before playback.                        |
| `placeholder` | `string`                                  | —       | Small image shown behind the poster while it loads. |
| `autoplay`    | `boolean`                                 | `false` | Starts playback on its own. Browsers need `muted`.  |
| `loop`        | `boolean`                                 | `false` | Restarts at the end.                                |
| `muted`       | `boolean`                                 | `false` | Starts without sound.                               |
| `preload`     | `'none' \| 'metadata' \| 'auto'`          | —       | How much to load before playback.                   |
| `crossorigin` | `'anonymous' \| 'use-credentials'`        | —       | CORS mode. Needed for captions from another origin. |
| `playsinline` | `boolean`                                 | `true`  | Plays inline on iOS.                                |

Any other attribute, property or event of the [Video.js media element](https://videojs.org/docs/framework/html/reference/components/video) goes to the element too, such as `controlslist`, `disablepictureinpicture`, `stream-type` or `@loadedmetadata`.

```vue
<MediaPlayerVideo src="/video.mp4" disablepictureinpicture @loadedmetadata="onReady" />
```

Put `<track>` elements in the default slot to add captions to a file.

```vue
<MediaPlayerVideo src="/video.mp4">
  <track kind="captions" src="/captions-en.vtt" srclang="en" label="English" default />
</MediaPlayerVideo>
```

#### Engine options

`source` holds the options of the engine that plays the media: hls.js settings and DRM for HLS, [player parameters](https://developers.google.com/youtube/player_parameters) for YouTube, [embed parameters](https://developer.vimeo.com/player/sdk/embed) for Vimeo. It is typed from Video.js, so your editor completes every option. A plain file has no engine, so it ignores `source`.

```vue
<MediaPlayerVideo
  :source="{
    src: 'https://example.com/stream.m3u8',
    maxAutoResolution: '720p',
  }"
/>

<MediaPlayerVideo
  :source="{
    src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    engine: { youtube: { hl: 'de', cc_load_policy: 1 } },
  }"
/>
```

### MediaPlayerAudio

An audio file or HLS stream with no picture. It takes `src`, `source`, `autoplay`, `loop`, `muted`, `preload` and `crossorigin`, and passes any other attribute or event to the element. Use it with `MediaPlayerControls` and no video.

### MediaPlayerControls

The bar that holds the controls.

| Prop       | Type                 | Default | Description                                                       |
| :--------- | :------------------- | :------ | :---------------------------------------------------------------- |
| `autoHide` | `boolean`            | `true`  | Hides the bar while playing, after a short time without activity. |
| `as`       | `AsTag \| Component` | `"div"` | Element or component to render.                                   |
| `asChild`  | `boolean`            | `false` | Merges the bar into its child.                                    |

| Data Attribute   | Value                      |
| :--------------- | :------------------------- |
| `[data-visible]` | Present when the bar shows |

### Controls

The buttons are built on top of [Button](https://www.shadcn-vue.com/docs/components/button) and [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip). The settings and quality menus use [Dropdown Menu](https://www.shadcn-vue.com/docs/components/dropdown-menu), and the volume control uses [Slider](https://www.shadcn-vue.com/docs/components/slider). The retry button of `MediaPlayerError` is a [Button](https://www.shadcn-vue.com/docs/components/button) too.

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
| `MediaPlayerHotkey`     | Binds a key to an action. See Keyboard shortcuts.                                 |
| `MediaPlayerConsumer`   | Gives the player to its slot, to build anything. See Do anything with Video.js.   |

The buttons take `label` for the name and tooltip, and `disabled`. Every control takes `class`.

| Data Attribute       | Value                                                                                                                                                                                 |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `[data-state]`       | `"closed" \| "delayed-open" \| "instant-open"` (tooltip) on `Play`, `SeekButton`, `Loop`, `Captions`, `Pip` and `Fullscreen`; `"open" \| "closed"` (menu) on `Quality` and `Settings` |
| `[data-disabled]`    | Present on `Seek` when disabled or with no duration                                                                                                                                   |
| `[data-orientation]` | `"horizontal"` on `Seek`                                                                                                                                                              |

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

| Name                       | Shape | Description                                  |
| :------------------------- | :---- | :------------------------------------------- |
| `MediaPlayerProps`         | —     | Props of `MediaPlayer`.                      |
| `MediaPlayerEmits`         | —     | Events of `MediaPlayer`.                     |
| `MediaPlayerVideoProps`    | —     | Props of `MediaPlayerVideo`.                 |
| `MediaPlayerSource`        | —     | The structured `source` with engine options. |
| `MediaPlayerAudioProps`    | —     | Props of `MediaPlayerAudio`.                 |
| `MediaPlayerControlsProps` | —     | Props of `MediaPlayerControls`.              |
| `MediaPlayerSourceKind`    | —     | The kinds of source.                         |
| `MediaPlayerStore`         | —     | The Video.js store of the player.            |
| `MediaPlayerState`         | —     | A frozen copy of the state of the store.     |

### Package exports

::package-exports{item="reka/media-player"}
::

## Examples

### HLS and quality

Set an `.m3u8` address. The stream lists its quality levels, so `MediaPlayerQuality` and the Quality item of `MediaPlayerSettings` appear. Pick `Auto` to let Video.js choose by bandwidth, or lock one level such as `720p`. A plain file has one level, so neither shows.

::component-preview
---

name: media-player/hls
align: center
customize: true
replay: true
---

::

### YouTube

Set a YouTube address, such as a watch, share or Shorts link. YouTube keeps its own picture-in-picture off.

::component-preview
---

name: media-player/youtube
align: center
customize: true
replay: true
---

::

### Vimeo

Set a Vimeo address.

::component-preview
---

name: media-player/vimeo
align: center
customize: true
replay: true
---

::

### Audio

Use `MediaPlayerAudio` and leave out the video. The bar stays on screen.

::component-preview
---

name: media-player/audio
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the controls, overlays, icons, menus and tooltips change at once, and the loading spinner stays still.

::component-preview
---

name: media-player/no-animation
align: center
customize: true
replay: true
---

::

## Guides

Each guide matches a [Video.js guide](https://videojs.org/docs/framework/html/llms.txt). The player in each demo shows its state live, so you see a change the moment it happens, and playback keeps going.

### Quality

`MediaPlayerQuality` lists the levels of an HLS stream. For your own control, read `player.qualities`, `player.quality` and `player.activeRendition`, and call `player.setQuality(id)`. Use `'auto'` to let Video.js choose again. Set `maxAutoResolution` in `source` to cap the automatic level. See the [quality guide](https://videojs.org/docs/framework/html/guides/quality).

::component-preview
---

name: media-player/quality
align: center
replay: true
---

::

### Captions and subtitles

Put `<track>` elements in `MediaPlayerVideo`. `MediaPlayerCaptions` toggles them and the Settings menu picks a language. A file from another origin needs CORS and `crossorigin="anonymous"`. See the [captions guide](https://videojs.org/docs/framework/html/guides/captions).

::component-preview
---

name: media-player/captions
align: center
replay: true
---

::

### Poster and loading placeholder

`poster` is the image before playback. `placeholder` is a small image that shows behind it while the poster loads, such as a tiny blurred copy. Use `preload="none"` to load nothing until play. See the [poster guide](https://videojs.org/docs/framework/html/guides/poster).

::component-preview
---

name: media-player/poster
align: center
customize: true
replay: true
---

::

### Keyboard shortcuts

The built-in keys are listed in Keyboard. Set `:hotkeys="false"` on `MediaPlayer` to remove them, then add `MediaPlayerHotkey` for each key you want. A key with a modifier looks like `Shift+ArrowRight`. Your keys win over the built-in ones. See the [shortcuts guide](https://videojs.org/docs/framework/html/guides/keyboard-shortcuts).

::component-preview
---

name: media-player/shortcuts
align: center
replay: true
---

::

| Prop     | Type                                    | Description                                                        |
| :------- | :-------------------------------------- | :----------------------------------------------------------------- |
| `keys`   | `string`                                | The key, such as `m`, `Space`, `ArrowRight` or `Shift+Arrow…`      |
| `action` | `MediaPlayerAction \| (player) => void` | A named action, or a function that gets the player.                |
| `value`  | `number`                                | The step or percent for `seekStep`, `volumeStep`, `seekToPercent`. |

Named actions: `togglePaused`, `toggleMuted`, `toggleFullscreen`, `toggleSubtitles`, `togglePictureInPicture`, `seekStep`, `volumeStep`, `seekToPercent`, `speedUp` and `speedDown`.

### Do anything with Video.js

Every Video.js feature is open to you. `MediaPlayerConsumer` gives the player to its slot, and `injectMediaPlayerContext` does the same in a script. The player has live refs (`paused`, `currentTime`, `volume`, `playbackRate`, `textTracks`, `renditions` and more), the whole `state`, and the Video.js `store`. `player.run` calls any [store action](https://videojs.org/docs/framework/html/reference/api/player-store) and ignores a rejected `play()`.

```vue
<MediaPlayerConsumer v-slot="{ player }">
  <button @click="player.run((s) => s.setPlaybackRate(2))">
    {{ player.playbackRate.value }}x
  </button>
  <p>{{ player.state.value?.currentTime }}</p>
</MediaPlayerConsumer>
```

Put it anywhere inside `MediaPlayer`. For the media element itself (events, `controlslist`, DRM and so on), set attributes, events and `source` on `MediaPlayerVideo`. For the references, use the [Video.js docs](https://videojs.org/docs/framework/html/llms.txt).

## Accessibility

### Keyboard Interactions

The seek bar and the volume bar follow the [WAI-ARIA Slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/). These keys work while focus is inside the player.

| Key                        | Description                      |
| :------------------------- | :------------------------------- |
| `Space` / `K`              | Play or pause.                   |
| `ArrowLeft` / `ArrowRight` | Seek 5 seconds back or forward.  |
| `J` / `L`                  | Seek 10 seconds back or forward. |
| `ArrowUp` / `ArrowDown`    | Raise or lower the volume.       |
| `M`                        | Mute or unmute.                  |
| `F`                        | Turn fullscreen on or off.       |
| `C`                        | Turn captions on or off.         |
| `0` to `9`                 | Jump to that tenth of the media. |
| `Home` / `End`             | Jump to the start or the end.    |
