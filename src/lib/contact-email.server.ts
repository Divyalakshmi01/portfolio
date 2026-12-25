
import { profile } from "@/content/portfolio";
import { contactSchema } from "@/lib/contact-schema";

export async function handleContactEmailRequest(
  request: Request,
): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Please check your contact form details." },
      { status: 400 },
    );
  }

  // Emailvyn configuration
  const apiKey = process.env["EMAILVYN_API_KEY"];
  const fromEmail = process.env["EMAILVYN_FROM_EMAIL"];

  // Your receiving address comes from your portfolio profile
  const toEmail = profile.email;

  if (!apiKey || !fromEmail || !toEmail) {
    console.error(
      "Missing EMAILVYN_API_KEY, EMAILVYN_FROM_EMAIL, or recipient email.",
    );

    return Response.json(
      { error: "Contact email is not configured." },
      { status: 503 },
    );
  }

  let response: Response;

  try {
    response = await fetch(
      "https://api.emailvyn.com/v1/messages",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: parsed.data.email,
          subject: `Portfolio Contact: ${parsed.data.subject}`,
          text: [
            "New portfolio contact message",
            "",
            `Name: ${parsed.data.name}`,
            `Email: ${parsed.data.email}`,
            `Subject: ${parsed.data.subject}`,
            "",
            "Message:",
            parsed.data.message,
          ].join("\n"),
        }),
      },
    );
  } catch (error) {
    console.error("Emailvyn API could not be reached.", error);

    return Response.json(
      { error: "Email delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const errorDetails = await response.text();

    console.error("Emailvyn rejected the email:", {
      status: response.status,
      details: errorDetails,
    });

    return Response.json(
      { error: "Email delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  return Response.json({ sent: true });
}
