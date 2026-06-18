import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  budget?: unknown;
  timeline?: unknown;
  question?: unknown;
};

function clean(value: unknown): string {
  return String(value ?? "").trim();
}

function requireField(value: string, label: string): string {
  if (!value) {
    throw new Error(`${label} is required.`);
  }

  return value;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;

    const name = requireField(clean(payload.name), "Name");
    const email = requireField(clean(payload.email), "Email");
    const projectType = requireField(clean(payload.projectType), "Project type");
    const budget = requireField(clean(payload.budget), "Budget");
    const timeline = requireField(clean(payload.timeline), "Timeline");
    const question = requireField(clean(payload.question), "Question");

    const host = process.env.SMTP_HOST ?? "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT ?? "465");
    const user = process.env.SMTP_USER ?? "naolbayisa534@gmail.com";
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM_EMAIL ?? user;
    const to = process.env.CONTACT_TO_EMAIL ?? "naolbayisa534@gmail.com";

    if (!pass) {
      return Response.json(
        {
          ok: false,
          message:
            "SMTP_PASS is missing. Add your email account app password to enable sending.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      "Question / project details:",
      question,
    ].join("\n");

    await transporter.sendMail({
      from: `Portfolio Contact <${from}>`,
      to,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text,
    });

    return Response.json({
      ok: true,
      message: "Your message was sent to Naol's inbox.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to send message.";

    return Response.json(
      {
        ok: false,
        message,
      },
      { status: 400 },
    );
  }
}
