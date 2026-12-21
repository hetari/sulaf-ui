import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "announcement",
  title: "Announcement",
  categories: ["feedback"],
  description:
    "A pill or full-width banner that says what is new, with a tag, an optional ASCII background, a light that runs round it and a close button.",
  meta: {
    docs: {
      whenToUse: [
        "One line of news above a headline, such as a release or a maintenance window.",
        "A strip across the top of a site, above the header, with variant banner.",
      ],
      avoid: [
        "A message about the current task or an error: use the shadcn-vue Alert.",
        "A message that goes away on its own: use the shadcn-vue Sonner.",
        "A label for a status or a count: use the shadcn-vue Badge.",
      ],
      anatomy: `<Announcement>
  <AnnouncementTag />
  <AnnouncementMedia />
  <AnnouncementContent>
    <AnnouncementTitle />
    <AnnouncementDescription />
  </AnnouncementContent>
  <AnnouncementArrow />
  <AnnouncementClose />
</Announcement>`,
    },
  },
});
