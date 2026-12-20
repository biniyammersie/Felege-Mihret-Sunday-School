import { Router } from 'express';
import bibleRoutes from './bible.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'felege-mihret-backend',
    timestamp: new Date().toISOString(),
  });
});

router.use('/bible', bibleRoutes);

// Future feature routes will be mounted here:
// router.use('/auth', authRoutes);
// router.use('/courses', courseRoutes);
// router.use('/mezmur', mezmurRoutes);
// router.use('/events', eventRoutes);
// router.use('/gallery', galleryRoutes);
// router.use('/volunteer', volunteerRoutes);
// router.use('/audit', auditRoutes);
// router.use('/history', historyRoutes);
// router.use('/flock', flockRoutes);

export default router;
