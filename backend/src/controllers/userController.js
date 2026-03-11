const pool = require('../config/db');
const { sanitizeText } = require('../middleware/validation');

const getProfile = async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, full_name, email, course, interests, bio, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    return res.json(users[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch profile' });
  }
};

const updateProfile = async (req, res) => {
  const fullName = sanitizeText(req.body.fullName);
  const course = sanitizeText(req.body.course);
  const interests = sanitizeText(req.body.interests);
  const bio = sanitizeText(req.body.bio || '');

  if (!fullName || !course || !interests) {
    return res.status(400).json({ message: 'Full name, course, and interests are required' });
  }

  try {
    await pool.execute(
      `UPDATE users
       SET full_name = ?, course = ?, interests = ?, bio = ?
       WHERE id = ?`,
      [fullName, course, interests, bio, req.user.id]
    );

    return res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update profile' });
  }
};

const searchStudents = async (req, res) => {
  const course = sanitizeText(req.query.course || '');
  const interest = sanitizeText(req.query.interest || '');

  try {
    let query = `
      SELECT id, full_name, email, course, interests, bio
      FROM users
      WHERE role = 'student' AND id != ?
    `;
    const values = [req.user.id];

    if (course) {
      query += ' AND course LIKE ?';
      values.push(`%${course}%`);
    }

    if (interest) {
      query += ' AND interests LIKE ?';
      values.push(`%${interest}%`);
    }

    query += ' ORDER BY full_name ASC';

    const [students] = await pool.execute(query, values);

    return res.json(students);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to search students' });
  }
};

const getDashboardSummary = async (req, res) => {
  try {
    const [savedEvents] = await pool.execute(
      `SELECT e.*
       FROM saved_events se
       JOIN events e ON se.event_id = e.id
       WHERE se.user_id = ?
       ORDER BY e.event_date ASC`,
      [req.user.id]
    );

    const [incomingRequests] = await pool.execute(
      `SELECT br.id, br.status, br.created_at, u.full_name AS sender_name, u.course, u.interests
       FROM buddy_requests br
       JOIN users u ON br.sender_id = u.id
       WHERE br.receiver_id = ?
       ORDER BY br.created_at DESC`,
      [req.user.id]
    );

    const [outgoingRequests] = await pool.execute(
      `SELECT br.id, br.status, br.created_at, u.full_name AS receiver_name, u.course, u.interests
       FROM buddy_requests br
       JOIN users u ON br.receiver_id = u.id
       WHERE br.sender_id = ?
       ORDER BY br.created_at DESC`,
      [req.user.id]
    );

    return res.json({ savedEvents, incomingRequests, outgoingRequests });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load dashboard data' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  searchStudents,
  getDashboardSummary,
};
