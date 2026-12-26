import {
  getPaginatedNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice
} from '../../models/notice.js';

export const listNotices = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));

    const result = await getPaginatedNotices(page, limit);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const getSingleNotice = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid notice ID' });

    const notice = await getNoticeById(id);
    if (!notice) return res.status(404).json({ error: 'Notice not found' });

    res.status(200).json({ data: notice });
  } catch (err) {
    next(err);
  }
};

export const createApiNotice = async (req, res, next) => {
  try {
    const created = await createNotice(req.body.text, req.staff.id);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
};

export const updateApiNotice = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid notice ID' });

    const updated = await updateNotice(id, req.body.text);
    if (!updated) return res.status(404).json({ error: 'Notice not found' });

    res.status(200).json({ data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteApiNotice = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid notice ID' });

    const deleted = await deleteNotice(id);
    if (!deleted) return res.status(404).json({ error: 'Notice not found' });

    res.status(200).json({ message: 'Notice deleted', id: deleted.id });
  } catch (err) {
    next(err);
  }
};
