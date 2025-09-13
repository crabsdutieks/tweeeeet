import { createRoot } from "react-dom/client";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import "./index.css";
import App from "./App";

const convexUrl =
  import.meta.env.VITE_CONVEX_URL ||
  (import.meta as any).env?.NEXT_PUBLIC_CONVEX_URL ||
  "https://next-ermine-728.convex.cloud";

console.log("Convex URL used:", convexUrl);

const convex = new ConvexReactClient(convexUrl);

createRoot(document.getElementById("root")!).render(
  <ConvexAuthProvider client={convex}>
    <App />
  </ConvexAuthProvider>,
);
