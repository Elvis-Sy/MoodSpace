// api/unsplash.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const r = await fetch(
      "https://api.unsplash.com/photos/random?client_id=" + process.env.UNSPLASH_KEY
    );
    const data = await r.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch Unsplash" });
  }
}
