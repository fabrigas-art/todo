import bcrypt from 'bcryptjs';
import db from '../config/db.config.js';

export const findUserByEmail = async (email) => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

export const createUser = async (email, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [rows] = await db.query(
    'INSERT INTO users (email, password) VALUES (?, ?)', 
    [email, hashedPassword]
  );
  return { id: rows.insertId, email };
};

export const validatePassword = async (password, hashedPassword) => {
  console.log('Validating password:', { passwordLength: password.length, hasHashedPassword: !!hashedPassword });
  const result = await bcrypt.compare(password, hashedPassword);
  console.log('Password validation result:', result);
  return result;
};
