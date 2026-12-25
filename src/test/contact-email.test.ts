import { afterEach, describe, expect, it, vi } from "vitest";

import { handleContactEmailRequest } from "@/lib/contact-email.server";

const validMessage = {
  name: "Asha",
  email: "asha@example.com",
  subject: "Hello",
  message: "Hi Divya",
};

function post(body: unknown): Request {
  return new Request("https://portfolio.example/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("contact email endpoint", () => {
  it("validates submissions on the server", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleContactEmailRequest(post({ ...validMessage, email: "invalid" }));

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("emails valid submissions using server-only credentials", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test_secret");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Portfolio <contact@example.com>");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleContactEmailRequest(post(validMessage));

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer re_test_secret",
        }),
        body: JSON.stringify({
          from: "Portfolio <contact@example.com>",
          to: ["divyalakshmipenuboyina@gmail.com"],
          reply_to: "asha@example.com",
          subject: "New portfolio contact message",
          text: "Name: Asha\nEmail: asha@example.com\nSubject: Hello\n\nMessage:\nHi Divya",
        }),
      }),
    );
  });

  it("reports missing email configuration", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("CONTACT_FROM_EMAIL", "");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await handleContactEmailRequest(post(validMessage));

    expect(response.status).toBe(503);
    expect(errorSpy).toHaveBeenCalled();
  });

  it("reports provider failures without claiming the message was sent", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test_secret");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Portfolio <contact@example.com>");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 403 })));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await handleContactEmailRequest(post(validMessage));

    expect(response.status).toBe(502);
    expect(errorSpy).toHaveBeenCalled();
  });
});
