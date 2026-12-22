import type { AudioMarker } from "./types";

/** The speeds that the list and the keys offer. */
export const AUDIO_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

/** `75` becomes `1:15`, and `3725` becomes `1:02:05`. */
export function formatAudioTime(seconds: number): string {
  const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = String(total % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${secs}` : `${minutes}:${secs}`;
}

/** The time in words, for screen readers: `75` becomes `1 minute 15 seconds`. */
export function spokenAudioTime(seconds: number): string {
  const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const unit = (value: number, name: string) => `${value} ${name}${value === 1 ? "" : "s"}`;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const parts = [
    hours ? unit(hours, "hour") : "",
    minutes ? unit(minutes, "minute") : "",
    total % 60 || total < 60 ? unit(total % 60, "second") : "",
  ];
  return parts.filter(Boolean).join(" ");
}

/** What a seek slider says: `1 minute of 3 minutes`, then the marker (chapter) that holds it. */
export function seekValueText(time: number, duration: number, markers: AudioMarker[]): string {
  const title = markers.filter((item) => item.start <= time + 0.01).pop()?.title;
  const text = `${spokenAudioTime(time)} of ${spokenAudioTime(duration)}`;
  return title ? `${text}, ${title}` : text;
}
