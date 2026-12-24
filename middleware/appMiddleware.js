import jwt from 'jsonwebtoken';
import { findStaffById } from '../models/staff.js';

export const checkAuth = async (req, res, next) => {
  const accessToken = req.cookies.access_token;
  const refreshToken = req.cookies.refresh_token;

  // 1. Check the fast 15-minute access_token first
  if (accessToken) {
    try {
      req.staff = jwt.verify(accessToken, process.env.JWT_SECRET);
      return next(); // Valid! Let them straight through
    } catch (err) {
      // Expired or invalid -> don't kick out yet, try refresh_token below!
    }
  }

  // 2. If access_token is missing/expired, check the 7-day refresh_token
  if (!refreshToken) {
    return res.redirect('/login');
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const sff = await findStaffById(decoded.id);

    // Make sure user exists and token matches the one saved in PostgreSQL
    if (!sff || sff.refresh_token !== refreshToken) {
      res.clearCookie('access_token');
      res.clearCookie('refresh_token');
      return res.redirect('/login');
    }

    // 3. Issue a brand-new 15-minute access_token silently
    const payload = { id: sff.id, name: sff.name, role: sff.role };
    const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });

    res.cookie('access_token', newAccessToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 15 *60* 1000
    });

    req.staff = payload;
    next();
  } catch (err) {
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    res.redirect('/login');
  }
};

export const onlyAdmin = (req, res, next) => {
  if (req.staff.role !== 'admin') {
    return res.status(403).send('Blocked! Only admins can do this.');
  }
  next();
};

