import { profile } from "@/content/portfolio";
import { contactSchema } from "@/lib/contact-schema";

export async function handleContactEmailRequest(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please check your contact form details." }, { status: 400 });
  }

  const apiKey = process.env["RESEND_API_KEY"];
  const fromEmail = process.env["CONTACT_FROM_EMAIL"];
  if (!apiKey || !fromEmail) {
    console.error("Contact email delivery is missing RESEND_API_KEY or CONTACT_FROM_EMAIL.");
    return Response.json({ error: "Contact email is not configured." }, { status: 503 });
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [profile.email],
        reply_to: parsed.data.email,
        subject: "New portfolio contact message",
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Subject: ${parsed.data.subject}`,
          "",
          "Message:",
          parsed.data.message,
        ].join("\n"),
      }),
    });
  } catch (error) {
    console.error("Contact email provider could not be reached.", error);
    return Response.json({ error: "Email delivery is temporarily unavailable." }, { status: 502 });
  }

  if (!response.ok) {
    console.error("Contact email provider rejected a message.", { status: response.status });
    return Response.json({ error: "Email delivery is temporarily unavailable." }, { status: 502 });
  }

  return Response.json({ sent: true });
}
