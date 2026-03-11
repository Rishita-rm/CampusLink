const pool = require('../config/db');

const sendBuddyRequest = async (req, res) => {
  const receiverId = Number(req.body.receiverId);

  if (!receiverId) {
    return res.status(400).json({ message: 'Valid receiver ID is required' });
  }

  if (receiverId === req.user.id) {
    return res.status(400).json({ message: 'You cannot send a request to yourself' });
  }

  try {
    const [receiver] = await pool.execute('SELECT id FROM users WHERE id = ? AND role = ? ', [receiverId, 'student']);

    if (receiver.length === 0) {
      return res.status(404).json({ message: 'Receiver not found' });
    }

    const [existing] = await pool.execute(
      `SELECT id FROM buddy_requests
       WHERE sender_id = ? AND receiver_id = ?`,
      [req.user.id, receiverId]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: 'Request already sent' });
    }

    await pool.execute(
      'INSERT INTO buddy_requests (sender_id, receiver_id, status) VALUES (?, ?, ?)',
      [req.user.id, receiverId, 'pending']
    );

    return res.status(201).json({ message: 'Buddy request sent' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to send request' });
  }
};

const getBuddyRequests = async (req, res) => {
  try {
    const [incoming] = await pool.execute(
      `SELECT br.id, br.status, br.created_at, u.id AS sender_id, u.full_name AS sender_name, u.course, u.interests
       FROM buddy_requests br
       JOIN users u ON br.sender_id = u.id
       WHERE br.receiver_id = ?
       ORDER BY br.created_at DESC`,
      [req.user.id]
    );

    const [outgoing] = await pool.execute(
      `SELECT br.id, br.status, br.created_at, u.id AS receiver_id, u.full_name AS receiver_name, u.course, u.interests
       FROM buddy_requests br
       JOIN users u ON br.receiver_id = u.id
       WHERE br.sender_id = ?
       ORDER BY br.created_at DESC`,
      [req.user.id]
    );

    return res.json({ incoming, outgoing });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch buddy requests' });
  }
};

const updateBuddyRequestStatus = async (req, res) => {
  const requestId = Number(req.params.requestId);
  const status = String(req.body.status || '').trim().toLowerCase();

  if (!requestId || !['accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Invalid request ID or status' });
  }

  try {
    const [requests] = await pool.execute(
      'SELECT id FROM buddy_requests WHERE id = ? AND receiver_id = ?',
      [requestId, req.user.id]
    );

    if (requests.length === 0) {
      return res.status(404).json({ message: 'Request not found' });
    }

    await pool.execute('UPDATE buddy_requests SET status = ? WHERE id = ?', [status, requestId]);

    return res.json({ message: `Request ${status}` });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update request status' });
  }
};

module.exports = {
  sendBuddyRequest,
  getBuddyRequests,
  updateBuddyRequestStatus,
};
