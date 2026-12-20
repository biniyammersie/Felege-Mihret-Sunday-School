import { Router } from 'express';

const router = Router();
const AMHARIC_API = 'https://openamharicbible.vercel.app/api/am';

router.get('/amharic/books/:book/chapters/:chapter/:verse', async (req, res) => {
  const { book, chapter, verse } = req.params;
  const targetUrl = `${AMHARIC_API}/books/${encodeURIComponent(book)}/chapters/${encodeURIComponent(chapter)}/${encodeURIComponent(verse)}`;

  try {
    const upstream = await fetch(targetUrl);
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        ok: false,
        message: 'Failed to fetch Amharic Bible verse',
      });
    }
    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      message: err?.message || 'Amharic Bible upstream error',
    });
  }
});

export default router;
