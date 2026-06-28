const Contact = require('../models/Contact');
const Interaction = require('../models/Interaction');
const Reminder = require('../models/Reminder');
const Meeting = require('../models/Meeting');
const Journal = require('../models/Journal');
const ActivityLog = require('../models/ActivityLog');

exports.index = async (req, res, next) => {
  try {
    const [contacts, interactions, reminders, meetings, journals, activityLogs] = await Promise.all([
      Contact.countDocuments({ userId: req.user._id }),
      Interaction.countDocuments({ userId: req.user._id }),
      Reminder.countDocuments({ userId: req.user._id }),
      Meeting.countDocuments({ userId: req.user._id }),
      Journal.countDocuments({ userId: req.user._id }),
      ActivityLog.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(10)
    ]);
    res.render('layouts/main', { page: 'dashboard/index', title: 'Dashboard', contacts, interactions, reminders, meetings, journals, activityLogs });
  } catch (error) {
    next(error);
  }
};
