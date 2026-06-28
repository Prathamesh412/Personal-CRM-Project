const Notification = require('../models/Notification');

const emailIntegrationService = {
  async sendEmail(userId, to, subject, body) {
    const message = `Email queued for ${to} | ${subject}`;
    await Notification.create({ userId, type: 'email', title: 'Email queued', message, link: '/team' });
    return { ok: true, message };
  }
};

module.exports = { emailIntegrationService };
