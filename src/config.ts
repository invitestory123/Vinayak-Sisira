/**
 * ═══════════════════════════════════════════════════════════════
 *  TEMPLATE CONFIG — the ONLY file you edit per client.
 *  Swap names, dates, venue and links → deploy → done.
 * ═══════════════════════════════════════════════════════════════
 */

export interface WeddingEvent {
  id: string;
  label: string;      // small caps label
  title: string;      // script title
  dateLine: string;   // human readable date
  timeLine: string;   // human readable time
  startISO: string;   // ISO 8601 with +05:30 offset (IST)
  endISO: string;
  note?: string;
}

export const invite = {
  // ── Couple (Groom first) ────────────────────────────────
  groomFirst: "Vinayak V S",
  brideFirst: "Sisira M S",
  monogram: "V · S",
  hashtag: "#VinayakWedsSisira",
  greetingMalayalam: "ശുഭ വിവാഹം",
  greetingEnglish: "Shubha Vivaham",
  heroDateLine: "25 · 12 · 2026",

  // ── Families ────────────────────────────────────────────
  groomParents: "S/o Sri. P Vijayan and Smt. Santhi S",
  brideParents: "D/o Sri. P Muraleedharan and Smt. Sindhu N",
  coupleQuote:
    "Like sunflowers follow the light, we found our way to each other. And now, we choose to grow side by side.",
  couplePhotoUrl: "./assets/couple-photo.jpg",
  inviteMessage:
    "With the blessings of our parents and the grace of the Almighty, we joyfully invite you and your family to shower your love and blessings on our wedding celebrations.",

  // ── Music ───────────────────────────────────────────────
  songTitle: "Kanaa Kaangiren",
  youtubeVideoId: "UtbxruJ2r1w",
  songUrl: "./assets/song.mp3",

  // ── Event (IST, +05:30) ─────────────────────────────────
  countdownTargetISO: "2026-12-25T10:08:00+05:30",
  countdownLabel: "Until the Muhurtham",
  events: [
    {
      id: "muhurtham",
      label: "Wedding",
      title: "Muhurtham",
      dateLine: "Friday, 25 December 2026",
      timeLine: "10:08 – 10:30 AM",
      startISO: "2026-12-25T10:08:00+05:30",
      endISO: "2026-12-25T10:30:00+05:30",
      note: "Auspicious Muhurtham",
    },
  ] as WeddingEvent[],

  // ── Venue ───────────────────────────────────────────────
  venueName: "MMK Auditorium",
  venueAddress: "Sarathy Jn, Karicode, Kollam, Kerala",
  // Used for the embedded map preview
  mapsQuery: "MMK Auditorium, Sarathy Jn, Karicode, Kollam, Kerala",
  // Direct link provided for Get Directions
  mapsDirectUrl: "https://maps.app.goo.gl/iGphKKXfhGn38ZZH8?g_st=aw",

  // ── Footer ──────────────────────────────────────────────
  footerBlessing: "With love & blessings, two families become one",
  creditLine: "Crafted with ♥ by InviteStory · @invitestory.in",
};

// ── Derived helpers ───────────────────────────────────────
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  invite.mapsQuery
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export const mapsDirectionsUrl =
  invite.mapsDirectUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    invite.mapsQuery
  )}`;
