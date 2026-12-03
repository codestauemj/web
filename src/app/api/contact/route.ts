import nodemailer from "nodemailer";

const recipient = "codesta.uemj@uem.edu.in";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Please submit the form again." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const name = readString(fields.name);
  const email = readString(fields.email);
  const phone = readString(fields.phone);
  const subject = readString(fields.subject).replace(/[\r\n]/g, " ");
  const message = readString(fields.message);

  if (
    name.length < 2 ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    phone.length > 30 ||
    phone.replace(/\D/g, "").length < 7 ||
    subject.length < 2 ||
    subject.length > 120 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return Response.json(
      { message: "Please check your details and make sure your message is at least 10 characters." },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASS;
  const secureSetting = process.env.SMTP_SECURE?.trim().toLowerCase();

  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !user ||
    !password ||
    (secureSetting && secureSetting !== "true" && secureSetting !== "false")
  ) {
    console.error("Contact form email is unavailable: SMTP settings are missing or invalid.");
    return Response.json(
      { message: "Email is not available right now. Please contact us directly by email." },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: secureSetting ? secureSetting === "true" : port === 465,
    auth: { user, pass: password },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || user,
      to: recipient,
      replyTo: { name, address: email },
      subject: `Contact form: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form email delivery failed.", error);
    return Response.json(
      { message: "We couldn't send your message just now. Please try again or email us directly." },
      { status: 502 }
    );
  }

  return Response.json({ message: "Your message has been sent." });
}
