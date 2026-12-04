const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Accepts newsletter and demo requests. Persistence is not wired up yet. */
export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  const email =
    typeof body === "object" && body !== null && "email" in body ? String(body.email) : "";
  if (!EMAIL.test(email)) return Response.json({ error: "Enter a valid email." }, { status: 400 });
  return Response.json({ ok: true });
}
