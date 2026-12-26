import express from 'express';
import {
  listNotices,
  getSingleNotice,
  createApiNotice,
  updateApiNotice,
  deleteApiNotice
} from '../../../controllers/api/noticeApiController.js';
import { checkAuth, onlyAdmin } from '../../../middleware/appMiddleware.js';
import { validateApiBody, noticeSchema } from '../../../middleware/validate.js';

const router = express.Router();

// Members & Admins can read
router.get('/', checkAuth, listNotices);
router.get('/:id', checkAuth, getSingleNotice);

// Only Admins can create, update, or delete
router.post('/', checkAuth, onlyAdmin, validateApiBody(noticeSchema), createApiNotice);
router.put('/:id', checkAuth, onlyAdmin, validateApiBody(noticeSchema), updateApiNotice);
router.delete('/:id', checkAuth, onlyAdmin, deleteApiNotice);

export default router;
