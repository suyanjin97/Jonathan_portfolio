const FORM_SUBMIT_URL = "https://formsubmit.co/ajax/cityboyinc@gmail.com";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message } = payload as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message.trim() ||
    name.length > 120 ||
    email.length > 254 ||
    message.length > 5000
  ) {
    return Response.json({ success: false, error: "Please provide valid contact details." }, { status: 400 });
  }

  try {
    const upstreamResponse = await fetch(FORM_SUBMIT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        _subject: `Portfolio enquiry from ${name.trim()}`,
        _captcha: "false",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    const result = await upstreamResponse.json().catch(() => null);
    if (!upstreamResponse.ok || result?.success === false) {
      return Response.json({ success: false }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false }, { status: 502 });
  }
}