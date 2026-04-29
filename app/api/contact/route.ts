import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().min(7),
  service: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.parse(body);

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
      return NextResponse.json({ success: true });
    } else {
      console.error("Web3Forms API Error:", web3Data);
      return NextResponse.json(
        { success: false, error: "Submission to provider failed" },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 },
    );
  }
}
