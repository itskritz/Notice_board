import pool from "../db.js";

export const allnotices = async () => {
  const result = await pool.query(`
    SELECT 
      notices.id, 
      notices.text, 
      notices.created_at, 
      staff.name AS author_name
    FROM notices
    LEFT JOIN staff ON notices.author_id = staff.id
    ORDER BY notices.created_at DESC
  `);
  return result.rows;
};

export const createNotice = async (text, authorId) => {
  const result = await pool.query('INSERT INTO notices (text, author_id) VALUES ($1, $2) RETURNING *', [text, authorId]);
  return result.rows[0];
};

export const updateNotice = async (id, text) => {
  const result = await pool.query('UPDATE notices SET text = $1 WHERE id = $2 RETURNING *', [text, id]);
  return result.rows[0];
};

export const deleteNotice = async (id) => {
  const result = await pool.query('DELETE FROM notices WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};


export const getPaginatedNotices = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const [dataRes, countRes] = await Promise.all([
    pool.query(
      `SELECT notices.id, notices.text, notices.created_at, staff.name AS author_name
       FROM notices LEFT JOIN staff ON notices.author_id = staff.id
       ORDER BY notices.created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM notices')
  ]);
  return { data: dataRes.rows, page, total: countRes.rows[0].total };
};

export const getNoticeById = async (id) => {
  const result = await pool.query(
    `SELECT notices.id, notices.text, notices.created_at, staff.name AS author_name
     FROM notices LEFT JOIN staff ON notices.author_id = staff.id WHERE notices.id = $1`,
    [id]
  );
  return result.rows[0];
};
