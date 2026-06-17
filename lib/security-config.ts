export interface SecurityMeasure {
  id: string;
  name: string;
  status: "PASS" | "FAIL";
  statusCode: string;
  description: string;
}

export const securityMeasures: SecurityMeasure[] = [
  {
    id: "headers",
    name: "Security Headers",
    status: "PASS",
    statusCode: "200 OK",
    description:
      "CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy configured in next.config.ts.",
  },
  {
    id: "dependencies",
    name: "Dependency Hygiene",
    status: "PASS",
    statusCode: "PASS",
    description:
      "npm audit run on install; dependencies pinned in package-lock.json for reproducible builds.",
  },
  {
    id: "external-links",
    name: "External Link Safety",
    status: "PASS",
    statusCode: "200 OK",
    description:
      "All external links use rel=\"noopener noreferrer\" to prevent tab-nabbing attacks.",
  },
  {
    id: "no-inline-scripts",
    name: "No Inline Scripts",
    status: "PASS",
    statusCode: "PASS",
    description:
      "Tailwind-only styling; no dangerouslySetInnerHTML or eval-based rendering.",
  },
  {
    id: "storage",
    name: "Form/Storage Safety",
    status: "PASS",
    statusCode: "PASS",
    description:
      "No localStorage or sessionStorage usage; no client-side credential persistence.",
  },
  {
    id: "https",
    name: "HTTPS Enforcement",
    status: "PASS",
    statusCode: "200 OK",
    description:
      "TLS enforced by Vercel/Netlify on deploy; HSTS applied at platform edge.",
  },
];
