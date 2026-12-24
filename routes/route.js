import express from 'express';
import { renderLoginPage, renderBoardPage } from '../controllers/viewcontroller.js';
import {
  signup,
  login,
  logout,
  addnotice,
  editNotice,
  deletenotice
} from '../controllers/appController.js';
import { checkAuth, onlyAdmin } from '../middleware/appMiddleware.js';

const router = express.Router();


router.get('/login', renderLoginPage);
router.get('/board', checkAuth, renderBoardPage);


router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.post('/add-notice', checkAuth, onlyAdmin, addnotice);
router.post('/edit-notice/:id', checkAuth, onlyAdmin, editNotice);
router.post('/delete-notice/:id', checkAuth, onlyAdmin, deletenotice);

export default router;
