export interface ReleaseHighlight {
  type: "New" | "Improved" | "Fixed";
  /** Rendered as HTML, so inline `<code>` is allowed. */
  text: string;
}

/** Changelog highlights keyed by GitHub release tag. Releases without an entry show their title. */
export const releaseHighlights: Record<string, ReleaseHighlight[]> = {
  "v2.0": [
    { type: "New", text: "Sign in with GitHub. An account is now required, and guest mode is removed." },
    { type: "New", text: "Personal and company organizations with teams, projects, and roles." },
    { type: "New", text: "Team invitations via <code>api-caffeine://</code> links." },
    {
      type: "Improved",
      text: "Live updates, online presence, a 90-day audit log, and a clear choice when saves conflict.",
    },
  ],
  "v1.31.2": [
    { type: "Improved", text: "Transitions across screens and tabs respect your system’s reduced-motion setting." },
    { type: "Improved", text: "Requests cancel immediately, and fast responses skip the loading spinner." },
  ],
  "v1.31.0": [
    { type: "New", text: "Edit pipeline steps in Config, Inputs, Outputs, Tests, and Advanced." },
    { type: "Improved", text: "Drafts are kept while you navigate, and preflight issues jump to the affected control." },
  ],
  "v1.3": [
    {
      type: "New",
      text: "Pipelines: chained request steps, response data mapping, assertions, and preflight checks.",
    },
  ],
  "1.21.2": [
    { type: "New", text: "Response schema tests with a JSON Schema editor and issue paths." },
    { type: "New", text: "JSON mind map, plus Pretty and Raw response views with search and copy." },
  ],
};
