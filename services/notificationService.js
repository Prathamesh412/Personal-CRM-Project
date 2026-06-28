const Notification = require('../models/Notification');
const notificationService = {
  async create(userId, title, message, link = '/notifications') {
    return Notification.create({ userId, title, message, link });
  }
};
module.exports = { notificationService };
