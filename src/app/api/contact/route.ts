export const runtime = "nodejs";
export const maxDuration = 30;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORM_SUBMIT_URL = "https://formsubmit.co/ajax/";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

interface FormSubmitResult {
  success?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  const recipient = process.env.CONTACT_EMAIL?.trim();
  if (!recipient) {
    console.error("[contact] Configuration error: CONTACT_EMAIL is missing");
    return Response.json(
      { success: false, message: "Email service is not configured." },
      { status: 500 }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload?.message === "string" ? payload.message.trim() : "";

  if (
    !name ||
    !email ||
    !message ||
    name.length > 100 ||
    email.length > 254 ||
    message.length > 5000 ||
    !EMAIL_REGEX.test(email)
  ) {
    return Response.json(
      { success: false, message: "Please check your submitted details." },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  try {
    const response = await fetch(
      `${FORM_SUBMIT_URL}${encodeURIComponent(recipient)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New Portfolio Contact: ${name}`,
          _replyto: email,
        }),
        signal: controller.signal,
        cache: "no-store",
      }
    );

    const responseText = await response.text();
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] FormSubmit upstream response", {
        status: response.status,
        body: responseText.slice(0, 1000),
      });
    }

    let result: FormSubmitResult;
    try {
      result = JSON.parse(responseText) as FormSubmitResult;
    } catch {
      console.error("[contact] FormSubmit returned invalid JSON", {
        status: response.status,
      });
      return Response.json(
        { success: false, message: "Email service returned an invalid response." },
        { status: 502 }
      );
    }

    const upstreamRejected =
      result.success === false || result.success === "false";
    if (!response.ok || upstreamRejected) {
      console.error("[contact] FormSubmit rejected the request", {
        status: response.status,
        success: result.success,
      });
      return Response.json(
        { success: false, message: "Unable to send your message right now." },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === "AbortError";
    console.error("[contact] Request failed", {
      category: isTimeout ? "timeout" : "server_error",
      error: error instanceof Error ? error.message : "Unknown error",
    });

    return Response.json(
      {
        success: false,
        message: isTimeout
          ? "The email service took too long. Please try again."
          : "Something went wrong. Please try again later.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
