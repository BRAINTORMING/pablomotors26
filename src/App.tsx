import { RouterProvider, createMemoryHistory } from "@tanstack/react-router";
import { useState } from "react";

import { getRouter } from "./router";

function createClientRouter() {
  const router = getRouter();
  // Sandboxed previews (about:srcdoc, blob:) have no real URL path and may block history and storage
  // access, so route in memory there. On a normal http(s) page the browser history is kept.
  if (typeof window !== "undefined" && !/^https?:$/.test(window.location.protocol)) {
    router.update({
      history: createMemoryHistory({ initialEntries: ["/"] }),
      scrollRestoration: false,
    });
  }
  return router;
}

// Client entry: mounts the same router and file routes (src/routes) that TanStack Start serves.
export default function App() {
  const [router] = useState(createClientRouter);
  return <RouterProvider router={router} />;
}
