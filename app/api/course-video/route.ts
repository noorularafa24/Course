import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { v2 as cloudinary } from "cloudinary";

const SESSION_COOKIE = "selva_course_session";
const SESSION_SECONDS = 60 * 60 * 6;

const assets = [
  {
    publicId: "HTML_Tutorial_for_Beginners_Tamil_-_00_-_Introduction_to_HTML_Syntax_How_to_Run_HTML_Output",
    version: "1796873108",
  },
  {
    publicId: "HTML_Tutorial_for_Beginners_Tamil_-_02_-_HTML_STYLE_ATTRIBUTE",
    version: "1796873328",
  },
  {
    publicId: "CSS_Tutorial_for_Beginners_Tamil_-_00_-_INTRODUCTION_SYNTAX_EXPLAINED",
    version: "1796873693",
  },
  {
    publicId: "CSS_Tutorial_for_Beginners_Tamil_-_01_-_CSS_SELECTORS_TYPES",
    version: "1796873681",
  },
  {
    publicId: "CSS_Tutorial_for_Beginners_Tamil_-_03_-_CSS_COMMENTSCOLORSWIDTH_HEIGHT_PROPERTY_1",
    version: "1796873691",
  },
] as const;

function signingSecret() {
  return process.env.COURSE_PLAYBACK_SIGNING_SECRET || process.env.CLOUDINARY_API_SECRET;
}

function signPlayback(course: string, lesson: number, expires: number, sessionId: string) {
  const secret = signingSecret();
  if (!secret) throw new Error("Missing playback signing secret");
  return createHmac("sha256", secret)
    .update(`${course}.${lesson}.${expires}.${sessionId}`)
    .digest("base64url");
}

function validSignature(expected: string, actual: string) {
  try {
    const expectedBytes = Buffer.from(expected, "base64url");
    const actualBytes = Buffer.from(actual, "base64url");
    return expectedBytes.length === actualBytes.length && timingSafeEqual(expectedBytes, actualBytes);
  } catch {
    return false;
  }
}

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) throw new Error("Cloudinary server configuration is missing");
  cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret, secure: true });
}

export async function POST(request: Request) {
  let payload: { course?: unknown; lesson?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const lesson = Number(payload.lesson);
  const course = typeof payload.course === "string" ? payload.course : "";
  if (!/^[a-z0-9-]+$/.test(course)) return Response.json({ error: "Unknown course" }, { status: 400 });
  if (!Number.isInteger(lesson) || lesson < 0 || lesson >= assets.length) {
    return Response.json({ error: "Unknown lesson" }, { status: 400 });
  }

  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get(SESSION_COOKIE)?.value || randomBytes(32).toString("base64url");
    const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const secureRequest = forwardedProtocol === "https" || new URL(request.url).protocol === "https:";
    cookieStore.set(SESSION_COOKIE, sessionId, {
      httpOnly: true,
      secure: secureRequest,
      sameSite: "strict",
      path: "/api/course-video",
      maxAge: SESSION_SECONDS,
    });

    const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
    const signature = signPlayback(course, lesson, expires, sessionId);
    return Response.json(
      { src: `/api/course-video?course=${encodeURIComponent(course)}&lesson=${lesson}&expires=${expires}&signature=${encodeURIComponent(signature)}` },
      { headers: { "Cache-Control": "private, no-store, max-age=0" } },
    );
  } catch {
    return Response.json({ error: "Playback is not configured" }, { status: 503 });
  }
}

export async function GET(request: Request) {
  // Allow media-element requests only; do not let the temporary stream URL render as a page.
  const fetchDestination = request.headers.get("sec-fetch-dest");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchDestination !== "video" || fetchSite !== "same-origin") {
    return new Response("Not found", { status: 404 });
  }

  const url = new URL(request.url);
  const course = url.searchParams.get("course") || "";
  const lesson = Number(url.searchParams.get("lesson"));
  const expires = Number(url.searchParams.get("expires"));
  const signature = url.searchParams.get("signature") || "";
  if (!Number.isInteger(lesson) || lesson < 0 || lesson >= assets.length || !Number.isInteger(expires)) {
    return new Response("Invalid playback request", { status: 400 });
  }

  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (!sessionId || expires <= Math.floor(Date.now() / 1000) || expires > Math.floor(Date.now() / 1000) + SESSION_SECONDS + 30) {
    return new Response("Playback session expired", { status: 403 });
  }

  try {
    if (!/^[a-z0-9-]+$/.test(course) || !validSignature(signPlayback(course, lesson, expires, sessionId), signature)) {
      return new Response("Invalid playback signature", { status: 403 });
    }
    configureCloudinary();

    const asset = assets[lesson];
    const cloudinaryUrl = cloudinary.url(asset.publicId, {
      resource_type: "video",
      type: "authenticated",
      version: asset.version,
      format: "mp4",
      sign_url: true,
      secure: true,
    });
    const requestHeaders = new Headers();
    const range = request.headers.get("range");
    if (range) requestHeaders.set("range", range);

    const upstream = await fetch(cloudinaryUrl, { headers: requestHeaders, cache: "no-store" });
    if (!upstream.ok && upstream.status !== 206) {
      return new Response("Video delivery failed", { status: upstream.status === 404 ? 404 : 502 });
    }

    const headers = new Headers({
      "Cache-Control": "private, no-store, max-age=0",
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    });
    for (const name of ["content-type", "content-length", "content-range"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers });
  } catch {
    return new Response("Video delivery is not configured", { status: 503 });
  }
}
