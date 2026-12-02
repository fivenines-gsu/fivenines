// Site-wide settings. Fill the env vars in web/.env (see .env.example).
export const config = {
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || "",
  interestFormUrl: import.meta.env.VITE_INTEREST_FORM_URL || "",
  // POST endpoint for the Join form (e.g. a Formspree form URL). Empty = fall back to the mail app.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "",
  githubUrl: import.meta.env.VITE_GITHUB_URL || "",
  // GoatCounter site code, e.g. "fivenines" for fivenines.goatcounter.com. Empty = no analytics.
  goatcounter: import.meta.env.VITE_GOATCOUNTER || "",
  liveSince: "2026-12-02T00:00:00-05:00",
  term: "Fall 2027",
};
