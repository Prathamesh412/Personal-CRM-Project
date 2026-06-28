const ActivityLog = require('../models/ActivityLog');

const activityService = {
  async log(userId, action, entityType, entityId, metadata = {}) {
    if (!userId) return null;
    return ActivityLog.create({ userId, action, entityType, entityId, metadata });
  },

  async list(userId, limit = 10) {
    return ActivityLog.find({ userId }).sort({ createdAt: -1 }).limit(limit);
  }
};

module.exports = { activityService };
