const Contact = require('../models/Contact');
const Reminder = require('../models/Reminder');

exports.listContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find({ userId: req.user._id }).select('firstName lastName company relationshipScore');
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

exports.listReminders = async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ userId: req.user._id }).sort({ dueDate: 1 });
    res.json(reminders);
  } catch (error) {
    next(error);
  }
};
