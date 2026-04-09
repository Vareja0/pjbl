const CATEGORIES = ['conference', 'seminar', 'workshop', 'lecture', 'symposium'];
const STATUSES = ['upcoming', 'ongoing', 'completed', 'cancelled'];

exports.validateEvent = (req, res, next) => {
  const { title, event_date, location, category, organizer, capacity, status } = req.body;
  const errors = [];

  if (!title || title.trim().length < 3 || title.trim().length > 255)
    errors.push('title must be between 3 and 255 characters');

  if (!event_date || isNaN(Date.parse(event_date)))
    errors.push('event_date must be a valid date');

  if (!location || location.trim().length < 3 || location.trim().length > 255)
    errors.push('location must be between 3 and 255 characters');

  if (!category || !CATEGORIES.includes(category))
    errors.push(`category must be one of: ${CATEGORIES.join(', ')}`);

  if (!organizer || organizer.trim().length < 3 || organizer.trim().length > 255)
    errors.push('organizer must be between 3 and 255 characters');

  if (capacity !== undefined && capacity !== '' && (isNaN(capacity) || parseInt(capacity) < 1))
    errors.push('capacity must be a positive integer');

  if (status !== undefined && status !== '' && !STATUSES.includes(status))
    errors.push(`status must be one of: ${STATUSES.join(', ')}`);

  if (errors.length)
    return res.status(400).json({ success: false, data: null, message: 'Validation failed', errors });

  next();
};
