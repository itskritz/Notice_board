import jwt from 'jsonwebtoken';
import pool from "../db.js";

export const checkAuth = (req, res, next) => {
  const token = req.cookies.pass_key;
  if (!token) return res.redirect('/login');

  try {
    req.staff = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.clearCookie('pass_key');
    res.redirect('/login');
  }
};

export const onlyAdmin = (req, res, next) => {
  if (req.staff.role !== 'admin') {
    return res.status(403).send('Blocked! Only admins can do this.');
  }
  next();
};
