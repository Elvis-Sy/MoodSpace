// /api/unsplash.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    status: "OK",
    method: req.method,
    hasKey: process.env.UNSPLASH_ACCESS_KEY ? "OUI" : "NON",
  });
}
