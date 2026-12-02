// Site-wide settings. Fill the env vars in web/.env (see .env.example).
export const config = {
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || "",
  interestFormUrl: import.meta.env.VITE_INTEREST_FORM_URL || "",
  githubUrl: import.meta.env.VITE_GITHUB_URL || "",
  term: "Fall 2027",
};
