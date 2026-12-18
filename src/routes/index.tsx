import { createFileRoute } from "@tanstack/react-router";

import { Logo } from "../components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abstract app" },
      {
        name: "description",
        content: "Describe what you want to build in the chat and Abstract will write it live.",
      },
      { property: "og:title", content: "Abstract app" },
      {
        property: "og:description",
        content: "Describe what you want to build in the chat and Abstract will write it live.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <Logo className="mx-auto mb-5 h-16 w-16" />
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Your app starts here
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Describe what you want to build in the chat and Abstract will write it live.
        </p>
      </div>
    </main>
  );
}
