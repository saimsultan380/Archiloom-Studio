import { NextResponse } from "next/server";
import { planOptions } from "@/data/packages";
import { studio } from "@/data/site";
import { contactSchema } from "@/lib/contact-schema";

const allowedFileTypes = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/zip",
  "application/x-zip-compressed",
]);

const maxFileBytes = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let payload: unknown;
  let file: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      payload = JSON.parse(String(form.get("payload") ?? ""));
      const attached = form.get("file");
      file = attached instanceof File && attached.size > 0 ? attached : null;
    } else {
      payload = await request.json();
    }
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  if (file) {
    if (file.size > maxFileBytes) {
      return NextResponse.json(
        { ok: false, message: "Attachment must be 8 MB or smaller." },
        { status: 400 },
      );
    }
    if (file.type && !allowedFileTypes.has(file.type)) {
      return NextResponse.json(
        { ok: false, message: "Attach a PDF, image, or ZIP." },
        { status: 400 },
      );
    }
  }

  const planLabel = planOptions.find((option) => option.value === parsed.data.plan)?.label;
  const resendKey = process.env.RESEND_API_KEY;
  let delivered = false;

  if (resendKey) {
    const lines = [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone / WhatsApp: ${parsed.data.phone}` : null,
      parsed.data.company ? `Company: ${parsed.data.company}` : null,
      planLabel ? `Selected Package: ${planLabel}` : null,
      `Service: ${parsed.data.service}`,
      `Role: ${parsed.data.role}`,
      `Project Type: ${parsed.data.projectType}`,
      `Location: ${parsed.data.location}`,
      parsed.data.area ? `Area: ${parsed.data.area}` : null,
      `Stage: ${parsed.data.stage}`,
      `Deliverables: ${parsed.data.deliverables.join(", ")}`,
      `Budget: ${parsed.data.budget}`,
      `Timeline: ${parsed.data.timeline}`,
      parsed.data.referral ? `Heard About Us: ${parsed.data.referral}` : null,
      parsed.data.nda ? "NDA Requested: Yes — send NDA before sharing files" : null,
      "",
      "Project Detail:",
      parsed.data.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const attachments = file
      ? [
          {
            filename: file.name || "attachment",
            content: Buffer.from(await file.arrayBuffer()).toString("base64"),
          },
        ]
      : undefined;

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Archiloom Studio <onboarding@resend.dev>",
        to: [studio.email],
        reply_to: parsed.data.email,
        subject: `New ${planLabel ? `${planLabel} ` : ""}Enquiry from ${parsed.data.name}`,
        text: lines,
        attachments,
      }),
    }).catch(() => null);

    delivered = Boolean(emailRes?.ok);
  }

  return NextResponse.json({ ok: true, delivered, recipient: studio.email });
}
