// src/config/site.js
// Hosted project demo links use VITE_PROJECT_DEMO_DOMAIN (for example,
// "example.com"). During local development, demos resolve to loopback hosts.
const projectDemoDomain = import.meta.env.VITE_PROJECT_DEMO_DOMAIN?.trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/$/, "");

/**
 * Create a demo URL for a project's subdomain. Local development uses
 * http://<subdomain>.localhost/; hosted builds need VITE_PROJECT_DEMO_DOMAIN.
 * Returns null when a hosted build has no configured demo domain.
 */
export const projectDemoUrl = (subdomain) => {
    if (!subdomain) return null;
    if (import.meta.env.DEV) return `http://${subdomain}.localhost/`;
    if (!projectDemoDomain) return null;
    return `https://${subdomain}.${projectDemoDomain}/`;
};
