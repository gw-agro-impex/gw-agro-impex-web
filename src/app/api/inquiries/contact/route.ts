import { NextResponse } from "next/server";
import {
  contactInquirySchema,
  sendContactInquiryEmail,
} from "@/lib/email-server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactInquirySchema.parse(body);
    await sendContactInquiryEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
