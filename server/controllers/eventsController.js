const pool = require('../config/db');

const ok = (res, data, message = 'OK', status = 200) =>
  res.status(status).json({ success: true, data, message });

const fail = (res, message, status = 500, errors = undefined) =>
  res.status(status).json({ success: false, data: null, message, ...(errors && { errors }) });

exports.getAll = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const offset = (page - 1) * limit;

    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM events');
    const [rows] = await pool.query('SELECT * FROM events ORDER BY event_date DESC LIMIT ? OFFSET ?', [limit, offset]);

    res.json({ success: true, data: rows, message: 'OK', total, page, limit, pages: Math.ceil(total / limit) });
  } catch (err) {
    fail(res, err.message);
  }
};

exports.getOne = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [req.params.id]);
    if (!rows.length) return fail(res, 'Event not found', 404);
    ok(res, rows[0]);
  } catch (err) {
    fail(res, err.message);
  }
};

exports.create = async (req, res) => {
  try {
    const { title, description, event_date, location, category, organizer, capacity, status } = req.body;
    const [result] = await pool.query(
      'INSERT INTO events (title, description, event_date, location, category, organizer, capacity, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description || null, event_date, location, category, organizer, capacity || 100, status || 'upcoming']
    );
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [result.insertId]);
    ok(res, rows[0], 'Event created', 201);
  } catch (err) {
    fail(res, err.message);
  }
};

exports.update = async (req, res) => {
  try {
    const { title, description, event_date, location, category, organizer, capacity, status } = req.body;
    const [result] = await pool.query(
      'UPDATE events SET title=?, description=?, event_date=?, location=?, category=?, organizer=?, capacity=?, status=? WHERE id=?',
      [title, description || null, event_date, location, category, organizer, capacity || 100, status || 'upcoming', req.params.id]
    );
    if (!result.affectedRows) return fail(res, 'Event not found', 404);
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [req.params.id]);
    ok(res, rows[0], 'Event updated');
  } catch (err) {
    fail(res, err.message);
  }
};

exports.remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM events WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return fail(res, 'Event not found', 404);
    ok(res, null, 'Event deleted');
  } catch (err) {
    fail(res, err.message);
  }
};
