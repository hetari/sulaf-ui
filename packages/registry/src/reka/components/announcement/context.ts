import { createContext } from "reka-ui";

import type { AnnouncementContext } from "./types";

export const [useAnnouncementContext, provideAnnouncementContext] =
  createContext<AnnouncementContext>("Announcement");
