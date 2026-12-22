import { createFileRoute, redirect } from "@tanstack/react-router";

// No session exists yet, so logging out only returns to the sign-in page.
export const Route = createFileRoute("/logout")({
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
});
