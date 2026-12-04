import pool from "./pool.js";

export async function getMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}

export async function addMessage(text, author) {
  pool.query("INSERT INTO messages (text, username) VALUES ($1, $2)", [
    text,
    author,
  ]);
}

export async function getMessage(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id=$1", [id]);
  return rows[0];
}
