import { Router } from 'express';
import {
  getEvents,
  getEventById,
  registerForEvent,
  getCampuses,
  getCampusById,
  submitPartnerInquiry,
  getPartnerInquiries,
  subscribeNewsletter
} from '../controllers/apiController.js';

const router = Router();

// Events
router.get('/events', getEvents);
router.get('/events/:id', getEventById);
router.post('/events/register', registerForEvent);

// Campuses
router.get('/campuses', getCampuses);
router.get('/campuses/:id', getCampusById);

// B2B Partners
router.post('/partners/inquire', submitPartnerInquiry);
router.get('/partners/inquiries', getPartnerInquiries);

// Newsletter
router.post('/newsletter/subscribe', subscribeNewsletter);

export default router;

