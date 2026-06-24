import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const TO = "exports@gwagroimpex.com";
const FROM = "G&W Agro Impex <noreply@gwagroimpex.com>";

// ─── Schemas ─────────────────────────────────────────────────────────────────

export const productInquirySchema = z.object({
  productName: z.string(),
  productImage: z.string(),
  quantity: z.string(),
  unit: z.string(),
  deliveryCountry: z.string(),
  remarks: z.string(),
  name: z.string(),
  company: z.string(),
  email: z.string().email(),
  phonePrefix: z.string(),
  phone: z.string(),
});

export const contactInquirySchema = z.object({
  name: z.string(),
  company: z.string(),
  email: z.string().email(),
  phonePrefix: z.string(),
  phone: z.string(),
  reason: z.string(),
  message: z.string(),
});

export type ProductInquiryData = z.infer<typeof productInquirySchema>;
export type ContactInquiryData = z.infer<typeof contactInquirySchema>;

// ─── Server Functions ─────────────────────────────────────────────────────────

export const sendProductInquiry = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => productInquirySchema.parse(raw))
  .handler(async ({ data }) => {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: data.email,
      subject: `Product Inquiry: ${data.productName} — ${data.company}`,
      html: productInquiryHtml(data),
    });

    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const sendContactInquiry = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => contactInquirySchema.parse(raw))
  .handler(async ({ data }) => {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: data.email,
      subject: `${data.reason}: ${data.name} from ${data.company}`,
      html: contactInquiryHtml(data),
    });

    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ─── Email Templates ──────────────────────────────────────────────────────────

function base(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:#2E7D32;padding:28px 32px;">
            <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.3px;">G&amp;W Agro Impex</p>
            <p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.75);letter-spacing:2px;text-transform:uppercase;">Agriculture Machinery Export</p>
          </td>
        </tr>

        <!-- Body -->
        ${body}

        <!-- Footer -->
        <tr>
          <td style="background:#f9f9f9;border-top:1px solid #e5e5e5;padding:20px 32px;">
            <p style="margin:0;font-size:12px;color:#888;">This email was sent via the inquiry form on <a href="https://gwagroimpex.com" style="color:#2E7D32;">gwagroimpex.com</a>. Reply directly to respond to the sender.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;width:40%;">
      <span style="font-size:11px;font-weight:700;color:#888;letter-spacing:1.5px;text-transform:uppercase;">${label}</span>
    </td>
    <td style="padding:10px 0 10px 16px;border-bottom:1px solid #f0f0f0;">
      <span style="font-size:14px;color:#1C1C1C;font-weight:500;">${value}</span>
    </td>
  </tr>`;
}

function sectionHeading(text: string) {
  return `<tr>
    <td colspan="2" style="padding:20px 0 8px;">
      <p style="margin:0;font-size:10px;font-weight:700;color:#F9A825;letter-spacing:2.5px;text-transform:uppercase;">${text}</p>
    </td>
  </tr>`;
}

function productInquiryHtml(d: ProductInquiryData): string {
  const body = `
    <!-- Title -->
    <tr>
      <td style="padding:28px 32px 0;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#F9A825;letter-spacing:2.5px;text-transform:uppercase;">New Inquiry</p>
        <h1 style="margin:0;font-size:24px;font-weight:700;color:#1C1C1C;">Product Inquiry</h1>
      </td>
    </tr>

    <!-- Product card -->
    <tr>
      <td style="padding:20px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border:1px solid #e5e5e5;border-radius:8px;padding:16px;width:100%;">
          <tr>
            <td style="width:64px;vertical-align:top;">
              <img src="${d.productImage}" alt="${d.productName}" width="64" height="64"
                style="border-radius:6px;object-fit:cover;border:1px solid #e5e5e5;display:block;" />
            </td>
            <td style="padding-left:14px;vertical-align:middle;">
              <p style="margin:0;font-size:15px;font-weight:700;color:#1C1C1C;">${d.productName}</p>
              <p style="margin:4px 0 0;font-size:12px;color:#888;">MOQ: 1 Unit</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Details table -->
    <tr>
      <td style="padding:0 32px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;">
          ${sectionHeading("Order Requirements")}
          ${row("Quantity", `${d.quantity} ${d.unit || "Units"}`)}
          ${row("Delivery Country", d.deliveryCountry)}
          <tr>
            <td colspan="2" style="padding:10px 0;border-bottom:1px solid #f0f0f0;">
              <span style="font-size:11px;font-weight:700;color:#888;letter-spacing:1.5px;text-transform:uppercase;">Remarks</span>
              <p style="margin:6px 0 0;font-size:14px;color:#1C1C1C;line-height:1.6;white-space:pre-wrap;">${d.remarks}</p>
            </td>
          </tr>

          ${sectionHeading("Sender Information")}
          ${row("Name", d.name)}
          ${row("Company", d.company)}
          ${row("Email", `<a href="mailto:${d.email}" style="color:#2E7D32;">${d.email}</a>`)}
          ${row("Phone", `${d.phonePrefix} ${d.phone}`)}
        </table>

        <!-- Reply CTA -->
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
          <tr>
            <td style="background:#2E7D32;border-radius:6px;">
              <a href="mailto:${d.email}?subject=Re: Inquiry for ${encodeURIComponent(d.productName)}"
                style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                Reply to ${d.name} →
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;

  return base(`Product Inquiry: ${d.productName}`, body);
}

function contactInquiryHtml(d: ContactInquiryData): string {
  const body = `
    <!-- Title -->
    <tr>
      <td style="padding:28px 32px 0;">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#F9A825;letter-spacing:2.5px;text-transform:uppercase;">${d.reason}</p>
        <h1 style="margin:0;font-size:24px;font-weight:700;color:#1C1C1C;">New Contact Inquiry</h1>
      </td>
    </tr>

    <!-- Details table -->
    <tr>
      <td style="padding:20px 32px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;">
          ${sectionHeading("Contact Information")}
          ${row("Name", d.name)}
          ${row("Company", d.company)}
          ${row("Email", `<a href="mailto:${d.email}" style="color:#2E7D32;">${d.email}</a>`)}
          ${row("Phone", `${d.phonePrefix} ${d.phone}`)}
          ${row("Reason", d.reason)}

          ${sectionHeading("Message")}
          <tr>
            <td colspan="2" style="padding:10px 0;">
              <div style="background:#f9f9f9;border-left:3px solid #2E7D32;border-radius:0 6px 6px 0;padding:16px;font-size:14px;color:#1C1C1C;line-height:1.7;white-space:pre-wrap;">${d.message}</div>
            </td>
          </tr>
        </table>

        <!-- Reply CTA -->
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
          <tr>
            <td style="background:#2E7D32;border-radius:6px;">
              <a href="mailto:${d.email}?subject=Re: ${encodeURIComponent(d.reason)} — ${encodeURIComponent(d.company)}"
                style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                Reply to ${d.name} →
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;

  return base(`Contact Inquiry: ${d.reason} — ${d.company}`, body);
}
