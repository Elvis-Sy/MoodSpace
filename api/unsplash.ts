// /api/unsplash.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await axios.get('https://api.unsplash.com/photos/random', {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` // clé sécurisée côté serveur
      }
    });

    res.status(200).json({ photo: response.data.urls.regular });
  } catch (error: any) {
    console.error('Erreur Unsplash API:', error?.response?.data || error.message);
    res.status(500).json({ error: 'Impossible de récupérer l’image' });
  }
}
