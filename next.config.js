// Regras do service worker. Valem na ordem: a primeira que combina com o pedido é a que manda.
// Atenção: o next-pwa copia estas funções para dentro do sw.js, então cada uma tem de ser
// autossuficiente (não pode usar variáveis de fora dela).
const runtimeCaching = [
  // 1. /api: só a rede. Os números do resumo nunca podem vir de cópia antiga.
  //    Compara pelo caminho (não pelo endereço inteiro), então vale em http e em https.
  {
    urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
    handler: "NetworkOnly",
  },

  // 2. Páginas abertas pelo navegador: rede primeiro; se a rede não responder em 3 s, usa a cópia.
  {
    urlPattern: ({ request }) => request.mode === "navigate",
    handler: "NetworkFirst",
    options: {
      cacheName: "paginas",
      networkTimeoutSeconds: 3,
      plugins: [
        {
          // Só guarda página que abriu de verdade. Se o servidor redirecionou (sem sessão,
          // o pedido foi mandado para /login), não guarda a tela de login no lugar do painel.
          cacheWillUpdate: async ({ response }) =>
            response && response.status === 200 && !response.redirected ? response : null,
        },
      ],
    },
  },

  // 3. Imagens, fontes, CSS e JS: cache primeiro. Os arquivos do Next têm o código no nome
  //    (mudou o arquivo, mudou o nome), então a cópia nunca fica velha.
  {
    urlPattern: ({ request }) => ["image", "font", "style", "script"].includes(request.destination),
    handler: "CacheFirst",
    options: {
      cacheName: "arquivos-estaticos",
      expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
    },
  },
];

const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa não registra o worker sozinho: quem registra é components/registrar-sw.tsx.
  register: false,
  // Esse arquivo responde 404 no App Router e impede o worker de instalar.
  buildExcludes: [/app-build-manifest\.json$/],
  runtimeCaching,
  // O next-pwa criaria, por conta própria, uma regra extra só para "/", na frente das de cima.
  dynamicStartUrl: false,
  cacheStartUrl: false,
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
