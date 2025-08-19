// api/hfChat.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    message: "API HuggingFace test OK 🚀",
    echo: req.query?.q || "Aucune requête reçue",
  });
}
