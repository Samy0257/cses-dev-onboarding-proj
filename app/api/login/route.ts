import { cookies } from "next/headers";
import { getOrCreateUser } from "@/lib/counterStore";
import { SESSION_COOKIE } from "@/lib/session";

// POST /api/login  body: { username } -> sets the session cookie
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const raw = (body as { username?: unknown } | null)?.username;
  const username = typeof raw === "string" ? raw.trim() : "";

  if (!username) {
    return Response.json({ error: "Username is required" }, { status: 400 });
  }

  await getOrCreateUser(username);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, username, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return Response.json({ username });
}