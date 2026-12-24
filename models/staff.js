import pool from "../db.js";

export const createStaff = async ({ name, email, hashedPassword, role }) => {
  const result = await pool.query(
    'INSERT INTO staff (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, role',
    [name, email, hashedPassword, role]
  );
  return result.rows[0];
};

export const findStaff = async (email) => {
  const result = await pool.query('SELECT * FROM staff WHERE email = $1', [email]);
  return result.rows[0];
};

export const saveRefreshToken=async(id,token)=>{
   await pool.query('UPDATE staff SET refresh_token = $1 WHERE id = $2', [token, id]);
  
}
export const findStaffById=async(id)=>{
  await pool.query('SELECT * FROM staff WHERE id = $1', [id]);
  return result.rows[0];
}
export const findOrCreateGoogleStaff = async (name, email) => {
  const found = await pool.query('SELECT * FROM staff WHERE email = $1', [email]);
  if (found.rows[0]) return found.rows[0];

  const created = await pool.query(
    'INSERT INTO staff (name, email, role) VALUES ($1, $2, $3) RETURNING id, name, role',
    [name, email, 'member']
  );
  return created.rows[0];
};
