import { appendFile } from "node:fs/promises";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function mockEmailEnabled() {
  return process.env.HOUYAT_MOCK_EMAIL === "1";
}

function mockEmailPath() {
  return process.env.HOUYAT_MOCK_EMAIL_PATH?.trim() || "/tmp/houyat-mock-emails.jsonl";
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function htmlRows(rows: Array<[string, string | number | boolean | null | undefined]>) {
  return rows
    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== "")
    .map(
      ([label, value]) =>
        `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(String(value)).replace(/\n/g, "<br>")}</p>`,
    )
    .join("\n");
}

export function resendConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim(),
  );
}

export async function sendStudioEmail({
  subject,
  html,
  replyTo,
}: {
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: boolean; configured: boolean }> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() ?? "";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";

  if (mockEmailEnabled()) {
    try {
      await appendFile(
        mockEmailPath(),
        `${JSON.stringify({
          mocked: true,
          subject,
          html,
          replyTo: replyTo && EMAIL.test(replyTo) ? replyTo : null,
          to: "owner-inbox",
        })}\n`,
      );
      return { ok: true, configured: true };
    } catch {
      console.error("Mock email write failed");
      return { ok: false, configured: true };
    }
  }

  if (!apiKey || !toEmail || !fromEmail) {
    return { ok: false, configured: false };
  }

  const payload: Record<string, unknown> = {
    from: fromEmail,
    to: [toEmail],
    subject,
    html,
  };
  if (replyTo && EMAIL.test(replyTo)) {
    payload.reply_to = replyTo;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      const status = typeof result === "object" && result && "statusCode" in result ? result.statusCode : response.status;
      console.error("Resend error:", status);
      return { ok: false, configured: true };
    }
    return { ok: true, configured: true };
  } catch {
    console.error("Contact email error");
    return { ok: false, configured: true };
  }
}

export function submissionAcceptedWithoutMail() {
  return process.env.NODE_ENV !== "production";
}
