export { default as AudioPlayer } from "./AudioPlayer.vue";
export { default as AudioPlayerCover } from "./AudioPlayerCover.vue";
export { default as AudioPlayerPlay } from "./AudioPlayerPlay.vue";
export { default as AudioPlayerSeek } from "./AudioPlayerSeek.vue";
export { default as AudioPlayerSpeed } from "./AudioPlayerSpeed.vue";
export { default as AudioPlayerTime } from "./AudioPlayerTime.vue";
export { default as AudioPlayerVolume } from "./AudioPlayerVolume.vue";
export { default as AudioPlayerHover } from "./AudioPlayerHover.vue";
export { useScrubPause, useSeekSlider } from "./useSeekSlider";
export { formatAudioTime, seekValueText, spokenAudioTime } from "./format";
export { useAudio } from "./useAudio";
export { injectAudioPlayerContext } from "./context";
export type { AudioPlayerContext } from "./context";
export type {
  AudioMarker,
  AudioPlayerCoverProps,
  AudioPlayerEmits,
  AudioPlayerHoverProps,
  AudioPlayerPlayProps,
  AudioPlayerProps,
  AudioPlayerSeekEmits,
  AudioPlayerSeekProps,
  AudioPlayerSpeedEmits,
  AudioPlayerSpeedProps,
  AudioPlayerTimeProps,
  AudioPlayerVolumeProps,
  AudioRegion,
  AudioSource,
  AudioStatus,
  UseAudioOptions,
} from "./types";
