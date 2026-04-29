import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.parse(body);

    // Construct the payload for Web3Forms securely on the server.
    const formData = new FormData();
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY as string);
    formData.append("name", parsed.name);
    formData.append("phone", parsed.phone);
    formData.append("message", parsed.message);
    formData.append("subject", "New Lead - Lucas Construction");
    formData.append("from_name", "Lucas Construction Website");

    const web3Response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const web3Data = await web3Response.json();

    if (web3Data.success) {
      console.log("Lead successfully routed to Google Workspace:", parsed);
      return NextResponse.json({ ok: true });
    } else {
      console.error("Web3Forms API Error:", web3Data);
      return NextResponse.json({ ok: false, error: "Submission to provider failed" }, { status: 500 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
