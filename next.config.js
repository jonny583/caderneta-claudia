const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa não registra o worker sozinho: quem registra é components/registrar-sw.tsx.
  register: false,
  // Esse arquivo responde 404 no App Router e impede o worker de instalar.
  buildExcludes: [/app-build-manifest\.json$/],
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
