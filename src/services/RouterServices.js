// src/services/RouterService.js
import { useState, useEffect } from "react";

export function parseRoute() {
  const raw = (window.location.hash || "#/").replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);

  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "destinacije" && parts.length === 1)
    return { name: "destList" };
  if (parts[0] === "ture" && parts.length === 1) return { name: "tourList" };
  if (parts[0] === "destinacije" && parts[1])
    return { name: "destDetail", slug: parts[1] };
  if (parts[0] === "ture" && parts[1])
    return { name: "tourDetail", slug: parts[1] };
  if (parts[0] === "kontakt") return { name: "contact" };
  if (parts[0] === "rezervacija" && parts[1] && parts[2])
    return { name: "booking", tip: parts[1], slug: parts[2] };
  if (parts[0] === "ponuda") return { name: "home", focus: "ponuda" };

  return { name: "notfound" };
}

/**
 * Custom hook za praćenje hash ruta
 * @returns [route, navigate]
 */
export function useHashRoute() {
  const [route, setRoute] = useState(parseRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (to) => {
    window.location.hash = to.startsWith("#") ? to : "#" + to;
  };

  return [route, navigate];
}
