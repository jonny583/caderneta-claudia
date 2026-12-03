"use client";

import { useEffect } from "react";

// Registra o service worker (só em produção) e guarda a página atual no cache "paginas",
// para o app instalado conseguir abrir sem internet.
export function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {});

    navigator.serviceWorker.ready
      .then(async () => {
        const resposta = await fetch(window.location.href);
        // Redirecionada = sem sessão (foi mandada para /login): não vale guardar.
        if (!resposta.ok || resposta.redirected) return;
        const cache = await caches.open("paginas");
        await cache.put(window.location.href, resposta);
      })
      .catch(() => {});
  }, []);

  return null;
}
