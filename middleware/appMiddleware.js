import jwt from 'jsonwebtoken';
import { findStaffById } from '../models/staff.js';

// Define once at the top
const failAuth = (req, res) => {
  res.clearCookie('access_token');
  res.clearCookie('refresh_token');
  if (req.originalUrl.startsWith('/api')) {
    return res.status(401).json({ error: 'Unauthorized', status: 401 });
  }
  return res.redirect('/login');
};

export const checkAuth = async (req, res, next) => {
  const accessToken = req.cookies.access_token;
  const refreshToken = req.cookies.refresh_token;

  // 1. Check the fast 15-minute access_token first
  if (accessToken) {
    try {
      req.staff = jwt.verify(accessToken, process.env.JWT_SECRET);
      return next();
    } catch (err) {
      // Expired or invalid -> try refresh_token below
    }
  }

  // 2. Check the 7-day refresh_token
  if (!refreshToken) {
    return failAuth(req, res);
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const sff = await findStaffById(decoded.id);

    if (!sff || sff.refresh_token !== refreshToken) {
      return failAuth(req, res);
    }

    // 3. Issue a brand-new 15-minute access_token silently
    const payload = { id: sff.id, name: sff.name, role: sff.role };
    const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });

    res.cookie('access_token', newAccessToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });

    req.staff = payload;
    next();
  } catch (err) {
    return failAuth(req, res);
  }
};

export const onlyAdmin = (req, res, next) => {
  if (req.staff.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: Admins only', status: 403 });
  }
  next();
};
