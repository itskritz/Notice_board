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

export const createNotice=async(text,authorid)=>{
   await pool.query('INSERT INTO notices (text, author_id) VALUES ($1, $2)',[text,authorid]);
    
}
// models/notice.js
export const updateNotice = async (id, text) => {
  await pool.query(
    'UPDATE notices SET text = $1 WHERE id = $2',
    [text, id] // <-- $1 is text, $2 is integer id!
  );
};

export const deleteNotice=async(id)=>{
    await pool.query('DELETE FROM notices WHERE id = $1',[id]);
}