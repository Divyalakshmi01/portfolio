import { createFileRoute } from "@tanstack/react-router";

import { handleContactEmailRequest } from "@/lib/contact-email.server";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: ({ request }) => handleContactEmailRequest(request),
    },
  },
});
