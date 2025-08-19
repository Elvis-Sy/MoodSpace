// api/hfchat.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.HF_API_KEY,
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.flushHeaders?.();

  try {
    const stream = await client.chat.completions.create({
      model: 'deepseek-ai/DeepSeek-R1:novita', // exemple, change selon ton modèle
      messages: [{ role: 'user', content: prompt }],
      stream: true,
    });

    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content ?? '';
      // supprime les balises <think> si présentes
      const cleaned = text.replace(/<think>.*?<\/think>/gs, '');
      res.write(cleaned);
    }

    res.end();
  } catch (err: any) {
    console.error('Erreur streaming:', err);
    res.status(500).json({ error: 'Erreur Hugging Face/OpenAI Streaming' });
  }
}
