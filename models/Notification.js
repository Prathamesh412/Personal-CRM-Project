const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: String,
  title: String,
  message: String,
  read: { type: Boolean, default: false },
  link: String
}, { timestamps: true });
module.exports = mongoose.model('Notification', notificationSchema);
