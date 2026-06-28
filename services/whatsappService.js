const Notification = require('../models/Notification');

const whatsappService = {
  async sendReminder(userId, to, text) {
    await Notification.create({ userId, type: 'whatsapp', title: 'WhatsApp reminder', message: `${text} · to ${to}`, link: '/reminders' });
    return { ok: true };
  }
};

module.exports = { whatsappService };
