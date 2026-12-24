import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createStaff, findStaff,saveRefreshToken,findStaffById } from "../models/staff.js";
import { createNotice, updateNotice, deleteNotice } from "../models/notice.js";

// Reusable helper to issue both cookies on signup & login
const issueTokens = async (res, staff) => {
  const payload = { id: staff.id, name: staff.name, role: staff.role };

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: staff.id }, process.env.REFRESH_SECRET, { expiresIn: '7d' });

  await saveRefreshToken(staff.id, refreshToken);

  res.cookie('access_token', accessToken, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 15*60 * 1000
  });
  res.cookie('refresh_token', refreshToken, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.redirect('/login?error=Name,+email,+and+password+are+required');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newStaff = await createStaff({
      name,
      email,
      hashedPassword,
      role: role || 'member'
    });

    await issueTokens(res, newStaff);
    res.redirect('/board');
  } catch (err) {
    if (err.code === '23505') {
      return res.redirect('/login?error=That+email+is+already+registered');
    }
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const sff = await findStaff(email);

    if (!sff || !(await bcrypt.compare(password, sff.password))) {
      return res.redirect('/login?error=Invalid+email+or+password');
    }

    await issueTokens(res, sff);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const addnotice = async (req, res, next) => {
  try {
    await createNotice(req.body.text, req.staff.id);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const editNotice = async (req, res, next) => {
  try {
    await updateNotice(req.params.id, req.body.text);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const deletenotice = async (req, res, next) => {
  try {
    await deleteNotice(req.params.id);
    res.redirect('/board');
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    if (req.staff?.id) {
      await saverefreshtoken(req.staff.id, null); // Kills the refresh token in Postgres!
    }
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    res.redirect('/login');
  } catch (err) {
    next(err);
  }
};
