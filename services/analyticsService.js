const Contact = require('../models/Contact');
const Interaction = require('../models/Interaction');
const Reminder = require('../models/Reminder');
const Journal = require('../models/Journal');
const Event = require('../models/Event');

const analyticsService = {
  async getOverview(userId) {
    const [contacts, interactions, reminders, journals, events, favoriteContacts, overdueReminders] = await Promise.all([
      Contact.countDocuments({ userId }),
      Interaction.countDocuments({ userId }),
      Reminder.countDocuments({ userId }),
      Journal.countDocuments({ userId }),
      Event.countDocuments({ userId }),
      Contact.countDocuments({ userId, favorite: true }),
      Reminder.countDocuments({ userId, status: 'overdue' })
    ]);
    return { contacts, interactions, reminders, journals, events, favoriteContacts, overdueReminders };
  }
};
module.exports = { analyticsService };
