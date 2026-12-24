import { allnotices } from '../models/notice.js';

export const renderLoginPage = (req, res) => {
  res.render('login', { error: req.query.error || null });
};

export const renderBoardPage = async (req, res, next) => {
  try {
    const notices = await allnotices();
    res.render('board', { person: req.staff, notices });
  } catch (err) {
    next(err);
  }
};
