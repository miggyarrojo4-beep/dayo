export const appConfig = {
  brand: {
    name: import.meta.env.VITE_APP_NAME || "Dayo's Kitchen Pickleball Court",
    shortName: import.meta.env.VITE_APP_SHORT_NAME || "Dayo's",
    tagline: import.meta.env.VITE_APP_TAGLINE || "Calauag's Premier Pickleball Court",
    headlineLine1: import.meta.env.VITE_APP_HEADLINE_LINE_1 || "Play Pickleball",
    headlineLine2: import.meta.env.VITE_APP_HEADLINE_LINE_2 || "At Dayo's",
    description:
      import.meta.env.VITE_APP_DESCRIPTION ||
      "Experience dedicated indoor and covered pickleball courts in Brgy. Mulay, Calauag, Quezon. USA Pickleball regulation nets, high-grip cushioned flooring, and crisp lighting.",
    venueImage:
      import.meta.env.VITE_APP_HERO_IMAGE ||
      "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
  },
  venue: {
    location: import.meta.env.VITE_VENUE_LOCATION || "Brgy. Mulay, Calauag, Quezon",
    phone: import.meta.env.VITE_VENUE_PHONE || "",
    email: import.meta.env.VITE_VENUE_EMAIL || "",
    mapUrl: import.meta.env.VITE_VENUE_MAP_URL || "",
  },
  stats: [
    {
      value: import.meta.env.VITE_STAT_COURTS || "4",
      label: import.meta.env.VITE_STAT_COURTS_LABEL || "Bookable Courts",
    },
    {
      value: import.meta.env.VITE_STAT_MEMBERS || "500+",
      label: import.meta.env.VITE_STAT_MEMBERS_LABEL || "Local Players",
    },
    {
      value: import.meta.env.VITE_STAT_HOURS || "Daily",
      label: import.meta.env.VITE_STAT_HOURS_LABEL || "Open Schedule",
    },
  ],
  payments: {
    gcashAccountName: import.meta.env.VITE_GCASH_ACCOUNT_NAME || "DAYO'S KITCHEN",
    gcashAccountNumber: import.meta.env.VITE_GCASH_ACCOUNT_NUMBER || "",
  },
};
