import { track } from "@vercel/analytics";

// Track navigation clicks
export const trackNavClick = (section: string) => {
  track("nav_click", { section });
};

// Track CTA button clicks
export const trackCTAClick = (button: string) => {
  track("cta_click", { button });
};

// Track external link clicks
export const trackExternalLink = (platform: string, url: string) => {
  track("external_link", { platform, url });
};

// Track project clicks
export const trackProjectClick = (project: string) => {
  track("project_click", { project });
};

// Track section views (for scroll tracking)
export const trackSectionView = (section: string) => {
  track("section_view", { section });
};

