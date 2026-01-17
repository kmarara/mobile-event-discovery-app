import { Router } from 'express';
import * as eventController from '../controllers/eventController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', eventController.getEvents);
router.get('/:id', eventController.getEventById);

// Protected routes
router.get('/recommended', authMiddleware, eventController.getRecommendedEvents);
router.post('/:eventId/save', authMiddleware, eventController.saveEvent);
router.delete('/:eventId/save', authMiddleware, eventController.unsaveEvent);
router.get('/user/saved', authMiddleware, eventController.getSavedEvents);

export default router;
