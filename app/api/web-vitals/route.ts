import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const text = await request.text();
        const payload = text ? JSON.parse(text) : {};

        console.log("Web Vitals metric received:", JSON.stringify(payload));

        return NextResponse.json(
            { ok: true },
            {
                headers: {
                    "Cache-Control": "no-store",
                },
            },
        );
    } catch (error) {
        console.error("Failed to parse Web Vitals payload", error);
        return NextResponse.json(
            { ok: false, error: "Invalid performance payload" },
            {
                status: 400,
                headers: {
                    "Cache-Control": "no-store",
                },
            },
        );
    }
}
