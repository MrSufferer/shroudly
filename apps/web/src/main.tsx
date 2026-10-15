import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

// Throwaway UI is dev-only and never loads the financial application module.
const prototype = import.meta.env.DEV && new URLSearchParams(location.search).has("variant");
const Page = lazy(() => prototype ? import("./prototype/PrototypeApp") : import("./App"));
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><Suspense fallback={<p>Opening Shroudly…</p>}><Page /></Suspense></React.StrictMode>,
);
