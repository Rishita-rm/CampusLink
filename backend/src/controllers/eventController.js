const pool = require('../config/db');

const getEvents = async (_req, res) => {
  try {
    const [events] = await pool.execute('SELECT * FROM events ORDER BY event_date ASC, event_time ASC');
    return res.json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch events' });
  }
};

const saveEvent = async (req, res) => {
  const eventId = Number(req.params.eventId);

  if (!eventId) {
    return res.status(400).json({ message: 'Invalid event ID' });
  }

  try {
    const [existing] = await pool.execute(
      'SELECT id FROM saved_events WHERE user_id = ? AND event_id = ?',
      [req.user.id, eventId]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: 'Event already saved' });
    }

    await pool.execute('INSERT INTO saved_events (user_id, event_id) VALUES (?, ?)', [req.user.id, eventId]);

    return res.status(201).json({ message: 'Event saved successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to save event' });
  }
};

const getSavedEvents = async (req, res) => {
  try {
    const [events] = await pool.execute(
      `SELECT e.*, se.created_at AS saved_at
       FROM saved_events se
       JOIN events e ON se.event_id = e.id
       WHERE se.user_id = ?
       ORDER BY se.created_at DESC`,
      [req.user.id]
    );

    return res.json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch saved events' });
  }
};

const removeSavedEvent = async (req, res) => {
  const eventId = Number(req.params.eventId);

  if (!eventId) {
    return res.status(400).json({ message: 'Invalid event ID' });
  }

  try {
    await pool.execute('DELETE FROM saved_events WHERE user_id = ? AND event_id = ?', [req.user.id, eventId]);

    return res.json({ message: 'Saved event removed' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to remove saved event' });
  }
};

module.exports = {
  getEvents,
  saveEvent,
  getSavedEvents,
  removeSavedEvent,
};
