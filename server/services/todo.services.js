import db from '../config/db.config.js';

export const getTodos = async (userId) => {
  const [rows] = await db.query('SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  return rows;
};

export const createTodo = async (title, userId) => {
  const [rows] = await db.query(
    'INSERT INTO todos (title, user_id) VALUES (?, ?)', 
    [title, userId]
  );
  const [newTodo] = await db.query('SELECT * FROM todos WHERE id = ?', [rows.insertId]);
  return newTodo[0];
};

export const deleteTodoById = async (id, userId) => {
  const [rows] = await db.query('DELETE FROM todos WHERE id = ? AND user_id = ?', [id, userId]);
  return rows;
};

export const toggleTodo = async (id, userId) => {
  const [rows] = await db.query(
    'UPDATE todos SET completed = NOT completed WHERE id = ? AND user_id = ?', 
    [id, userId]
  );
  const [updatedTodo] = await db.query('SELECT * FROM todos WHERE id = ?', [id]);
  return updatedTodo[0];
};

export const updateTodo = async (id, title, completed, userId) => {
  const [rows] = await db.query(
    'UPDATE todos SET title = ?, completed = ? WHERE id = ? AND user_id = ?', 
    [title, completed, id, userId]
  );
  const [updatedTodo] = await db.query('SELECT * FROM todos WHERE id = ?', [id]);
  return updatedTodo[0];
};

export const deleteAllTodos = async (userId) => {
  const [rows] = await db.query('DELETE FROM todos WHERE user_id = ?', [userId]);
  return rows;
};