import express from 'express';
import rateLimit from 'express-rate-limit';
import { renderLoginPage, renderBoardPage } from '../controllers/viewcontroller.js';
import {
  signup,
  login,
  logout,
  addnotice,
  editNotice,
  deletenotice,
  googleAuth,
  googleCallback
} from '../controllers/appController.js';
import { checkAuth, onlyAdmin } from '../middleware/appMiddleware.js';
import { validateBody, signupSchema, noticeSchema } from '../middleware/validate.js';

const router = express.Router();

// Block brute-force password guessing (max 10 tries per 15 mins)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  handler: (req, res) => {
    res.redirect('/login?error=Too+many+login+attempts.+Try+again+in+15+minutes');
  }
});

// Page routes
router.get('/login', renderLoginPage);
router.get('/board', checkAuth, renderBoardPage);

// Auth routes
router.post('/signup', validateBody(signupSchema, '/login'), signup);
router.post('/login', loginLimiter, login);
router.post('/logout', checkAuth, logout);

// Notice CRUD routes
router.post('/add-notice', checkAuth, onlyAdmin, validateBody(noticeSchema, '/board'), addnotice);
router.post('/edit-notice/:id', checkAuth, onlyAdmin, validateBody(noticeSchema, '/board'), editNotice);
router.post('/delete-notice/:id', checkAuth, onlyAdmin, deletenotice);
router.get('/auth/google', googleAuth);             // Door 1: Sends user to Google
router.get('/auth/google/callback', googleCallback); // Door 2: Catches user coming back from Google

export default router;
