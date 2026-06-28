const Reminder = require('../models/Reminder');
const Notification = require('../models/Notification');
const reminderService = {
  async processDueReminders() {
    const reminders = await Reminder.find({ status: 'pending' });
    for (const reminder of reminders) {
      if (new Date(reminder.dueDate) <= new Date()) {
        await Notification.create({ userId: reminder.userId, type: 'reminder', title: 'Reminder due', message: reminder.title, link: '/reminders' });
        reminder.status = 'overdue';
        await reminder.save();
      }
    }
  }
};
module.exports = { reminderService };
