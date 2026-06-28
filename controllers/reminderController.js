const Reminder = require('../models/Reminder');

exports.index = async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ userId: req.user._id }).sort({ dueDate: 1 });
    res.render('layouts/main', { page: 'reminders/index', title: 'Reminders', reminders });
  } catch (error) {
    next(error);
  }
};

exports.new = (req, res) => res.render('layouts/main', { page: 'reminders/new', title: 'New Reminder' });

exports.create = async (req, res, next) => {
  try {
    await Reminder.create({ ...req.body, userId: req.user._id });
    req.flash('success', 'Reminder created');
    res.redirect('/reminders');
  } catch (error) {
    next(error);
  }
};

exports.edit = async (req, res, next) => {
  try {
    const reminder = await Reminder.findOne({ _id: req.params.id, userId: req.user._id });
    res.render('layouts/main', { page: 'reminders/edit', title: 'Edit Reminder', reminder });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    await Reminder.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true });
    req.flash('success', 'Reminder updated');
    res.redirect('/reminders');
  } catch (error) {
    next(error);
  }
};

exports.destroy = async (req, res, next) => {
  try {
    await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    req.flash('success', 'Reminder removed');
    res.redirect('/reminders');
  } catch (error) {
    next(error);
  }
};
