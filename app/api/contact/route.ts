import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BUSINESS } from "@/lib/constants";
import { z } from "zod";
import {
  getClientIP,
  checkRateLimit,
  CONTACT_RATE_LIMIT_CONFIG,
} from "@/lib/rateLimiter";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().min(7),
  service: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  // Check rate limit first
  const clientIP = getClientIP(request);
  const rateLimitResult = checkRateLimit(clientIP, CONTACT_RATE_LIMIT_CONFIG);

  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please try again later.",
        retryAfter: rateLimitResult.retryAfter,
      },
      {
        status: 429,
        headers: {
          "Retry-After": rateLimitResult.retryAfter?.toString() || "3600",
          "X-RateLimit-Limit": CONTACT_RATE_LIMIT_CONFIG.max.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": rateLimitResult.reset.toString(),
        },
      }
    );
  }

  try {
    const body = await request.json();
    const parsed = schema.parse(body);

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      const fromEmail =
        process.env.RESEND_FROM ||
        "estimates@hirelucasconstruction.com";
      const destinationEmail =
        process.env.CONTACT_NOTIFICATION_EMAIL || BUSINESS.email;

      await resend.emails.send({
        from: fromEmail,
        to: destinationEmail,
        subject: `New lead from ${BUSINESS.name} website`,
        html: `<p><strong>Name:</strong> ${parsed.name}</p>
          <p><strong>Phone:</strong> ${parsed.phone}</p>
          <p><strong>Email:</strong> ${parsed.email ?? "Not provided"}</p>
          <p><strong>Service:</strong> ${parsed.service ?? "General inquiry"}</p>
          <p><strong>Message:</strong><br/>${parsed.message}</p>`,
      });
      return NextResponse.json(
        { success: true },
        {
          headers: {
            "Cache-Control": "no-store",
            "X-RateLimit-Limit": CONTACT_RATE_LIMIT_CONFIG.max.toString(),
            "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
            "X-RateLimit-Reset": rateLimitResult.reset.toString(),
          },
        },
      );
    }

    // Construct the payload for Web3Forms securely on the server.
    const web3Key = process.env.WEB3FORMS_KEY;
    if (!web3Key) {
      console.error("Missing Web3Forms API key");
      return NextResponse.json(
        { ok: false, error: "Missing provider configuration" },
        { status: 500 },
      );
    }

    const formData = new FormData();
    formData.append("name", parsed.name);
    formData.append("phone", parsed.phone);
    formData.append("message", parsed.message);
    formData.append("subject", "New Lead - Lucas Construction");
    formData.append("from_name", "Lucas Construction Website");
    formData.append("from_email", "estimates@hirelucasconstruction.com");
    if (parsed.email) {
      formData.append("email", parsed.email);
      formData.append("replyto", parsed.email);
    }
    if (parsed.service) {
      formData.append("service", parsed.service);
    }

    const web3Response = await fetch(
      `https://api.web3forms.com/submit/${web3Key}`,
      {
        method: "POST",
        body: formData,
      },
    );

    const web3Data = await web3Response.json();

    if (web3Data.success) {
      return NextResponse.json(
        { success: true },
        {
          headers: {
            "Cache-Control": "no-store",
            "X-RateLimit-Limit": CONTACT_RATE_LIMIT_CONFIG.max.toString(),
            "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
            "X-RateLimit-Reset": rateLimitResult.reset.toString(),
          },
        },
      );
    } else {
      console.error("Web3Forms API Error:", web3Data);
      return NextResponse.json(
        { success: false, error: "Submission to provider failed" },
        {
          status: 500,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      {
        status: 400,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
