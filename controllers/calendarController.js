const Event = require('../models/Event');

exports.index = async (req, res, next) => {
  try {
    const events = await Event.find({ userId: req.user._id }).sort({ eventDate: 1 });
    res.render('layouts/main', { page: 'calendar/index', title: 'Calendar', events });
  } catch (error) {
    next(error);
  }
};

exports.ics = async (req, res, next) => {
  try {
    const events = await Event.find({ userId: req.user._id });
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PersonalCRM//EN'];
    events.forEach((event) => {
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${event._id}`);
      lines.push(`DTSTAMP:${new Date(event.createdAt).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')}`);
      lines.push(`DTSTART:${new Date(event.eventDate).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')}`);
      lines.push(`SUMMARY:${event.title}`);
      lines.push(`DESCRIPTION:${event.notes || ''}`);
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    res.type('text/calendar').send(lines.join('\n'));
  } catch (error) {
    next(error);
  }
};
