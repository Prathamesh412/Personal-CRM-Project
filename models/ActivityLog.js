const mongoose = require('mongoose');
const activityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: String,
  entityType: String,
  entityId: mongoose.Schema.Types.ObjectId,
  metadata: Object
}, { timestamps: true });
module.exports = mongoose.model('ActivityLog', activityLogSchema);
