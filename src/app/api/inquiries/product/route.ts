import { NextResponse } from "next/server";
import {
  productInquirySchema,
  sendProductInquiryEmail,
} from "@/lib/email-server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = productInquirySchema.parse(body);
    await sendProductInquiryEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
