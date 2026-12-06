import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import inquiryConfig from "./inquiry-config.json";

const inquiryOrigin = inquiryConfig.workerOrigin;
if (inquiryOrigin && !/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(inquiryOrigin)) {
  throw new Error("inquiry-config.json must use an HTTPS Workers origin without a path.");
}

const scriptSources = [
  "'self'",
  "https://www.googletagmanager.com",
  "https://www.googleadservices.com",
  "https://www.clarity.ms",
].join(" ");

const imgSources = [
  "'self'",
  "data:",
  "blob:",
  "https://www.google-analytics.com",
  "https://www.googletagmanager.com",
  "https://googleads.g.doubleclick.net",
  "https://www.googleadservices.com",
  "https://*.clarity.ms",
].join(" ");

const connectSources = [
  "'self'",
  inquiryOrigin,
  "https://www.google-analytics.com",
  "https://analytics.google.com",
  "https://www.googletagmanager.com",
  "https://googleads.g.doubleclick.net",
  "https://www.clarity.ms",
  "https://*.clarity.ms",
]
  .filter(Boolean)
  .join(" ");

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  define: {
    __INQUIRY_ORIGIN__: JSON.stringify(inquiryOrigin),
  },
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "127.0.0.1",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react(), {
    name: 'production-security-policy',
    apply: 'build',
    // Pages cannot set custom response headers. These policies work in HTML;
    // frame-ancestors and nosniff require real headers and must not go here.
    transformIndexHtml() {
      return [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: `default-src 'self'; script-src ${scriptSources}; style-src 'self' 'unsafe-inline'; img-src ${imgSources}; font-src 'self'; media-src 'self' blob:; connect-src ${connectSources}; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'` }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
      ];
    },
  }],
});
